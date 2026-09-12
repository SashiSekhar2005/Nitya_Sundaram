import React from "react";
import { Quote ,GraduationCap , HeartPulse , ShoppingBag} from "lucide-react";

const Industrieselement = () => {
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
      <section className="py-32 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
              Expertise Across Verticals
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Discover how we leverage specialized technology to solve complex
              problems across 10 core industries.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {INDUSTRIES.map((industry) => (
              
              <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm hover:shadow-xl hover:shadow-slate-200/50 transition-all group flex flex-col  h-full">
                

                <h3 className="text-2xl font-bold text-slate-900 mb-4 group-hover:text-blue-600 transition-colors">
                  {industry.name}
                </h3>
                <p className="text-slate-600 mb-8 leading-relaxed">
                  {industry.overview}
                </p>

                <div className="mt-0 ">
                  <h4 className="text-sm font-bold uppercase tracking-wider text-slate-400 mb-4">
                    Core Solutions
                  </h4>
                  <ul className="space-y-3">
                    {industry.solutions.map((sol, idx) => (
                      <li
                        key={idx}
                        className="flex gap-3 items-start group/sol"
                      >
                        <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-blue-500 group-hover/sol:scale-125 transition-transform"></div>
                        <div>
                          <span className="block font-semibold text-slate-800 text-sm">
                            {sol.title}
                          </span>
                          <span className="text-xs text-slate-500 leading-tight">
                            {sol.description}
                          </span>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Industrieselement;
