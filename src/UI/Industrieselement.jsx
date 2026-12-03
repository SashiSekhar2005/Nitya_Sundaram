import React, { useEffect, useState } from "react";
import { Link } from "react-router";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Building2,
  CheckCircle2,
  Clapperboard,
  Factory,
  GraduationCap,
  HeartPulse,
  Landmark,
  Phone,
  Plane,
  Rocket,
  ShoppingBag,
  Sprout,
  Ticket,
  Truck,
  X,
} from "lucide-react";

const INDUSTRY_ICONS = {
  startups: Rocket,
  education: GraduationCap,
  healthcare: HeartPulse,
  retail: ShoppingBag,
  finance: Landmark,
  manufacturing: Factory,
  realestate: Building2,
  hospitality: Plane,
  logistics: Truck,
  agriculture: Sprout,
  ticket: Ticket,
  media: Clapperboard,
};

const Industrieselement = () => {
  const [selectedIndustry, setSelectedIndustry] = useState(null);

  useEffect(() => {
    if (!selectedIndustry) return undefined;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setSelectedIndustry(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedIndustry]);
  const INDUSTRIES = [
    {
      id: "startups",
      name: "Startups & SaaS Products",
      iconName: "GraduationCap",
      accentColor: "blue",
      overview:
        "Digital-first businesses need infrastructure that scales with growth. We help startups and SaaS companies build robust platforms that support rapid user acquisition, seamless onboarding, and sustainable growth from MVP to enterprise scale.",
      solutions: [
        {
          title: "MVP Development & Validation",
          description:
            "Rapid prototyping and iterative development to test market fit with real users quickly and cost-effectively.",
        },
        {
          title: "Multi-Tenant SaaS Architecture",
          description:
            "Scalable cloud infrastructure with tenant isolation, custom branding, and flexible subscription management.",
        },
        {
          title: "API & Integration Platform",
          description:
            "RESTful APIs and webhook systems that enable seamless third-party integrations and ecosystem building.",
        },
        {
          title: "Analytics & Insights Dashboard",
          description:
            "Real-time metrics tracking for user behavior, product usage, conversion funnels, and business KPIs.",
        },
        {
          title: "Automated Billing & Subscription",
          description:
            "Flexible pricing models with automated invoicing, payment processing, and revenue recognition systems.",
        },
      ],
    },
    {
      id: "education",
      name: "Education",
      iconName: "GraduationCap",
      accentColor: "blue",
      overview:
        "The education sector is witnessing a paradigm shift towards personalized and accessible learning. We bridge the digital divide by creating immersive platforms that empower both educators and students worldwide.",
      solutions: [
        {
          title: "Learning Management System (LMS)",
          description:
            "Comprehensive platforms for course delivery, student engagement, and automated grading.",
        },
        {
          title: "Student Information System",
          description:
            "Centralized hubs for managing student records, attendance, and administrative workflows.",
        },
        {
          title: "Virtual Classroom Platform",
          description:
            "Real-time collaborative environments featuring interactive whiteboards and live streaming.",
        },
        {
          title: "Educational Mobile Apps",
          description:
            "On-the-go learning experiences with offline access and gamified educational content.",
        },
        {
          title: "AI-Powered Assessment Tools",
          description:
            "Smart evaluation systems that provide instant feedback and adaptive testing paths.",
        },
      ],
    },
    {
      id: "healthcare",
      name: "Healthcare",
      iconName: "HeartPulse",
      accentColor: "rose",
      overview:
        "Innovation in healthcare technology is saving lives through better data management and remote care. Our solutions focus on interoperability, security, and enhancing the patient-provider relationship.",
      solutions: [
        {
          title: "Hospital Management System (HMS)",
          description:
            "Integrated software to manage clinical, financial, and administrative operations seamlessly.",
        },
        {
          title: "Electronic Health Records (EHR)",
          description:
            "Secure, cloud-based digital repositories for patient histories accessible across care networks.",
        },
        {
          title: "Telemedicine Platform",
          description:
            "End-to-end encrypted video consultation tools with integrated scheduling and prescriptions.",
        },
        {
          title: "Patient Portal & Mobile App",
          description:
            "Self-service tools for patients to view results, book appointments, and track health metrics.",
        },
        {
          title: "Medical Billing & Insurance",
          description:
            "Automated revenue cycle management with real-time insurance verification and claims processing.",
        },
      ],
    },
    {
      id: "retail",
      name: "Retail & E-commerce",
      iconName: "ShoppingBag",
      accentColor: "orange",
      overview:
        "Digital retail transformation is about creating unified commerce experiences. We help brands build resilient digital stores that integrate perfectly with their physical operations.",
      solutions: [
        {
          title: "E-commerce Platform Development",
          description:
            "High-performance, scalable online stores with custom UX/UI and multi-currency support.",
        },
        {
          title: "Inventory Management System",
          description:
            "Real-time stock tracking across multiple channels and warehouses with automated reordering.",
        },
        {
          title: "Point of Sale (POS) Solutions",
          description:
            "Modern cloud-based POS systems that sync offline sales with online inventory instantly.",
        },
        {
          title: "Customer Relationship Management",
          description:
            "Data-driven CRM platforms for personalized marketing and customer loyalty programs.",
        },
        {
          title: "AI Recommendation Engine",
          description:
            "Advanced algorithms that predict user behavior to suggest relevant products and increase AOV.",
        },
      ],
    },
    {
      id: "finance",
      name: "Finance & Banking",
      iconName: "Landmark",
      accentColor: "emerald",
      overview:
        "Fintech innovations are redefining how wealth is managed and moved. Our secure financial solutions ensure compliance while delivering friction-free user experiences for the modern economy.",
      solutions: [
        {
          title: "Digital Banking Platform",
          description:
            "Full-featured web and mobile banking solutions with secure authentication and real-time alerts.",
        },
        {
          title: "Payment Gateway Integration",
          description:
            "Seamless processing for global transactions with support for cards, wallets, and crypto.",
        },
        {
          title: "Fraud Detection System",
          description:
            "AI-driven security layers that monitor transactions for anomalies and prevent unauthorized access.",
        },
        {
          title: "Investment Portfolio Management",
          description:
            "Advanced dashboards for tracking assets, performance analytics, and automated rebalancing.",
        },
        {
          title: "Mobile Wallet & UPI Solutions",
          description:
            "Instant peer-to-peer and merchant payment solutions optimized for mobile-first markets.",
        },
      ],
    },
    {
      id: "manufacturing",
      name: "Manufacturing",
      iconName: "Factory",
      accentColor: "slate",
      overview:
        "Industry 4.0 is transforming traditional factories into smart, data-driven ecosystems. We provide the digital backbone for automated production lines and global supply chain visibility.",
      solutions: [
        {
          title: "Enterprise Resource Planning (ERP)",
          description:
            "Unified systems for managing production, procurement, HR, and finance under one roof.",
        },
        {
          title: "Supply Chain Management",
          description:
            "End-to-end visibility into raw material sourcing, logistics, and vendor performance.",
        },
        {
          title: "IoT-Based Asset Tracking",
          description:
            "Real-time monitoring of machinery health and inventory location using smart sensors.",
        },
        {
          title: "Quality Control Automation",
          description:
            "Computer vision and AI systems that detect defects on the assembly line with high precision.",
        },
        {
          title: "Predictive Maintenance",
          description:
            "Analytics platforms that predict equipment failure before it happens, reducing downtime.",
        },
      ],
    },
    {
      id: "realestate",
      name: "Real Estate & Construction",
      iconName: "Building2",
      accentColor: "amber",
      overview:
        "PropTech is revolutionizing how we buy, sell, and build. Our digital tools bring transparency to property transactions and efficiency to complex construction project management.",
      solutions: [
        {
          title: "Property Management System",
          description:
            "Complete portals for rent collection, maintenance requests, and tenant communications.",
        },
        {
          title: "Virtual Property Tours (AR/VR)",
          description:
            "Immersive 3D walkthroughs that allow potential buyers to explore properties remotely.",
        },
        {
          title: "Real Estate CRM Platform",
          description:
            "Lead tracking, automated follow-ups, and listing management for high-performing agencies.",
        },
        {
          title: "Construction Project Management",
          description:
            "Tools for tracking site progress, budget allocation, and worker safety compliance.",
        },
        {
          title: "Smart Building Automation",
          description:
            "IoT integrations for managing energy efficiency, lighting, and security in modern complexes.",
        },
      ],
    },
    {
      id: "hospitality",
      name: "Travel & Tourism",
      iconName: "Hotel",
      accentColor: "indigo",
      overview:
        "Guest experiences today begin long before arrival. We help hospitality leaders craft memorable digital journeys that translate into higher occupancy and superior guest satisfaction.",
      solutions: [
        {
          title: "Hotel Booking & Management",
          description:
            "Direct booking engines with real-time room availability and dynamic pricing modules.",
        },
        {
          title: "Guest Experience Mobile App",
          description:
            "Contactless check-in, digital keys, and in-room service ordering from any smartphone.",
        },
        {
          title: "Restaurant POS & Ordering",
          description:
            "Efficient kitchen display systems and QR-code-based ordering for modern dining.",
        },
        {
          title: "Travel Planning Platform",
          description:
            "Comprehensive itinerary builders that integrate flights, hotels, and local activities.",
        },
        {
          title: "Digital Concierge Services",
          description:
            "AI-powered chatbots and live chat support for instant guest assistance 24/7.",
        },
      ],
    },
    {
      id: "logistics",
      name: "Logistics & Transportation",
      iconName: "Truck",
      accentColor: "red",
      overview:
        "Efficiency in motion is the goal of supply chain digitization. Our platforms optimize routes, track fleets, and ensure every shipment reaches its destination on time and at the lowest cost.",
      solutions: [
        {
          title: "Fleet Management System",
          description:
            "Real-time GPS tracking, driver behavior monitoring, and fuel consumption analytics.",
        },
        {
          title: "Route Optimization Software",
          description:
            "Smart algorithms that calculate the fastest and most efficient delivery paths dynamically.",
        },
        {
          title: "Warehouse Management System",
          description:
            "Automated bin tracking, picking/packing workflows, and space utilization reports.",
        },
        {
          title: "Real-Time Tracking Platform",
          description:
            "Customer-facing portals for live package updates and delivery notifications.",
        },
        {
          title: "Last-Mile Delivery Solutions",
          description:
            "Mobile tools for delivery personnel with electronic proof-of-delivery (ePOD) features.",
        },
      ],
    },
    {
      id: "agriculture",
      name: "Agriculture & AgriTech",
      iconName: "Sprout",
      accentColor: "green",
      overview:
        "Smart farming is the future of global food security. We develop digital solutions that help farmers maximize yields through data-driven insights and connected hardware.",
      solutions: [
        {
          title: "Farm Management System",
          description:
            "Digital logs for crop cycles, chemical applications, and labor management.",
        },
        {
          title: "IoT Crop Monitoring",
          description:
            "Soil moisture, nutrient level, and temperature monitoring using distributed sensor networks.",
        },
        {
          title: "Agricultural Marketplace",
          description:
            "Direct-to-market platforms connecting farmers with wholesalers and consumers.",
        },
        {
          title: "Weather Prediction & Analytics",
          description:
            "Localized weather forecasts integrated with harvest scheduling recommendations.",
        },
        {
          title: "Supply Chain Traceability",
          description:
            "Blockchain-based logs that track food from seed to shelf for ultimate transparency.",
        },
      ],
    },
    {
      id: "ticket",
      name: "Ticket Booking Platform",
      iconName: "PlayCircle",
      accentColor: "purple",
      overview:
        "eamless ticketing experiences drive attendance and revenue. We help event organizers, venues, and entertainment providers build powerful booking platforms that handle high-volume sales, ensure secure transactions, and create memorable experiences from purchase to entry.",
      solutions: [
        {
          title: "Multi-Event Ticketing Engine",
          description:
            "Comprehensive booking system supporting concerts, sports, theater, and festivals with flexible seating maps and pricing tiers.",
        },
        {
          title: "Dynamic Pricing & Inventory",
          description:
            "Real-time seat availability with demand-based pricing algorithms, early bird discounts, and group booking management.",
        },
        {
          title: "Secure Payment Gateway",
          description:
            "PCI-compliant payment processing with multiple payment methods, split payments, and instant refund capabilities.",
        },
        {
          title: "Digital Ticket & QR Validation",
          description:
            "Mobile-first e-tickets with secure QR codes, contactless entry scanning, and fraud prevention mechanisms.",
        },
        {
          title: "Customer Portal & Management",
          description:
            "Self-service dashboards for ticket transfers, upgrades, cancellations, and personalized event recommendations.",
        },
      ],
    },
    {
      id: "media",
      name: "Media & Entertainment",
      iconName: "PlayCircle",
      accentColor: "purple",
      overview:
        "Content is king, but delivery is the crown. We build the infrastructure for modern media consumption, from high-fidelity streaming to social engagement and rights management.",
      solutions: [
        {
          title: "OTT Streaming Platform",
          description:
            "Scalable video-on-demand and live streaming services with global CDN integration.",
        },
        {
          title: "Content Management System",
          description:
            "Dynamic editorial tools for managing large-scale news, blog, and media repositories.",
        },
        {
          title: "Social Media Management",
          description:
            "Advanced schedulers and engagement monitors for multi-platform brand presence.",
        },
        {
          title: "Digital Rights Management",
          description:
            "Secure encryption and licensing tools to protect intellectual property from piracy.",
        },
        {
          title: "Audience Analytics Dashboard",
          description:
            "In-depth insights into viewer behavior, content performance, and demographic trends.",
        },
      ],
    },
     
     
      
    
  ];

  const colorVariants = {
    blue: "bg-blue-50 text-blue-600 border-blue-100 group-hover:bg-blue-600",
    rose: "bg-rose-50 text-rose-600 border-rose-100 group-hover:bg-rose-600",
    orange:
      "bg-orange-50 text-orange-600 border-orange-100 group-hover:bg-orange-600",
    emerald:
      "bg-emerald-50 text-emerald-600 border-emerald-100 group-hover:bg-emerald-600",
    slate:
      "bg-slate-100 text-slate-700 border-slate-200 group-hover:bg-slate-700",
    amber:
      "bg-amber-50 text-amber-600 border-amber-100 group-hover:bg-amber-600",
    indigo:
      "bg-indigo-50 text-indigo-600 border-indigo-100 group-hover:bg-indigo-600",
    red: "bg-red-50 text-red-600 border-red-100 group-hover:bg-red-600",
    green:
      "bg-green-50 text-green-600 border-green-100 group-hover:bg-green-600",
    purple:
      "bg-purple-50 text-purple-600 border-purple-100 group-hover:bg-purple-600",
  };

  return (
    <>
      <section className="py-16 sm:py-24 bg-brand-surface border-b border-brand-earth/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-14">
            <span className="inline-flex items-center rounded-full bg-brand-gold/20 border border-brand-gold/40 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-brand-earth mb-3">
              Industry Verticals
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-brand-teal tracking-tight">
              Expertise Across Verticals
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600">
              Select any industry box below to explore tailored architecture, workflows, and core solutions.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
            {INDUSTRIES.map((industry) => {
              const Icon = INDUSTRY_ICONS[industry.id] || Rocket;
              return (
                <button
                  key={industry.id}
                  type="button"
                  onClick={() => setSelectedIndustry(industry)}
                  className="group text-left rounded-2xl bg-white border border-brand-earth/15 p-5 shadow-xs hover:shadow-xl hover:-translate-y-1 hover:border-brand-gold/60 transition-all duration-200 flex flex-col justify-between cursor-pointer"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3.5">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-gold/20 text-brand-earth border border-brand-gold/30 group-hover:bg-brand-gold group-hover:text-slate-950 transition-colors">
                        <Icon className="w-5 h-5" />
                      </span>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-brand-earth bg-brand-earth-soft px-2.5 py-0.5 rounded-full">
                        {industry.solutions.length} Solutions
                      </span>
                    </div>

                    <h3 className="text-base sm:text-lg font-bold text-brand-teal group-hover:text-brand-earth transition-colors">
                      {industry.name}
                    </h3>
                    <p className="mt-1.5 text-xs text-slate-600 leading-relaxed line-clamp-2">
                      {industry.overview}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-brand-teal group-hover:text-brand-earth transition-colors">
                    <span>View details</span>
                    <ArrowUpRight className="w-4 h-4 text-brand-gold group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Industry Details Popup Modal */}
      <AnimatePresence>
        {selectedIndustry && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedIndustry(null)}
            className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="industry-modal-title"
              className="relative w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-3xl bg-white border border-brand-earth/15 shadow-2xl p-6 sm:p-8"
            >
              {(() => {
                const ModalIcon = INDUSTRY_ICONS[selectedIndustry.id] || Rocket;
                return (
                  <>
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-center gap-3.5">
                        <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand-gold/20 text-brand-earth border border-brand-gold/40">
                          <ModalIcon className="w-6 h-6" />
                        </span>
                        <div>
                          <span className="inline-block text-[11px] font-bold uppercase tracking-widest text-brand-earth">
                            {selectedIndustry.solutions.length} Core Solutions
                          </span>
                          <h3
                            id="industry-modal-title"
                            className="text-xl sm:text-2xl font-extrabold text-brand-teal"
                          >
                            {selectedIndustry.name}
                          </h3>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => setSelectedIndustry(null)}
                        aria-label="Close modal"
                        className="rounded-full p-2 text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer"
                      >
                        <X className="w-5 h-5" />
                      </button>
                    </div>

                    <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
                      {selectedIndustry.overview}
                    </p>

                    <div className="mt-6">
                      <h4 className="text-xs font-bold uppercase tracking-widest text-brand-earth mb-3">
                        What We Build
                      </h4>
                      <div className="space-y-2.5">
                        {selectedIndustry.solutions.map((sol, idx) => (
                          <div
                            key={idx}
                            className="flex items-start gap-3 rounded-2xl bg-brand-surface border border-brand-earth/10 p-3.5 sm:p-4"
                          >
                            <CheckCircle2 className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" />
                            <div>
                              <h5 className="text-sm font-bold text-brand-teal">
                                {sol.title}
                              </h5>
                              <p className="mt-0.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                                {sol.description}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="mt-6 pt-5 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <p className="text-xs sm:text-sm font-medium text-slate-600">
                        Need a custom solution for{" "}
                        <span className="font-bold text-brand-teal">
                          {selectedIndustry.name}
                        </span>
                        ?
                      </p>
                      <Link
                        to="/contact"
                        onClick={() => setSelectedIndustry(null)}
                        className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-gold hover:bg-brand-gold-hover px-5 py-2.5 text-xs sm:text-sm font-bold text-slate-950 shadow-sm transition-colors"
                      >
                        <Phone className="w-4 h-4" />
                        <span>Book a Free Call</span>
                      </Link>
                    </div>
                  </>
                );
              })()}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Industrieselement;
