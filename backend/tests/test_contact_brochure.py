"""Backend tests for World One Enterprise - contact form & brochure download APIs."""
import os
import pytest
import requests
from datetime import datetime

BASE_URL = os.environ.get("REACT_APP_BACKEND_URL")
if not BASE_URL:
    # Fall back to reading frontend/.env so tests can be run from anywhere
    env_path = "/app/frontend/.env"
    if os.path.exists(env_path):
        with open(env_path) as f:
            for line in f:
                if line.startswith("REACT_APP_BACKEND_URL="):
                    BASE_URL = line.strip().split("=", 1)[1].strip().strip('"')
                    break

assert BASE_URL, "REACT_APP_BACKEND_URL must be set"
BASE_URL = BASE_URL.rstrip("/")
API = f"{BASE_URL}/api"


@pytest.fixture(scope="module")
def client():
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json"})
    return s


# ---------- Health ----------

def test_root_health(client):
    r = client.get(f"{API}/")
    assert r.status_code == 200
    assert r.json().get("message") == "Hello World"


# ---------- Contact: Create ----------

@pytest.fixture(scope="module")
def created_contact(client):
    payload = {
        "name": "TEST_John Doe",
        "email": "test_john@example.com",
        "company": "TEST Corp",
        "phone": "+1-555-0100",
        "subject": "TEST Inquiry about AI Data Centre",
        "message": "We are interested in your AI Data Centre solutions for our facility."
    }
    r = client.post(f"{API}/contact", json=payload)
    assert r.status_code == 200, f"Expected 200, got {r.status_code}: {r.text}"
    data = r.json()
    # validate fields
    assert data["name"] == payload["name"]
    assert data["email"] == payload["email"]
    assert data["company"] == payload["company"]
    assert data["phone"] == payload["phone"]
    assert data["subject"] == payload["subject"]
    assert data["message"] == payload["message"]
    assert data["status"] == "new"
    assert "id" in data and isinstance(data["id"], str) and len(data["id"]) > 0
    assert "submitted_at" in data
    # ISO datetime check
    datetime.fromisoformat(data["submitted_at"].replace("Z", "+00:00"))
    # No _id leakage
    assert "_id" not in data
    return data


def test_contact_create_valid(created_contact):
    assert created_contact["id"]


def test_contact_create_invalid_email(client):
    payload = {
        "name": "TEST Invalid",
        "email": "not-an-email",
        "subject": "TEST",
        "message": "TEST"
    }
    r = client.post(f"{API}/contact", json=payload)
    assert r.status_code == 422, f"Expected 422, got {r.status_code}"


def test_contact_create_missing_name(client):
    payload = {
        "email": "test@example.com",
        "subject": "TEST",
        "message": "TEST"
    }
    r = client.post(f"{API}/contact", json=payload)
    assert r.status_code == 422


def test_contact_create_missing_subject(client):
    payload = {
        "name": "TEST",
        "email": "test@example.com",
        "message": "TEST"
    }
    r = client.post(f"{API}/contact", json=payload)
    assert r.status_code == 422


def test_contact_create_missing_message(client):
    payload = {
        "name": "TEST",
        "email": "test@example.com",
        "subject": "TEST"
    }
    r = client.post(f"{API}/contact", json=payload)
    assert r.status_code == 422


def test_contact_create_missing_email(client):
    payload = {
        "name": "TEST",
        "subject": "TEST",
        "message": "TEST"
    }
    r = client.post(f"{API}/contact", json=payload)
    assert r.status_code == 422


# ---------- Contact: Read ----------

def test_get_all_contacts_includes_created(client, created_contact):
    r = client.get(f"{API}/contact")
    assert r.status_code == 200
    data = r.json()
    assert isinstance(data, list)
    ids = [c["id"] for c in data]
    assert created_contact["id"] in ids
    # No _id leakage
    for c in data:
        assert "_id" not in c
        # ISO datetime
        assert "submitted_at" in c


def test_get_contacts_sorted_desc(client, created_contact):
    # Create a second contact to verify sort order
    payload = {
        "name": "TEST Second",
        "email": "test_second@example.com",
        "subject": "TEST Second",
        "message": "Second message"
    }
    r = client.post(f"{API}/contact", json=payload)
    assert r.status_code == 200
    second_id = r.json()["id"]

    r = client.get(f"{API}/contact")
    assert r.status_code == 200
    data = r.json()
    # Newest first — second should appear before first
    ids_in_order = [c["id"] for c in data]
    if created_contact["id"] in ids_in_order and second_id in ids_in_order:
        assert ids_in_order.index(second_id) < ids_in_order.index(created_contact["id"])


def test_get_contacts_filter_by_status_new(client, created_contact):
    r = client.get(f"{API}/contact", params={"status": "new"})
    assert r.status_code == 200
    data = r.json()
    assert all(c["status"] == "new" for c in data)


def test_get_contact_by_id(client, created_contact):
    r = client.get(f"{API}/contact/{created_contact['id']}")
    assert r.status_code == 200
    data = r.json()
    assert data["id"] == created_contact["id"]
    assert data["email"] == created_contact["email"]
    assert "_id" not in data


def test_get_contact_by_id_not_found(client):
    r = client.get(f"{API}/contact/non-existent-id-12345")
    assert r.status_code == 404


# ---------- Contact: Update ----------

def test_patch_contact_status_contacted(client, created_contact):
    r = client.patch(f"{API}/contact/{created_contact['id']}", json={"status": "contacted"})
    assert r.status_code == 200
    data = r.json()
    assert data["status"] == "contacted"
    assert data["id"] == created_contact["id"]
    # Verify persistence via GET
    g = client.get(f"{API}/contact/{created_contact['id']}")
    assert g.status_code == 200
    assert g.json()["status"] == "contacted"


def test_patch_contact_status_resolved(client, created_contact):
    r = client.patch(f"{API}/contact/{created_contact['id']}", json={"status": "resolved"})
    assert r.status_code == 200
    assert r.json()["status"] == "resolved"


def test_patch_contact_not_found(client):
    r = client.patch(f"{API}/contact/non-existent-id-12345", json={"status": "contacted"})
    assert r.status_code == 404


# ---------- Brochure ----------

@pytest.fixture(scope="module")
def created_download(client):
    payload = {
        "brochure_id": 1,
        "brochure_title": "TEST AI Data Centre Brochure",
        "user_info": {"source": "test_suite"}
    }
    r = client.post(f"{API}/brochure/download", json=payload)
    assert r.status_code == 200, f"Got {r.status_code}: {r.text}"
    data = r.json()
    assert data["brochure_id"] == 1
    assert data["brochure_title"] == payload["brochure_title"]
    assert "id" in data
    assert "downloaded_at" in data
    datetime.fromisoformat(data["downloaded_at"].replace("Z", "+00:00"))
    assert "_id" not in data
    assert data["user_info"] is not None
    assert data["user_info"].get("source") == "test_suite"
    # IP and user-agent should be enriched by the endpoint
    assert "ip" in data["user_info"]
    assert "user_agent" in data["user_info"]
    return data


def test_brochure_download_track(created_download):
    assert created_download["id"]


def test_brochure_download_second_brochure(client):
    payload = {"brochure_id": 2, "brochure_title": "TEST Surveillance Systems"}
    r = client.post(f"{API}/brochure/download", json=payload)
    assert r.status_code == 200
    assert r.json()["brochure_id"] == 2


def test_brochure_downloads_list(client, created_download):
    r = client.get(f"{API}/brochure/downloads")
    assert r.status_code == 200
    data = r.json()
    assert isinstance(data, list)
    ids = [d["id"] for d in data]
    assert created_download["id"] in ids
    for d in data:
        assert "_id" not in d


def test_brochure_downloads_filter_by_id(client, created_download):
    r = client.get(f"{API}/brochure/downloads", params={"brochure_id": 1})
    assert r.status_code == 200
    data = r.json()
    assert all(d["brochure_id"] == 1 for d in data)
    assert any(d["id"] == created_download["id"] for d in data)


def test_brochure_stats(client, created_download):
    r = client.get(f"{API}/brochure/stats")
    assert r.status_code == 200
    data = r.json()
    assert "total_downloads" in data
    assert "by_brochure" in data
    assert isinstance(data["by_brochure"], list)
    assert data["total_downloads"] >= 1
    # Each entry should have proper keys (no _id from $group)
    for entry in data["by_brochure"]:
        assert "brochure_id" in entry
        assert "brochure_title" in entry
        assert "total_downloads" in entry
        assert "_id" not in entry
        assert isinstance(entry["total_downloads"], int)
    # brochure_id=1 should appear
    ids = [e["brochure_id"] for e in data["by_brochure"]]
    assert 1 in ids
