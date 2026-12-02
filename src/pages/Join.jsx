import React, { useState } from "react";
import { Helmet } from "react-helmet-async";
import {
  ArrowDown,
  Briefcase,
  CheckCircle2,
  Clock,
  Lightbulb,
  Send,
  TrendingUp,
  Users,
  Zap,
} from "lucide-react";
import Faqs from "@/Textanimation.jsx/Faqs";

const OPEN_ROLES = [
  {
    title: "Full Stack Developer",
    category: "Technical",
    type: "Full-Time / Intern",
    summary:
      "Build fast React frontends, Node.js APIs, and scalable cloud databases.",
  },
  {
    title: "UI/UX & Graphic Designer",
    category: "Design",
    type: "Full-Time / Intern",
    summary:
      "Design clean web/app interfaces, brand identities, and visual systems.",
  },
  {
    title: "Social Media Manager",
    category: "Marketing",
    type: "Full-Time / Part-Time",
    summary:
      "Plan content calendars, grow brand communities, and track campaign reach.",
  },
  {
    title: "Content Writer",
    category: "Marketing",
    type: "Part-Time / Freelance",
    summary:
      "Craft clear website copy, product stories, blogs, and campaign scripts.",
  },
  {
    title: "Business Manager",
    category: "Management",
    type: "Full-Time",
    summary:
      "Coordinate client delivery, sprint timelines, and studio growth operations.",
  },
];

const BENEFITS = [
  { title: "Hands-On Learning", desc: "Real tools & modern stack", icon: Lightbulb },
  { title: "Flexible Hours", desc: "Outcome-focused schedule", icon: Clock },
  { title: "1-on-1 Mentoring", desc: "Direct guidance from leads", icon: Users },
  { title: "Live Projects", desc: "Ship real client products", icon: Briefcase },
  { title: "AI-First Workflows", desc: "Build faster with AI tools", icon: Zap },
  { title: "Career Growth", desc: "Clear path to ownership", icon: TrendingUp },
];

const CATEGORIES = ["All", "Technical", "Design", "Marketing", "Management"];

export default function Join() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedRole, setSelectedRole] = useState(OPEN_ROLES[0].title);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    portfolio: "",
    note: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const filteredRoles =
    activeCategory === "All"
      ? OPEN_ROLES
      : OPEN_ROLES.filter((r) => r.category === activeCategory);

  const handleApplyClick = (roleTitle) => {
    setSelectedRole(roleTitle);
    setSubmitted(false);
    document.getElementById("apply-form")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const faqs = [
    {
      q: "Why join Nitya Sundaram Productions?",
      a: "You work on real client products from day one with direct mentorship, AI-powered workflows, and room to grow fast.",
    },
    {
      q: "What kind of people are you looking for?",
      a: "Curious builders, designers, and communicators who care about clean craft, ownership, and continuous learning.",
    },
    {
      q: "Do you offer internships?",
      a: "Yes. Our internships pair you with live engineering and design projects rather than busywork.",
    },
    {
      q: "Do you offer part-time or freelance roles?",
      a: "Yes. We collaborate with skilled part-time and freelance designers, developers, and marketers.",
    },
    {
      q: "How does the hiring process work?",
      a: "Submit the short form below. We review portfolios within 48 hours and schedule a brief intro call.",
    },
  ];

  return (
    <div className="bg-brand-surface text-slate-900">
      <Helmet>
        <title>Careers &amp; Join Us | Nitya Sundaram Productions</title>
        <meta
          name="description"
          content="Join Nitya Sundaram Productions. Explore open roles across engineering, UI/UX design, AI, and digital growth in a purpose-driven creative technology studio."
        />
        <meta
          name="keywords"
          content="Nitya Sundaram Productions careers, tech jobs Odisha, React developer jobs Bhubaneswar, Balasore, UI UX jobs"
        />
        <meta name="author" content="Nitya Sundaram Productions" />
        <meta name="robots" content="index, follow" />
      </Helmet>

      {/* 1. Team / Workspace Photo Header */}
      <section className="relative min-h-[60vh] md:min-h-[70vh] bg-brand-dark text-white flex items-center justify-center overflow-hidden pt-24 pb-12 px-4 sm:px-6 lg:px-8">
        <img
          src="/TechIMG/culture-celebration.jpg"
          alt="Nitya Sundaram Productions team workspace"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/70 to-brand-dark/50" />

        <div className="relative z-10 max-w-3xl mx-auto text-center rounded-3xl bg-slate-950/55 backdrop-blur-md border border-white/15 px-6 py-8 sm:px-10 sm:py-12 shadow-2xl">
          <span className="inline-flex items-center rounded-full bg-brand-gold/20 border border-brand-gold/40 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-brand-gold mb-4">
            Careers at NSP
          </span>
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight">
            Build the Future{" "}
            <span className="text-brand-gold">With Us</span>
          </h1>
          <p className="mt-4 text-sm sm:text-base md:text-lg text-slate-200 max-w-xl mx-auto">
            Join a purpose-driven creative and technology studio crafting real products in Odisha.
          </p>
          <a
            href="#open-roles"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-brand-gold hover:bg-brand-gold-hover px-6 py-3 text-xs sm:text-sm font-bold text-slate-950 transition-colors"
          >
            <span>View Open Roles</span>
            <ArrowDown className="w-4 h-4" />
          </a>
        </div>
      </section>

      {/* 2. Open Role Cards */}
      <section id="open-roles" className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-brand-surface border-b border-brand-earth/15">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <span className="inline-flex items-center rounded-full bg-brand-gold/20 border border-brand-gold/40 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-brand-earth mb-3">
                Current Openings
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-teal">
                Open Roles
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                    activeCategory === cat
                      ? "bg-brand-teal text-white"
                      : "bg-white/80 text-slate-600 border border-brand-earth/15 hover:border-brand-teal"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredRoles.map((role) => (
              <div
                key={role.title}
                className="flex flex-col justify-between rounded-2xl bg-white/80 backdrop-blur-xl border border-white/90 ring-1 ring-brand-earth/15 p-6 shadow-[0_8px_28px_rgba(15,76,92,0.05)] hover:ring-brand-gold/60 transition-all"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-brand-earth bg-brand-earth-soft px-3 py-1 rounded-full">
                      {role.category}
                    </span>
                    <span className="text-[11px] font-semibold text-brand-teal">
                      {role.type}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-brand-teal">{role.title}</h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed line-clamp-2">
                    {role.summary}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => handleApplyClick(role.title)}
                  className="mt-5 inline-flex items-center justify-center rounded-full bg-brand-gold hover:bg-brand-gold-hover px-4 py-2 text-xs font-bold text-slate-950 transition-colors cursor-pointer w-fit"
                >
                  Apply Now
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. 6 Benefit Icons */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-white border-b border-brand-earth/15">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
            <span className="inline-flex items-center rounded-full bg-brand-gold/20 border border-brand-gold/40 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-brand-earth mb-3">
              Why NSP
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-teal">
              Benefits &amp; Culture
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {BENEFITS.map((b) => {
              const Icon = b.icon;
              return (
                <div
                  key={b.title}
                  className="rounded-2xl bg-brand-surface border border-brand-earth/15 p-5 text-center hover:ring-2 hover:ring-brand-gold/50 transition-all"
                >
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-gold/20 text-brand-earth border border-brand-gold/30 mb-3">
                    <Icon className="w-5 h-5" />
                  </span>
                  <h3 className="text-sm font-bold text-brand-teal">{b.title}</h3>
                  <p className="mt-1 text-xs text-slate-600">{b.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Short Application Form */}
      <section id="apply-form" className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-brand-surface">
        <div className="max-w-2xl mx-auto rounded-3xl bg-white/85 backdrop-blur-xl border border-white ring-1 ring-brand-earth/15 p-6 sm:p-10 shadow-xl">
          <div className="text-center mb-8">
            <span className="inline-flex items-center rounded-full bg-brand-gold/20 border border-brand-gold/40 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-brand-earth mb-3">
              Quick Apply
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-brand-teal">
              Apply in 60 Seconds
            </h2>
          </div>

          {submitted ? (
            <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-6 text-center space-y-3">
              <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
              <h3 className="text-lg font-bold text-slate-900">
                Application Ready for {selectedRole}
              </h3>
              <p className="text-sm text-slate-600">
                Click below to send your application directly to our team via email or WhatsApp.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-3 pt-2">
                <a
                  href={`mailto:info@nityasundaramproduction.com?subject=${encodeURIComponent(
                    `Application: ${selectedRole} - ${formData.name}`
                  )}&body=${encodeURIComponent(
                    `Name: ${formData.name}\nEmail: ${formData.email}\nPhone: ${formData.phone}\nRole: ${selectedRole}\nPortfolio/LinkedIn: ${formData.portfolio}\nNote: ${formData.note}`
                  )}`}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-gold hover:bg-brand-gold-hover px-5 py-2.5 text-xs font-bold text-slate-950"
                >
                  Send via Email
                </a>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="rounded-full border border-slate-300 px-5 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer"
                >
                  Edit Details
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Your name"
                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm outline-none focus:border-brand-teal"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                    Phone / WhatsApp
                  </label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+91 98765 43210"
                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm outline-none focus:border-brand-teal"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                    Email
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm outline-none focus:border-brand-teal"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                    Role
                  </label>
                  <select
                    value={selectedRole}
                    onChange={(e) => setSelectedRole(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm outline-none focus:border-brand-teal"
                  >
                    {OPEN_ROLES.map((r) => (
                      <option key={r.title} value={r.title}>
                        {r.title}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                  Portfolio / GitHub / LinkedIn URL
                </label>
                <input
                  type="url"
                  value={formData.portfolio}
                  onChange={(e) => setFormData({ ...formData, portfolio: e.target.value })}
                  placeholder="https://..."
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm outline-none focus:border-brand-teal"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                  Why do you want to join?
                </label>
                <textarea
                  rows={2}
                  value={formData.note}
                  onChange={(e) => setFormData({ ...formData, note: e.target.value })}
                  placeholder="Share 1–2 lines about your craft..."
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm outline-none focus:border-brand-teal"
                />
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-brand-gold hover:bg-brand-gold-hover py-3 px-6 text-sm font-bold text-slate-950 shadow-sm transition-colors cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>Submit Application</span>
              </button>
            </form>
          )}
        </div>
      </section>

      <Faqs faqs={faqs} />
    </div>
  );
}
