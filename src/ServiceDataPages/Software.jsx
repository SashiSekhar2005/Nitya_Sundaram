import React from "react";
import { Code2, Database, Layers, Lock } from "lucide-react";
import ServiceDetailTemplate from "./ServiceDetailTemplate";

export default function SoftwareDevelpoment() {
  return (
    <ServiceDetailTemplate
      seo={{
        title: "Custom Software Development | Nitya Sundaram Productions",
        description:
          "Scalable enterprise software, internal portals, and custom APIs engineered by Nitya Sundaram Productions.",
        keywords: "Custom software development, enterprise portals, API development, Bhubaneswar, Odisha",
      }}
      badge="Software Development"
      title="Custom Software Built for Your Operations"
      subtitle="Replace manual spreadsheets with secure, role-based internal tools and scalable APIs."
      heroImage="/TechIMG/culture-coding.jpg"
      whatYouGet={[
        {
          icon: Code2,
          title: "Tailored Architecture",
          description: "Software designed around your exact business rules and approval flows.",
        },
        {
          icon: Database,
          title: "Unified Dashboards",
          description: "Consolidate sales, inventory, and reporting into one live command center.",
        },
        {
          icon: Layers,
          title: "API & ERP Integration",
          description: "Connect seamlessly with accounting, CRM, payment, and logistics tools.",
        },
        {
          icon: Lock,
          title: "Role-Based Security",
          description: "Granular permissions, audit trails, and encrypted data backups.",
        },
      ]}
      compareProject={{
        title: "Spreadsheets to Live Ops Portal",
        summary: "Replaced 4 manual spreadsheets with a unified real-time operations dashboard.",
        beforeImage: "/TechIMG/Businesses Trust SDH.jpg",
        afterImage: "/TechIMG/Dashbord_result1.webp",
      }}
      mockupProject={{
        tag: "SaaS & Logistics",
        metric: "70% Less Manual Work",
        title: "Enterprise Analytics & Fleet Portal",
        summary: "Automated daily dispatch tracking, KPI alerts, and regional reporting.",
        image: "/TechIMG/Dashbord_result1.webp",
      }}
      techStack={["React", "TypeScript", "Node.js", "PostgreSQL", "Docker", "REST / GraphQL"]}
      testimonial={{
        quote:
          "Clean execution, transparent timelines, and zero guesswork. Our live tracking dashboard saved hours of manual coordination every day.",
        name: "Rohan Dash",
        role: "Co-Founder, Odisha Logistics Hub",
        image: "/TechIMG/client-rohan.jpg",
      }}
      ctaTitle="Ready to streamline your operations?"
      faqs={[
        {
          q: "Why custom software instead of off-the-shelf tools?",
          a: "Custom software fits your exact workflow without forcing your team into rigid workarounds or per-seat subscription bloat.",
        },
        {
          q: "Can you integrate with our existing ERP or CRM?",
          a: "Yes. We build clean API connectors to sync data reliably with your existing tools.",
        },
        {
          q: "Do we own the source code?",
          a: "Yes. Upon completion, you receive full ownership of the codebase and deployment documentation.",
        },
      ]}
    />
  );
}
