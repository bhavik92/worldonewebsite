"""
Notification senders for new contact form submissions.

Both functions are intentionally non-async, gracefully no-op when credentials
are missing, and never raise — they are designed to be scheduled via
FastAPI BackgroundTasks so failures never block the API response.
"""
import logging
import os
from typing import Optional

logger = logging.getLogger("notifications")


def _env(name: str) -> Optional[str]:
    """Read an env var, returning None if missing or empty."""
    value = os.environ.get(name, "").strip()
    return value or None


def send_sales_email(contact: dict) -> None:
    """Send a transactional email via Resend on new contact submission."""
    api_key = _env("RESEND_API_KEY")
    recipients_raw = _env("SALES_NOTIFICATION_EMAILS")
    from_email = _env("RESEND_FROM_EMAIL") or "onboarding@resend.dev"

    if not api_key or not recipients_raw:
        logger.info(
            "Skipping Resend email — missing RESEND_API_KEY or SALES_NOTIFICATION_EMAILS",
            extra={"contact_id": contact.get("id")},
        )
        return

    try:
        import resend  # imported lazily so the app boots even if the SDK isn't installed
        resend.api_key = api_key

        recipients = [e.strip() for e in recipients_raw.split(",") if e.strip()]

        subject = f"[World One] New lead: {contact.get('subject') or 'Contact form submission'}"
        html = f"""
            <h2 style="font-family: Arial, sans-serif; color: #0a1628;">New Contact Form Submission</h2>
            <table style="font-family: Arial, sans-serif; color: #1e293b; border-collapse: collapse;">
              <tr><td style="padding: 6px 12px;"><strong>Name</strong></td><td style="padding: 6px 12px;">{contact.get('name', '')}</td></tr>
              <tr><td style="padding: 6px 12px;"><strong>Email</strong></td><td style="padding: 6px 12px;">{contact.get('email', '')}</td></tr>
              <tr><td style="padding: 6px 12px;"><strong>Company</strong></td><td style="padding: 6px 12px;">{contact.get('company') or '—'}</td></tr>
              <tr><td style="padding: 6px 12px;"><strong>Phone</strong></td><td style="padding: 6px 12px;">{contact.get('phone') or '—'}</td></tr>
              <tr><td style="padding: 6px 12px;"><strong>Subject</strong></td><td style="padding: 6px 12px;">{contact.get('subject', '')}</td></tr>
            </table>
            <h3 style="font-family: Arial, sans-serif; color: #0a1628; margin-top: 20px;">Message</h3>
            <p style="font-family: Arial, sans-serif; color: #334155; white-space: pre-wrap;">{contact.get('message', '')}</p>
            <hr style="border: none; border-top: 1px solid #cbd5e1; margin: 24px 0;" />
            <p style="font-family: Arial, sans-serif; color: #64748b; font-size: 12px;">
              Submission ID: {contact.get('id', 'n/a')} • Received at {contact.get('submitted_at', 'n/a')}
            </p>
        """

        result = resend.Emails.send({
            "from": from_email,
            "to": recipients,
            "subject": subject,
            "html": html,
            "reply_to": contact.get("email"),
        })
        logger.info(
            "Sent Resend email notification",
            extra={"contact_id": contact.get("id"), "resend_id": getattr(result, "id", None) if not isinstance(result, dict) else result.get("id")},
        )
    except Exception:
        logger.exception(
            "Failed to send Resend email notification",
            extra={"contact_id": contact.get("id")},
        )


def send_sales_whatsapp(contact: dict) -> None:
    """Send a WhatsApp message via Twilio on new contact submission."""
    sid = _env("TWILIO_ACCOUNT_SID")
    token = _env("TWILIO_AUTH_TOKEN")
    from_number = _env("TWILIO_WHATSAPP_FROM") or "whatsapp:+14155238886"
    to_number = _env("TWILIO_WHATSAPP_TO")

    if not sid or not token or not to_number:
        logger.info(
            "Skipping Twilio WhatsApp — missing TWILIO credentials or TWILIO_WHATSAPP_TO",
            extra={"contact_id": contact.get("id")},
        )
        return

    try:
        from twilio.rest import Client  # imported lazily
        client = Client(sid, token)

        body = (
            f"🌐 *World One — New Lead*\n\n"
            f"*Name:* {contact.get('name', '')}\n"
            f"*Email:* {contact.get('email', '')}\n"
            f"*Company:* {contact.get('company') or '—'}\n"
            f"*Phone:* {contact.get('phone') or '—'}\n"
            f"*Subject:* {contact.get('subject', '')}\n\n"
            f"_{(contact.get('message') or '')[:300]}_"
        )

        message = client.messages.create(
            from_=from_number if from_number.startswith("whatsapp:") else f"whatsapp:{from_number}",
            to=to_number if to_number.startswith("whatsapp:") else f"whatsapp:{to_number}",
            body=body,
        )
        logger.info(
            "Sent Twilio WhatsApp notification",
            extra={"contact_id": contact.get("id"), "twilio_sid": message.sid},
        )
    except Exception:
        logger.exception(
            "Failed to send Twilio WhatsApp notification",
            extra={"contact_id": contact.get("id")},
        )
