import React from "react";
import { Activity, Cloud, RefreshCw, Shield } from "lucide-react";
import ServiceDetailTemplate from "./ServiceDetailTemplate";

export default function CloudDevelopment() {
  return (
    <ServiceDetailTemplate
      seo={{
        title: "Cloud & DevOps | Nitya Sundaram Productions",
        description:
          "Reliable AWS/GCP cloud setup, CI/CD pipelines, security hardening, and performance optimization by Nitya Sundaram Productions.",
        keywords: "Cloud DevOps Bhubaneswar, AWS setup, GCP hosting, CI/CD pipelines, server management",
      }}
      badge="Cloud & DevOps"
      title="Reliable Cloud Built for Zero Downtime"
      subtitle="Automated deployments, auto-scaling infrastructure, and 24/7 monitoring for peace of mind."
      heroImage="/TechIMG/culture-celebration.jpg"
      whatYouGet={[
        {
          icon: Cloud,
          title: "AWS & GCP Setup",
          description: "Cost-optimized cloud architecture tailored to your traffic and compliance needs.",
        },
        {
          icon: RefreshCw,
          title: "Automated CI/CD",
          description: "Push updates safely with automated tests, zero-downtime deploys, and rollbacks.",
        },
        {
          icon: Shield,
          title: "Security & Backups",
          description: "SSL hardening, firewall rules, and automated daily off-site backups.",
        },
        {
          icon: Activity,
          title: "Speed & Uptime",
          description: "CDN caching, load balancing, and real-time uptime alerts.",
        },
      ]}
      compareProject={{
        title: "Manual Deploys to Automated Cloud",
        summary: "Eliminated deployment downtime with containerized CI/CD and CDN caching.",
        beforeImage: "/TechIMG/Businesses Trust SDH.jpg",
        afterImage: "/TechIMG/Dashbord_result1.webp",
      }}
      mockupProject={{
        tag: "Infrastructure",
        metric: "99.9% Uptime",
        title: "Auto-Scaling Cloud & Monitoring",
        summary: "Containerized workloads with automated health checks and instant rollbacks.",
        image: "/TechIMG/Dashbord_result1.webp",
      }}
      techStack={["AWS", "Google Cloud", "Docker", "Nginx", "GitHub Actions", "Cloudflare"]}
      testimonial={{
        quote:
          "Clean execution, transparent timelines, and zero guesswork. Our live tracking dashboard saved hours of manual coordination every day.",
        name: "Rohan Dash",
        role: "Co-Founder, Odisha Logistics Hub",
        image: "/TechIMG/client-rohan.jpg",
      }}
      ctaTitle="Ready for stress-free cloud hosting?"
      faqs={[
        {
          q: "Which cloud providers do you support?",
          a: "We architect and manage workloads on AWS, Google Cloud Platform (GCP), DigitalOcean, and Vercel/Netlify.",
        },
        {
          q: "Can you migrate our existing app without downtime?",
          a: "Yes. We stage, test, and cut over DNS cleanly so your users experience zero interruption.",
        },
        {
          q: "Do you provide ongoing server monitoring?",
          a: "Yes. We include automated uptime alerts, security patching, and scheduled database backups.",
        },
      ]}
    />
  );
}
