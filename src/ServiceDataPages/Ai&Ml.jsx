import React from "react";
import { Bot, BrainCircuit, LineChart, Workflow } from "lucide-react";
import ServiceDetailTemplate from "./ServiceDetailTemplate";

export default function AIStudioWebsite() {
  return (
    <ServiceDetailTemplate
      seo={{
        title: "AI & Machine Learning | Nitya Sundaram Productions",
        description:
          "Custom AI chatbots, predictive analytics, and intelligent workflow automation engineered by Nitya Sundaram Productions.",
        keywords: "AI development, Machine Learning, AI chatbots, predictive analytics, Bhubaneswar, Odisha",
      }}
      badge="AI & Machine Learning"
      title="Intelligent Systems Built for Real Business"
      subtitle="Automate repetitive workflows, deploy 24/7 AI assistants, and turn raw data into clear decisions."
      heroImage="/TechIMG/Dashbord_result1.webp"
      whatYouGet={[
        {
          icon: Bot,
          title: "Custom AI Chatbots",
          description: "24/7 multilingual assistants trained on your docs, CRM, and support workflows.",
        },
        {
          icon: BrainCircuit,
          title: "Predictive Modeling",
          description: "Forecast demand, churn, and inventory needs with actionable ML pipelines.",
        },
        {
          icon: LineChart,
          title: "AI-Powered Analytics",
          description: "Live executive dashboards highlighting anomalies and growth opportunities.",
        },
        {
          icon: Workflow,
          title: "Workflow Automation",
          description: "Connect APIs, emails, and databases so manual tasks run automatically.",
        },
      ]}
      compareProject={{
        title: "Support Desk Automation",
        summary: "Replaced manual ticket triage with an instant AI assistant and routing dashboard.",
        beforeImage: "/TechIMG/Businesses Trust SDH_result1.webp",
        afterImage: "/TechIMG/Dashbord_result1.webp",
      }}
      mockupProject={{
        tag: "AI & Analytics",
        metric: "< 5s Response",
        title: "Multilingual Lead & Support Bot",
        summary: "Qualified inbound leads around the clock and synced summaries directly to CRM.",
        image: "/TechIMG/Dashbord_result1.webp",
      }}
      techStack={["Python", "FastAPI", "OpenAI / Gemini", "LangChain", "PostgreSQL", "React"]}
      testimonial={{
        quote:
          "Our AI assistant handles routine customer queries in seconds and passes qualified leads straight to our sales team.",
        name: "Arjun Patnaik",
        role: "Founder, Kalinga MedTech",
        image: "/TechIMG/client-arjun.jpg",
      }}
      ctaTitle="Ready to automate with AI?"
      faqs={[
        {
          q: "What AI solutions do you build?",
          a: "We build custom AI chatbots, document search assistants, predictive analytics dashboards, and automated CRM workflows.",
        },
        {
          q: "Can AI integrate with our existing software?",
          a: "Yes. We connect securely via REST/GraphQL APIs to your existing CRM, ERP, WhatsApp, or web portal.",
        },
        {
          q: "How is our business data kept private?",
          a: "Your data stays isolated in your environment with strict access controls and zero public model training.",
        },
      ]}
    />
  );
}
