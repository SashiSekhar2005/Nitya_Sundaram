import React from "react";
import { Link } from "react-router";
import { Helmet } from "react-helmet-async";
import { ArrowUpRight, Cloud, Code2, Cpu, Globe, Megaphone, Smartphone } from "lucide-react";
import Faqs from "@/Textanimation.jsx/Faqs";
import GridScan from "@/components/ui/GridScan";
import StrokeText from "@/components/ui/StrokeText";

const serviceCards = [
  {
    title: "AI & Machine Learning",
    tag: "Intelligent Automation",
    description: "Custom AI chatbots, predictive analytics, and smart business workflows.",
    link: "/services/ai&ml",
    image: "/TechIMG/Ai_mage.png",
    icon: Cpu,
  },
  {
    title: "Website Development",
    tag: "Web Platforms",
    description: "Fast, SEO-ready websites and conversion-focused web applications.",
    link: "/services/websitedevelopment",
    image: "/TechIMG/Web.avif",
    icon: Globe,
  },
  {
    title: "Mobile App Development",
    tag: "iOS & Android",
    description: "Intuitive native and cross-platform apps built for everyday speed.",
    link: "/services/appdevelopment",
    image: "/TechIMG/Appdevelopment.jpg",
    icon: Smartphone,
  },
  {
    title: "Software Development",
    tag: "Enterprise Systems",
    description: "Tailored internal tools, APIs, and scalable backend architectures.",
    link: "/services/softwaredevelpoment",
    image: "/TechIMG/software.jpg",
    icon: Code2,
  },
  {
    title: "Digital Marketing",
    tag: "Brand Growth",
    description: "Technical SEO, content strategy, and ROI-driven ad campaigns.",
    link: "/services/digitalmarketing",
    image: "/TechIMG/Digital.jpeg",
    icon: Megaphone,
  },
  {
    title: "Cloud & DevOps",
    tag: "Infrastructure",
    description: "AWS/GCP architecture, CI/CD automation, and zero-downtime hosting.",
    link: "/services/cloud&webhosting",
    image: "/TechIMG/CLoud&devops.png",
    icon: Cloud,
  },
];

const Services = () => {
  const faqs = [
    {
      q: "What services does Nitya Sundaram Productions provide?",
      a: "We deliver AI & Machine Learning, Website & Mobile App Development, Custom Software, UI/UX Design, Digital Marketing, and Cloud & DevOps.",
    },
    {
      q: "Do you build custom solutions or use templates?",
      a: "Every solution is custom-designed and engineered for your workflows, brand identity, and long-term scalability.",
    },
    {
      q: "Can you help from idea to product launch?",
      a: "Yes. We handle discovery, design, development, QA testing, cloud deployment, and post-launch optimization.",
    },
    {
      q: "What is the typical project timeline?",
      a: "Focused websites launch in 2–4 weeks, while full-stack apps and custom platforms take 1–3 months depending on scope.",
    },
  ];

  return (
    <div className="bg-brand-surface text-slate-900">
      <Helmet>
        <title>Services | Nitya Sundaram Productions</title>
        <meta
          name="description"
          content="Explore end-to-end services at Nitya Sundaram Productions: AI & ML, Website Development, Mobile App Development, Custom Software, Digital Marketing, and Cloud & DevOps."
        />
        <meta
          name="keywords"
          content="Nitya Sundaram Productions services, AI ML development, website development Bhubaneswar, mobile app development, custom software, digital marketing, cloud DevOps"
        />
        <meta name="author" content="Nitya Sundaram Productions" />
        <meta name="robots" content="index, follow" />
      </Helmet>

      {/* Services Hero */}
      <section className="relative bg-brand-dark text-white pt-28 pb-16 sm:pt-32 sm:pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <GridScan
            linesColor="#4d4757"
            scanColor="#7dd3fc"
            cells={8}
            depth={3}
            scanDuration={2.4}
            scanDelay={1.6}
            clickEffect="ping"
          />
        </div>
        <div className="pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(ellipse_at_center,rgba(6,6,11,0.55)_0%,rgba(6,6,11,0.25)_55%,rgba(6,6,11,0.65)_100%)]" />
        <div className="pointer-events-none relative z-10 max-w-4xl mx-auto text-center">
          <span className="inline-flex items-center rounded-full bg-brand-gold/20 border border-brand-gold/40 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-brand-gold mb-4">
            Our Capabilities
          </span>
          <h1 className="w-full flex justify-center">
            <StrokeText
              text="Services Built for Real Growth"
              strokeColor="#e5a93c"
              fillColor="#ffffff"
              strokeStyle="solid"
              strokeWidth={1.5}
              drawDuration={1.4}
              fillDelay={0.15}
              stagger={0.04}
              ease="power2.out"
              trigger="mount"
              fillMode="wipe"
              wipeFrom="left"
              fontSize={64}
              fontWeight={800}
              letterSpacing={-1.5}
              hoverRedraw={true}
              className="pointer-events-auto"
            />
          </h1>
          <p className="mt-4 text-sm sm:text-lg text-slate-300 max-w-2xl mx-auto">
            Select any service below to view deliverables, sample projects, process, and tech stack.
          </p>
        </div>
      </section>

      {/* 6 Large Image Cards */}
      <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 bg-brand-surface">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {serviceCards.map((service) => {
            const Icon = service.icon;
            return (
              <Link
                key={service.title}
                to={service.link}
                className="group flex flex-col justify-between rounded-3xl bg-white/80 backdrop-blur-xl border border-white/90 ring-1 ring-brand-earth/15 overflow-hidden shadow-[0_8px_30px_rgba(15,76,92,0.06)] hover:ring-brand-gold/60 hover:-translate-y-1 transition-all duration-300"
              >
                <div>
                  <div className="relative h-52 w-full overflow-hidden bg-slate-900">
                    <img
                      src={service.image}
                      alt={service.title}
                      loading="lazy"
                      className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
                    <span className="absolute top-3.5 left-3.5 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/90 text-brand-teal shadow-sm">
                      <Icon className="w-5 h-5" />
                    </span>
                    <span className="absolute bottom-3.5 left-3.5 rounded-full bg-brand-gold px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-slate-950">
                      {service.tag}
                    </span>
                  </div>

                  <div className="p-6">
                    <h2 className="text-xl font-bold text-brand-teal group-hover:text-brand-teal-light transition-colors">
                      {service.title}
                    </h2>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed line-clamp-2">
                      {service.description}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-5 pt-3 border-t border-brand-earth/10 flex items-center justify-between text-xs font-bold text-brand-teal group-hover:text-brand-earth transition-colors">
                  <span>View Service Details</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <Faqs faqs={faqs} />
    </div>
  );
};

export default Services;
