import React from "react";
import { Bell, ShieldCheck, Smartphone, Zap } from "lucide-react";
import ServiceDetailTemplate from "./ServiceDetailTemplate";

export default function AppDevelopment() {
  return (
    <ServiceDetailTemplate
      seo={{
        title: "Mobile App Development | Nitya Sundaram Productions",
        description:
          "iOS and Android mobile apps built for speed, intuitive UX, and reliable scale by Nitya Sundaram Productions.",
        keywords: "Mobile app development, React Native agency, iOS Android apps Odisha, Bhubaneswar",
      }}
      badge="Mobile App Development"
      title="Mobile Apps Users Love Daily"
      subtitle="Intuitive iOS and Android applications engineered for smooth offline-ready performance."
      heroImage="/TechIMG/culture-workshop.jpg"
      whatYouGet={[
        {
          icon: Smartphone,
          title: "iOS & Android",
          description: "Single high-performance codebase delivering native feel on both platforms.",
        },
        {
          icon: Zap,
          title: "Fast & Smooth UX",
          description: "Responsive gestures, clean navigation, and instant screen transitions.",
        },
        {
          icon: Bell,
          title: "Real-Time Sync",
          description: "Push notifications, live tracking, and reliable offline data caching.",
        },
        {
          icon: ShieldCheck,
          title: "Store-Ready Security",
          description: "Encrypted APIs, biometric auth, and full Play Store / App Store launch support.",
        },
      ]}
      compareProject={{
        title: "Paper Scheduling to Mobile App",
        summary: "Transformed manual clinic queues into a clean mobile booking experience.",
        beforeImage: "/TechIMG/Businesses Trust SDH_result1.webp",
        afterImage: "/TechIMG/Dashbord_result1.webp",
      }}
      mockupProject={{
        tag: "Healthcare App",
        metric: "60% Faster Check-In",
        title: "Patient Booking & Telehealth App",
        summary: "Instant slot booking, digital prescriptions, and automated SMS reminders.",
        image: "/TechIMG/Businesses Trust SDH_result1.webp",
      }}
      techStack={["React Native", "Expo", "TypeScript", "Node.js", "Firebase", "REST APIs"]}
      testimonial={{
        quote:
          "Nitya Sundaram Productions turned our clinic workflow into a fast, intuitive app. Our patients book appointments in seconds now.",
        name: "Arjun Patnaik",
        role: "Founder, Kalinga MedTech",
        image: "/TechIMG/client-arjun.jpg",
      }}
      ctaTitle="Ready to launch your mobile app?"
      faqs={[
        {
          q: "Do you build for both Android and iOS?",
          a: "Yes. We build cross-platform React Native apps that run smoothly on both Android and iOS from one unified codebase.",
        },
        {
          q: "Do you help publish to Play Store and App Store?",
          a: "Yes. We handle store assets, compliance checks, beta testing, and final submission.",
        },
        {
          q: "Can the app connect to our website or ERP?",
          a: "Yes. We sync your mobile app with your existing backend, database, and payment gateways.",
        },
      ]}
    />
  );
}
