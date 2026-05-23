import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { sectors } from '../data/mock';
import * as Icons from 'lucide-react';
import { Button } from '../components/ui/button';
import { Toaster } from '../components/ui/sonner';

// Sector-to-hero-image mapping (from the homepage slider)
const SECTOR_HERO_IMAGES = {
  'ai-datacenter': 'https://customer-assets.emergentagent.com/job_unified-sectors-hub/artifacts/hvtj9xx8_Gemini_Generated_Image_8s1um68s1um68s1u.png',
  'surveillance': 'https://customer-assets.emergentagent.com/job_unified-sectors-hub/artifacts/uffz2t6g_Gemini_Generated_Image_ws9c7mws9c7mws9c.png',
  'tactical-defence': 'https://customer-assets.emergentagent.com/job_unified-sectors-hub/artifacts/brmslvzt_WhatsApp%20Image%202026-05-23%20at%2013.35.56.jpeg',
  'hypercube': 'https://customer-assets.emergentagent.com/job_unified-sectors-hub/artifacts/vhiu62hg_WhatsApp%20Image%202026-05-23%20at%2012.50.42.jpeg',
  'green-energy': 'https://customer-assets.emergentagent.com/job_unified-sectors-hub/artifacts/lhuym3nb_ChatGPT%20Image%20May%2023%2C%202026%2C%2012_56_53%20AM.png',
};

const SectorDetailPage = () => {
  const { sectorId } = useParams();
  const navigate = useNavigate();
  const sector = sectors.find(s => s.id === sectorId);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  if (!sector) {
    return (
      <div className="min-h-screen bg-[#0a1628] flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-white mb-4">Sector Not Found</h1>
          <Button onClick={() => navigate('/')} className="bg-cyan-600 hover:bg-cyan-700">
            Back to Home
          </Button>
        </div>
      </div>
    );
  }

  const SectorIcon = Icons[sector.icon];

  // Sector-specific detailed content
  const getSectorDetails = () => {
    switch (sector.id) {
      case 'ai-datacenter':
        return {
          overview: {
            title: 'Astra Cyber City: India\'s AI Infrastructure Powerhouse',
            description: 'A groundbreaking "Concept-to-Compute" solution that represents a paradigm shift in how AI infrastructure is conceived, built, and operated. This 500 Megawatt campus in Sindhudurg, Maharashtra, is strategically positioned to become South Asia\'s premier AI computing destination.',
            highlights: [
              'World-class consortium with proven track record in data center development',
              'Strategic location near major subsea cable landing stations',
              'Tier-IV engineering with 99.995% uptime guarantee',
              'Complete ecosystem for 25,000+ technology professionals',
              '100% renewable energy commitment',
              'Rapid 24-month deployment timeline'
            ]
          },
          keyCapabilities: [
            {
              title: 'Massive Scale Infrastructure',
              description: '500 MW of power capacity across a purpose-built campus designed specifically for high-density AI workloads and next-generation computing requirements.',
              icon: 'Zap'
            },
            {
              title: 'Ultra-Low Latency Connectivity',
              description: 'Proximate to major subsea cable landing stations, providing direct connectivity to Middle East and Europe with minimal latency.',
              icon: 'Wifi'
            },
            {
              title: 'Sovereign Infrastructure',
              description: 'Provides the bedrock for India\'s AI transformation with complete data sovereignty and compliance with national regulations.',
              icon: 'Flag'
            },
            {
              title: 'Smart City Integration',
              description: 'Beyond server infrastructure, includes housing, amenities, and facilities for 25,000 technology professionals.',
              icon: 'Building2'
            },
            {
              title: 'Advanced Cooling Systems',
              description: 'Critical power and advanced cooling architecture designed to handle extreme heat density of AI processors.',
              icon: 'Droplet'
            },
            {
              title: 'Enterprise Security',
              description: 'Military-grade security protocols and hybrid cloud architecture ensuring data sovereignty and compliance.',
              icon: 'ShieldCheck'
            }
          ],
          technicalSpecs: {
            infrastructure: [
              { label: 'Total Power Capacity', value: '500 MW (5 x 100 MW)' },
              { label: 'Tier Standard', value: 'Tier-IV Certified' },
              { label: 'Uptime Guarantee', value: '99.995%' },
              { label: 'Data Center Racks', value: '15,000+' },
              { label: 'Campus Area', value: '500 Acres' },
              { label: 'Location', value: 'Sindhudurg, Maharashtra' }
            ],
            energy: [
              { label: 'Renewable Energy', value: '100% Committed' },
              { label: 'Power Source', value: 'Solar + Wind' },
              { label: 'Energy Redundancy', value: 'N+1 Configuration' },
              { label: 'PUE Target', value: '<1.3' },
              { label: 'Sustainability', value: 'Net-Zero Operations' },
              { label: 'Carbon Footprint', value: 'Minimal' }
            ],
            connectivity: [
              { label: 'Network Capacity', value: 'Multi-Terabit' },
              { label: 'Subsea Cable Access', value: 'Direct' },
              { label: 'Latency to ME', value: '<50ms' },
              { label: 'Latency to Europe', value: '<100ms' },
              { label: 'Network Redundancy', value: 'Multi-path' },
              { label: 'Carrier Neutral', value: 'Yes' }
            ]
          },
          useCases: [
            {
              title: 'AI Model Training',
              description: 'Large-scale training of foundation models, LLMs, and deep learning networks requiring massive compute power.',
              icon: 'Brain'
            },
            {
              title: 'Healthcare & Genomics',
              description: 'Processing medical imaging, genomic sequencing, and drug discovery workloads for India\'s 1.4 billion population.',
              icon: 'Heart'
            },
            {
              title: 'Smart Governance',
              description: 'Government AI initiatives, digital public infrastructure, and sovereign cloud services.',
              icon: 'Building'
            },
            {
              title: 'Financial Services',
              description: 'High-frequency trading, risk analysis, fraud detection, and real-time transaction processing.',
              icon: 'DollarSign'
            },
            {
              title: 'Research & Education',
              description: 'Academic research, scientific computing, and AI education for institutions across South Asia.',
              icon: 'GraduationCap'
            },
            {
              title: 'Enterprise AI',
              description: 'Business intelligence, predictive analytics, and AI-powered enterprise applications.',
              icon: 'Briefcase'
            }
          ],
          consortium: [
            {
              name: 'World One Enterprises',
              role: 'Consortium Leader',
              description: 'Project orchestration, stakeholder management, and strategic partnerships'
            },
            {
              name: 'Sterling and Wilson',
              role: 'EPC & MEP Excellence',
              description: 'World-leading data center construction and infrastructure delivery'
            },
            {
              name: 'IBM',
              role: 'AI & Hybrid Cloud',
              description: 'Advanced AI infrastructure, hybrid cloud solutions, and systems management'
            },
            {
              name: 'UB Tech',
              role: 'Advanced Solutions',
              description: 'Automation, predictive maintenance, and intelligent facility management'
            },
            {
              name: 'G42 & Stargate',
              role: 'Technology Partners',
              description: 'AI expertise and global best practices'
            }
          ]
        };

      case 'surveillance':
        return {
          overview: {
            title: 'Hawkeye-Sentinel: Next-Generation AI Surveillance',
            description: 'The world\'s first fully integrated AI-based surveillance system that redefines security through intelligent monitoring, multi-sensor fusion, and real-time threat response. Combining drones, cameras, and edge AI for unprecedented situational awareness.',
            highlights: [
              'Real-time processing with sub-100ms latency',
              'Multi-sensor fusion (drones, cameras, RF, acoustic)',
              '95%+ threat detection accuracy',
              'Edge AI for autonomous decision-making',
              'Privacy-compliant architecture',
              '110 specialized drones for diverse missions'
            ]
          },
          keyCapabilities: [
            {
              title: 'Multi-Sensor Integration',
              description: 'Seamless fusion of EO/IR cameras, radar systems, RF sensors, and acoustic arrays for comprehensive coverage.',
              icon: 'Radar'
            },
            {
              title: 'Edge AI Processing',
              description: 'Real-time analytics at the edge with autonomous decision-making capabilities directly in the field.',
              icon: 'Cpu'
            },
            {
              title: 'Drone Fleet Management',
              description: 'Coordinated operation of 110 drones including surveillance, interceptor, and tactical support units.',
              icon: 'Plane'
            },
            {
              title: 'Threat Detection',
              description: 'Advanced AI algorithms achieving 95%+ accuracy in identifying and classifying potential threats.',
              icon: 'Target'
            },
            {
              title: 'Emergency Response',
              description: 'Integrated with fire, EMS, and disaster response systems for rapid incident response.',
              icon: 'AlertTriangle'
            },
            {
              title: 'Privacy Protection',
              description: 'Built-in safeguards maintaining constitutional protections and civil liberties.',
              icon: 'ShieldCheck'
            }
          ],
          technicalSpecs: {
            performance: [
              { label: 'Detection Accuracy', value: '95%+' },
              { label: 'Response Time', value: '2-3 Minutes' },
              { label: 'Video Latency', value: '<100ms' },
              { label: 'System Uptime', value: '99.7%' },
              { label: 'Processing Speed', value: 'Real-time' },
              { label: 'Coverage Area', value: 'Scalable' }
            ],
            drones: [
              { label: 'Multi-Rotor Units', value: '50 Units' },
              { label: 'Fixed-Wing Units', value: '20 Units' },
              { label: 'Interceptor Drones', value: '15 Units' },
              { label: 'Tactical Support', value: '25 Units' },
              { label: 'Flight Endurance', value: 'Up to 3 Hours' },
              { label: 'Camera Resolution', value: 'Up to 8MP' }
            ],
            ai: [
              { label: 'Object Recognition', value: '95%+ Accuracy' },
              { label: 'Anomaly Detection', value: 'Behavioral AI' },
              { label: 'Predictive Analytics', value: 'Enabled' },
              { label: 'AR Overlays', value: 'Geospatial' },
              { label: 'Model Training', value: 'Continuous' },
              { label: 'Edge Compute', value: 'Ambarella CV75' }
            ]
          },
          useCases: [
            {
              title: 'Border Security',
              description: 'Perimeter monitoring, intrusion detection, and unauthorized access prevention for critical borders.',
              icon: 'Shield'
            },
            {
              title: 'Smart City Monitoring',
              description: 'Traffic flow analysis, crowd management, and public safety monitoring in urban areas.',
              icon: 'Building2'
            },
            {
              title: 'Critical Infrastructure',
              description: 'Protection of power plants, water facilities, airports, and government installations.',
              icon: 'Factory'
            },
            {
              title: 'Emergency Response',
              description: 'Fire, EMS, disaster response coordination, and search and rescue operations.',
              icon: 'Ambulance'
            },
            {
              title: 'Event Security',
              description: 'Large gathering monitoring, crowd density mapping, and VIP protection.',
              icon: 'Users'
            },
            {
              title: 'Industrial Safety',
              description: 'Construction site monitoring, hazardous area assessment, and worker safety compliance.',
              icon: 'HardHat'
            }
          ]
        };

      case 'hypercube':
        return {
          overview: {
            title: 'Hypercube: Sovereign AI Supercomputing',
            description: 'A revolutionary modular AI infrastructure delivering 480 PetaFLOPS of computing power with complete data sovereignty. Built with NVIDIA GB300 GPUs in containerized ARMADA pods for rapid deployment and exceptional efficiency.',
            highlights: [
              '480 PetaFLOPS FP4 performance',
              '576 NVIDIA GB300 GPUs',
              '16-week rapid deployment',
              'PUE 1.05-1.08 efficiency',
              'DPDP Act 2023 compliant',
              '26-37 month payback period'
            ]
          },
          keyCapabilities: [
            {
              title: 'Massive AI Performance',
              description: '480 PetaFLOPS FP4 computational power with 720 PFLOPS FP8 tensor core performance.',
              icon: 'Cpu'
            },
            {
              title: 'Sovereign Architecture',
              description: 'Complete data sovereignty compliance with DPDP Act 2023 and onshore processing.',
              icon: 'Flag'
            },
            {
              title: 'Modular Design',
              description: 'ARMADA container system enabling rapid deployment and easy scalability.',
              icon: 'Package'
            },
            {
              title: 'Ultra-Efficient Cooling',
              description: 'Direct liquid cooling achieving PUE 1.05-1.08 with 90% less water usage.',
              icon: 'Droplet'
            },
            {
              title: 'Rapid Deployment',
              description: 'Complete setup in just 16 weeks from procurement to commissioning.',
              icon: 'Rocket'
            },
            {
              title: 'High ROI',
              description: 'Exceptional financial returns with 26-37 month payback period.',
              icon: 'TrendingUp'
            }
          ],
          technicalSpecs: {
            compute: [
              { label: 'FP4 Performance', value: '480 PetaFLOPS' },
              { label: 'FP8 Performance', value: '720 PFLOPS' },
              { label: 'Total GPUs', value: '576 GB300' },
              { label: 'Memory Pool', value: '30 TB Unified' },
              { label: 'Memory Bandwidth', value: '130 TB/s' },
              { label: 'NVLink Fabric', value: '6th Gen' }
            ],
            infrastructure: [
              { label: 'Power Capacity', value: '2.5 MW' },
              { label: 'Container Config', value: '4x ARMADA' },
              { label: 'Storage Throughput', value: '500+ GB/s' },
              { label: 'Network Speed', value: '800 Gb/s' },
              { label: 'PUE Efficiency', value: '1.05-1.08' },
              { label: 'Deployment Time', value: '16 Weeks' }
            ],
            economics: [
              { label: 'Total CapEx', value: '$105M' },
              { label: 'Annual Revenue', value: '$44.36M' },
              { label: 'EBITDA Margin', value: '89-92%' },
              { label: 'Payback Period', value: '26-37 Months' },
              { label: 'IRR', value: '29-35%' },
              { label: 'ROI', value: 'Exceptional' }
            ]
          },
          useCases: [
            {
              title: 'Sovereign LLMs',
              description: 'Training and inference for national language models (BharatGen) with complete data sovereignty.',
              icon: 'MessageSquare'
            },
            {
              title: 'Defense & Security',
              description: 'Classified AI workloads, military applications, and national security operations.',
              icon: 'Shield'
            },
            {
              title: 'Healthcare AI',
              description: 'Medical imaging analysis, drug discovery, genomic research, and healthcare analytics.',
              icon: 'Heart'
            },
            {
              title: 'Climate Research',
              description: 'Weather modeling, climate prediction, agricultural analytics, and environmental studies.',
              icon: 'Cloud'
            },
            {
              title: 'Smart Governance',
              description: 'Government AI initiatives, digital infrastructure, and public service optimization.',
              icon: 'Building'
            },
            {
              title: 'Research & Education',
              description: 'Academic AI research, scientific computing, and advanced education programs.',
              icon: 'GraduationCap'
            }
          ]
        };

      case 'green-energy':
        return {
          overview: {
            title: 'HYMAX: Revolutionizing Telecom Energy',
            description: 'A patented hybrid renewable energy solution transforming India\'s 810,000+ cell towers. Combining solar, wind, and intelligent battery systems to eliminate diesel dependency while delivering 37% annual ROI.',
            highlights: [
              '37.33% annual ROI',
              '2.68 year payback period',
              '90-100% power replacement',
              'Patented technology with exclusive rights',
              'Zero diesel dependency',
              'Proven with major telecom operators'
            ]
          },
          keyCapabilities: [
            {
              title: 'Hybrid Power System',
              description: 'Integrated solar panels, vertical axis wind turbines, and advanced battery storage.',
              icon: 'Zap'
            },
            {
              title: 'Intelligent Control',
              description: 'ICS system optimizing power distribution and management for maximum efficiency.',
              icon: 'Settings'
            },
            {
              title: 'Exceptional ROI',
              description: '37.33% annual return on investment with proven financial viability.',
              icon: 'DollarSign'
            },
            {
              title: 'Rapid Payback',
              description: 'Complete investment recovery in just 2.68 years with sustained returns.',
              icon: 'Timer'
            },
            {
              title: 'Patent Protection',
              description: 'Exclusive patent rights granted by Government of India for green cell towers.',
              icon: 'Award'
            },
            {
              title: 'Zero Emissions',
              description: 'Complete elimination of diesel generators and carbon emissions.',
              icon: 'Leaf'
            }
          ],
          technicalSpecs: {
            system: [
              { label: 'Solar Capacity', value: '5 KW' },
              { label: 'Wind Turbines', value: '2 Units' },
              { label: 'Battery Storage', value: '10 KW/10KVA' },
              { label: 'Power Replacement', value: '90-100%' },
              { label: 'System Uptime', value: '24/7' },
              { label: 'Warranty', value: '10+ Years' }
            ],
            financial: [
              { label: 'Total CapEx', value: '$16,950' },
              { label: 'Annual Savings', value: '$5,650' },
              { label: 'Annual Revenue', value: '$6,780' },
              { label: 'ROI', value: '37.33%' },
              { label: 'Payback Period', value: '2.68 Years' },
              { label: 'Net Cashflow', value: '$6,328/year' }
            ],
            market: [
              { label: 'Current Towers', value: '810,000' },
              { label: 'Target by 2027', value: '1.5 Million' },
              { label: 'Market Opportunity', value: '$10 Billion' },
              { label: 'Diesel Eliminated', value: '5B Liters/year' },
              { label: 'CO2 Reduction', value: '12M Tonnes/year' },
              { label: 'Partners', value: 'All Major Telcos' }
            ]
          },
          useCases: [
            {
              title: 'Cell Tower Conversion',
              description: 'Retrofitting existing towers with hybrid renewable energy to eliminate diesel dependency.',
              icon: 'Radio'
            },
            {
              title: '5G Infrastructure',
              description: 'Powering new 5G tower deployments with sustainable energy from day one.',
              icon: 'Wifi'
            },
            {
              title: 'Remote Locations',
              description: 'Enabling reliable connectivity in areas with poor grid infrastructure.',
              icon: 'MapPin'
            },
            {
              title: 'Disaster Resilience',
              description: 'Maintaining communications during grid failures, natural disasters, and emergencies.',
              icon: 'Shield'
            },
            {
              title: 'Cost Optimization',
              description: 'Reducing operational expenses for telecom operators through renewable energy.',
              icon: 'TrendingDown'
            },
            {
              title: 'Sustainability Goals',
              description: 'Helping operators meet carbon neutrality targets and ESG commitments.',
              icon: 'Leaf'
            }
          ]
        };

      case 'tactical-defence':
        return {
          overview: {
            title: 'Advanced Tactical Defence Solutions',
            description: 'Next-generation military-grade defense systems integrating artificial intelligence, autonomous platforms, and advanced cybersecurity for mission-critical operations and national security.',
            highlights: [
              'AI-powered threat assessment',
              'Autonomous defense platforms',
              'Military-grade encryption',
              'Integrated C4ISR systems',
              'Electronic warfare capabilities',
              'Rapid deployment ready'
            ]
          },
          keyCapabilities: [
            {
              title: 'AI Analytics',
              description: 'Predictive threat assessment, strategic intelligence, and real-time situational awareness.',
              icon: 'Brain'
            },
            {
              title: 'Autonomous Systems',
              description: 'Unmanned platforms for reconnaissance, surveillance, and defensive operations.',
              icon: 'Bot'
            },
            {
              title: 'Cyber Defense',
              description: 'Military-grade encryption, threat mitigation, and network security protocols.',
              icon: 'Lock'
            },
            {
              title: 'Command & Control',
              description: 'Integrated C4ISR systems for unified command, control, communications, and intelligence.',
              icon: 'Radio'
            },
            {
              title: 'Electronic Warfare',
              description: 'RF jamming, signal intelligence, and electronic countermeasure capabilities.',
              icon: 'Waves'
            },
            {
              title: 'Rapid Deployment',
              description: 'Mobile units ready for immediate field operations in any terrain.',
              icon: 'Truck'
            }
          ],
          technicalSpecs: {
            systems: [
              { label: 'Response Time', value: 'Real-time' },
              { label: 'Encryption Level', value: 'Military-Grade' },
              { label: 'System Integration', value: 'C4ISR' },
              { label: 'Threat Detection', value: '99%+' },
              { label: 'Operational Range', value: 'Extended' },
              { label: 'Platform Type', value: 'Multi-domain' }
            ],
            capabilities: [
              { label: 'AI Processing', value: 'Edge + Cloud' },
              { label: 'Autonomous Ops', value: 'Full Spectrum' },
              { label: 'Cyber Defense', value: 'Advanced' },
              { label: 'EW Capability', value: 'Comprehensive' },
              { label: 'ISR Integration', value: 'Complete' },
              { label: 'Deployment', value: 'Rapid' }
            ],
            security: [
              { label: 'Data Protection', value: 'AES-256' },
              { label: 'Network Security', value: 'Zero Trust' },
              { label: 'Access Control', value: 'Biometric' },
              { label: 'Threat Intel', value: 'Real-time' },
              { label: 'Compliance', value: 'Military Standards' },
              { label: 'Redundancy', value: 'Multi-layer' }
            ]
          },
          useCases: [
            {
              title: 'Border Defense',
              description: 'Autonomous monitoring and threat detection systems for national borders.',
              icon: 'Shield'
            },
            {
              title: 'Naval Operations',
              description: 'Maritime surveillance, threat assessment, and naval defense systems.',
              icon: 'Anchor'
            },
            {
              title: 'Air Defense',
              description: 'Integrated air defense systems with autonomous threat detection and response.',
              icon: 'Plane'
            },
            {
              title: 'Cyber Warfare',
              description: 'Defensive and offensive cyber capabilities for network operations.',
              icon: 'Lock'
            },
            {
              title: 'Intelligence Ops',
              description: 'Advanced ISR systems for reconnaissance and intelligence gathering.',
              icon: 'Eye'
            },
            {
              title: 'Urban Combat',
              description: 'Tactical systems for urban warfare and counter-terrorism operations.',
              icon: 'Building'
            }
          ]
        };

      default:
        return null;
    }
  };

  const details = getSectorDetails();

  return (
    <div className="min-h-screen bg-[#0a1628]">
      <Header />
      
      <main>
        {/* Hero Section with Sector Slider Image as Background */}
        <section className="relative pt-32 pb-20 overflow-hidden">
          {/* Background Image */}
          <div
            className="absolute inset-0 w-full h-full bg-cover bg-center bg-no-repeat"
            style={{
              backgroundImage: `url("${SECTOR_HERO_IMAGES[sector.id] || ''}")`,
            }}
          />
          {/* Dark Gradient Overlay for text readability */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#0a1628]/85 via-[#0a1628]/65 to-[#0a1628]/95" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0a1628]/60 via-transparent to-[#0a1628]/60" />

          <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <div className="flex justify-center mb-6">
                <div className="w-24 h-24 bg-cyan-500/20 backdrop-blur-md border border-cyan-400/30 rounded-2xl flex items-center justify-center shadow-lg shadow-cyan-500/20">
                  <SectorIcon className="text-cyan-300" size={48} />
                </div>
              </div>
              <h1
                className="text-5xl sm:text-6xl font-bold text-white mb-4"
                style={{ textShadow: '0 4px 24px rgba(0,0,0,0.85), 0 2px 8px rgba(0,0,0,0.95)' }}
              >
                {sector.title}
              </h1>
              <p
                className="text-2xl text-amber-300 mb-6 font-semibold"
                style={{ textShadow: '0 0 24px rgba(252,211,77,0.5), 0 2px 8px rgba(0,0,0,0.9)' }}
              >
                {sector.subtitle}
              </p>
              <p
                className="text-xl text-slate-100 max-w-4xl mx-auto leading-relaxed"
                style={{ textShadow: '0 2px 8px rgba(0,0,0,0.9)' }}
              >
                {details.overview.description}
              </p>
            </div>

            {/* Highlights Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-6xl mx-auto">
              {details.overview.highlights.map((highlight, idx) => (
                <div key={idx} className="glass-effect rounded-lg p-4 flex items-start space-x-3">
                  <Icons.CheckCircle className="text-cyan-400 flex-shrink-0 mt-1" size={20} />
                  <span className="text-slate-100 text-sm">{highlight}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Key Capabilities Section */}
        <section className="py-20 bg-[#0f172a]">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-4xl font-bold text-white text-center mb-12">
              Key Capabilities
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
              {details.keyCapabilities.map((capability, idx) => {
                const CapIcon = Icons[capability.icon];
                return (
                  <div
                    key={idx}
                    className="glass-effect rounded-xl p-6 hover:border-cyan-500/30 transition-all duration-300 hover:transform hover:scale-105"
                  >
                    <div className="flex items-start space-x-4">
                      <div className="flex-shrink-0">
                        <div className="w-14 h-14 bg-cyan-600/20 rounded-lg flex items-center justify-center">
                          <CapIcon className="text-cyan-400" size={28} />
                        </div>
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-white mb-2">
                          {capability.title}
                        </h3>
                        <p className="text-sm text-slate-400">
                          {capability.description}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Technical Specifications Section */}
        <section className="py-20 bg-gradient-to-b from-[#1e293b] to-[#0f172a]">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-4xl font-bold text-white text-center mb-12">
              Technical Specifications
            </h2>
            <div className="grid lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
              {Object.entries(details.technicalSpecs).map(([category, specs], idx) => (
                <div key={idx} className="glass-effect rounded-2xl p-8">
                  <h3 className="text-2xl font-bold text-cyan-400 mb-6 capitalize">
                    {category}
                  </h3>
                  <div className="space-y-4">
                    {specs.map((spec, specIdx) => (
                      <div key={specIdx} className="border-l-2 border-cyan-500 pl-4">
                        <div className="text-sm text-slate-400 mb-1">{spec.label}</div>
                        <div className="text-lg font-bold text-white">{spec.value}</div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Use Cases Section */}
        <section className="py-20 bg-[#0f172a]">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-4xl font-bold text-white text-center mb-12">
              Applications & Use Cases
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
              {details.useCases.map((useCase, idx) => {
                const UseCaseIcon = Icons[useCase.icon];
                return (
                  <div
                    key={idx}
                    className="glass-effect rounded-xl p-6 hover:border-cyan-500/30 transition-all duration-300"
                  >
                    <div className="flex items-center mb-4">
                      <div className="w-12 h-12 bg-cyan-600/20 rounded-lg flex items-center justify-center mr-4">
                        <UseCaseIcon className="text-cyan-400" size={24} />
                      </div>
                      <h3 className="text-xl font-semibold text-white">
                        {useCase.title}
                      </h3>
                    </div>
                    <p className="text-slate-400 text-sm">
                      {useCase.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Consortium Section (for AI Data Center) */}
        {sector.id === 'ai-datacenter' && details.consortium && (
          <section className="py-20 bg-gradient-to-b from-[#1e293b] to-[#0f172a]">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <h2 className="text-4xl font-bold text-white text-center mb-12">
                Our Consortium Partners
              </h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
                {details.consortium.map((partner, idx) => (
                  <div key={idx} className="glass-effect rounded-xl p-6">
                    <h3 className="text-xl font-bold text-cyan-400 mb-2">
                      {partner.name}
                    </h3>
                    <p className="text-sm font-semibold text-slate-300 mb-3">
                      {partner.role}
                    </p>
                    <p className="text-sm text-slate-400">
                      {partner.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* CTA Section */}
        <section className="py-20 bg-[#0f172a]">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-4xl font-bold text-white mb-6">
              Ready to Transform Your Infrastructure?
            </h2>
            <p className="text-xl text-slate-300 mb-8 max-w-3xl mx-auto">
              Get in touch with our team to learn more about {sector.title} and how it can benefit your organization.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                onClick={() => navigate('/#contact')}
                className="bg-cyan-600 hover:bg-cyan-700 text-white px-8 py-6 text-lg transition-all duration-300 shadow-lg shadow-cyan-600/50"
              >
                Contact Our Team
              </Button>
              <Button
                onClick={() => navigate('/#brochures')}
                variant="outline"
                className="border-cyan-600 text-cyan-400 hover:bg-cyan-600/10 px-8 py-6 text-lg"
              >
                Download Brochure
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <Toaster />
    </div>
  );
};

export default SectorDetailPage;
