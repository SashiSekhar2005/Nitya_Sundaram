import React, { useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Coffee,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/WhatsAppButton";

const GOOGLE_MAPS_URL =
  "https://www.google.com/maps/@21.2933127,86.6873629,38a,75y,330.04h,91.17t/data=!3m7!1e1!3m5!1smSUdYdOe2X91mnV_2Qea5Q!2e0!6shttps:%2F%2Fstreetviewpixels-pa.clients6.google.com%2Fv1%2Fthumbnail%3Fcb_client%3Dmaps_sv.tactile%26w%3D900%26h%3D600%26pitch%3D-1.1702891748346076%26panoid%3DmSUdYdOe2X91mnV_2Qea5Q%26yaw%3D330.0374240120974!7i13312!8i6656?entry=ttu&g_ep=EgoyMDI2MTEzMC4wIKXMDSoASAFQAw%3D%3D";

const NEEDS = [
  "Website Development",
  "Mobile App Development",
  "Custom Software / Portal",
  "AI & Machine Learning",
  "Digital Marketing & SEO",
  "Cloud & DevOps",
];

const BUDGETS = [
  "Under ₹25,000",
  "₹25,000 – ₹65,000",
  "₹65,000 – ₹1,50,000",
  "₹1,50,000+",
];

const TEAM_AVATARS = [
  { src: "/TechIMG/Sashi.png", alt: "Subham Sundaram" },
  { src: "/TechIMG/client-priya.jpg", alt: "Ananya Nayak" },
  { src: "/TechIMG/client-rohan.jpg", alt: "Rakesh Mohapatra" },
];

function Con() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    need: NEEDS[0],
    budget: BUDGETS[1],
    details: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const whatsappText = encodeURIComponent(
    `Hi Nitya Sundaram team,\nName: ${formData.name}\nPhone: ${formData.phone}\nLooking for: ${formData.need}\nBudget: ${formData.budget}${
      formData.details ? `\nNote: ${formData.details}` : ""
    }`
  );

  const mailSubject = encodeURIComponent(`Project Inquiry: ${formData.need} — ${formData.name}`);
  const mailBody = encodeURIComponent(
    `Hi Nitya Sundaram team,\n\nName: ${formData.name}\nPhone: ${formData.phone}\nLooking for: ${formData.need}\nBudget: ${formData.budget}\n${
      formData.details ? `\nDetails:\n${formData.details}` : ""
    }`
  );

  return (
    <section className="relative bg-brand-surface text-slate-900 pt-24 pb-16 sm:pt-28 sm:pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Humanized Intro Header */}
        <div className="max-w-3xl mb-10 sm:mb-12">
          <div className="flex flex-wrap items-center gap-3 mb-5">
            <div className="flex -space-x-2.5">
              {TEAM_AVATARS.map((person) => (
                <img
                  key={person.alt}
                  src={person.src}
                  alt={person.alt}
                  className="h-9 w-9 rounded-full object-cover object-top ring-2 ring-white shadow-xs"
                />
              ))}
            </div>
            <div className="text-xs sm:text-sm text-slate-700">
              <span className="font-bold text-brand-teal">Talk directly with our studio team</span>
              <span className="mx-2 text-slate-300">·</span>
              <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-700">
                <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                We reply within 24 hours
              </span>
            </div>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-brand-teal leading-tight">
            Say Hello — Let&apos;s Talk About{" "}
            <span className="text-brand-earth underline decoration-brand-gold/80 decoration-4 underline-offset-8">
              Your Project
            </span>
          </h1>
          <p className="mt-3.5 text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
            No bots, no generic sales scripts. Share what you&apos;re planning and someone from our Soro or Bhubaneswar team will get back to you personally.
          </p>
        </div>

        {/* Mobile Tap-to-Call & WhatsApp */}
        <div className="grid grid-cols-2 gap-3 mb-8 lg:hidden">
          <a
            href="tel:+918637200635"
            className="flex items-center justify-center gap-2 rounded-2xl bg-brand-gold hover:bg-brand-gold-hover py-3.5 px-4 text-sm font-bold text-slate-950 shadow-sm"
          >
            <Phone className="w-4 h-4" />
            <span>Tap to Call</span>
          </a>
          <a
            href="https://wa.me/918637200635"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 rounded-2xl bg-emerald-600 hover:bg-emerald-700 py-3.5 px-4 text-sm font-bold text-white shadow-sm"
          >
            <WhatsAppIcon className="w-4 h-4" />
            <span>WhatsApp</span>
          </a>
        </div>

        {/* Left: Conversational Form | Right: Map + Real Studio Photo + Direct Contact */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Form */}
          <div className="lg:col-span-5 rounded-3xl bg-white border border-brand-earth/15 p-6 sm:p-8 shadow-sm">
            <h2 className="text-xl sm:text-2xl font-bold text-brand-teal">
              Tell Us What You&apos;re Building
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-1 mb-6">
              Share a few quick details—we&apos;ll reply with honest timelines and clear pricing.
            </p>

            {submitted ? (
              <div className="rounded-2xl bg-emerald-50/80 border border-emerald-200 p-6 text-center space-y-3">
                <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
                <h3 className="text-lg font-bold text-slate-900">
                  Thanks{formData.name ? `, ${formData.name.split(" ")[0]}` : ""}! Your note is ready.
                </h3>
                <p className="text-xs sm:text-sm text-slate-600">
                  Send it straight to our team on WhatsApp or Email for the fastest reply.
                </p>
                <div className="flex flex-col gap-2.5 pt-2">
                  <a
                    href={`https://wa.me/918637200635?text=${whatsappText}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-emerald-600 hover:bg-emerald-700 py-2.5 px-5 text-xs sm:text-sm font-bold text-white transition-colors"
                  >
                    <WhatsAppIcon className="w-4 h-4" />
                    <span>Send via WhatsApp</span>
                  </a>
                  <a
                    href={`mailto:info@nityasundaramproduction.com?subject=${mailSubject}&body=${mailBody}`}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-white border border-slate-200 hover:border-brand-teal py-2.5 px-5 text-xs sm:text-sm font-bold text-brand-teal transition-colors"
                  >
                    <Mail className="w-4 h-4" />
                    <span>Send via Email</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="text-xs font-semibold text-slate-500 hover:text-slate-800 pt-1 cursor-pointer"
                  >
                    Edit my details
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Priya Mohanty"
                    className="w-full rounded-xl border border-slate-200 bg-brand-surface/50 px-4 py-2.5 text-sm outline-none focus:bg-white focus:border-brand-teal transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Phone or WhatsApp Number
                  </label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+91 98765 43210"
                    className="w-full rounded-xl border border-slate-200 bg-brand-surface/50 px-4 py-2.5 text-sm outline-none focus:bg-white focus:border-brand-teal transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    How can we help?
                  </label>
                  <select
                    value={formData.need}
                    onChange={(e) => setFormData({ ...formData, need: e.target.value })}
                    className="w-full rounded-xl border border-slate-200 bg-brand-surface/50 px-4 py-2.5 text-sm outline-none focus:bg-white focus:border-brand-teal transition-colors"
                  >
                    {NEEDS.map((n) => (
                      <option key={n} value={n}>
                        {n}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Approximate Budget
                  </label>
                  <select
                    value={formData.budget}
                    onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                    className="w-full rounded-xl border border-slate-200 bg-brand-surface/50 px-4 py-2.5 text-sm outline-none focus:bg-white focus:border-brand-teal transition-colors"
                  >
                    {BUDGETS.map((b) => (
                      <option key={b} value={b}>
                        {b}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Anything else we should know? <span className="font-normal text-slate-400">(Optional)</span>
                  </label>
                  <textarea
                    rows={3}
                    value={formData.details}
                    onChange={(e) => setFormData({ ...formData, details: e.target.value })}
                    placeholder="Tell us a little about your timeline, goals, or share an existing link..."
                    className="w-full rounded-xl border border-slate-200 bg-brand-surface/50 px-4 py-2.5 text-sm outline-none focus:bg-white focus:border-brand-teal transition-colors"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-brand-gold hover:bg-brand-gold-hover py-3.5 px-6 text-sm font-bold text-slate-950 shadow-sm transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Message</span>
                </button>
              </form>
            )}
          </div>

          {/* Right Column: Live Google Map + Studio Photo + Direct Contact */}
          <div className="lg:col-span-7 space-y-5">
            {/* Live Google Map */}
            <div className="relative h-[280px] sm:h-[330px] rounded-3xl overflow-hidden border border-brand-earth/15 shadow-sm bg-slate-900">
              <iframe
                title="Nitya Sundaram Productions Office Location"
                src="https://maps.google.com/maps?q=21.2933127,86.6873629&z=17&output=embed"
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
              <a
                href={GOOGLE_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute bottom-4 left-4 right-4 sm:right-auto bg-slate-950/85 backdrop-blur-md px-4 py-2.5 rounded-xl border border-white/15 text-xs font-semibold text-white hover:bg-slate-950 transition-colors flex items-center justify-between sm:justify-start gap-2 shadow-lg"
              >
                <span className="flex items-center gap-2 truncate">
                  <MapPin className="w-4 h-4 text-brand-gold shrink-0" />
                  <span className="truncate">Above Axis Bank, Soro, Balasore</span>
                </span>
                <ExternalLink className="w-3.5 h-3.5 text-brand-gold shrink-0" />
              </a>
            </div>

            {/* Studio Photo + Direct Human Contact */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {/* Studio Entrance / Team Card */}
              <div className="group relative min-h-[200px] rounded-3xl overflow-hidden border border-brand-earth/15 shadow-sm">
                <img
                  src="/TechIMG/culture-standup.jpg"
                  alt="Nitya Sundaram Productions studio team"
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/35 to-transparent" />
                <div className="relative z-10 h-full p-5 flex flex-col justify-end text-white">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-brand-gold">
                    <Coffee className="w-3.5 h-3.5" />
                    Drop by for a Chai
                  </span>
                  <p className="text-sm font-bold mt-1">
                    Soro, Balasore &amp; Khandagiri, Bhubaneswar
                  </p>
                  <p className="inline-flex items-center gap-1.5 text-xs text-slate-300 mt-1">
                    <Clock className="w-3.5 h-3.5 text-brand-gold" />
                    Mon–Fri · 9:00 AM – 9:00 PM IST
                  </p>
                </div>
              </div>

              {/* Direct Call, WhatsApp & Email Card */}
              <div className="rounded-3xl bg-white border border-brand-earth/15 p-5 sm:p-6 shadow-sm flex flex-col justify-between space-y-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-brand-earth">
                    Prefer a Quick Call?
                  </p>
                  <p className="text-xs text-slate-500 mt-1">
                    Speak straight with our team—no automated menus.
                  </p>
                  <div className="mt-3.5 space-y-2.5 text-sm">
                    <a
                      href="tel:+918637200635"
                      className="flex items-center gap-2.5 font-semibold text-brand-teal hover:text-brand-earth transition-colors"
                    >
                      <Phone className="w-4 h-4 text-brand-gold shrink-0" />
                      <span>+91 8637200635</span>
                    </a>
                    <a
                      href="mailto:info@nityasundaramproduction.com"
                      className="flex items-center gap-2.5 font-medium text-slate-600 hover:text-brand-teal transition-colors min-w-0"
                    >
                      <Mail className="w-4 h-4 text-brand-earth shrink-0" />
                      <span className="truncate">info@nityasundaramproduction.com</span>
                    </a>
                  </div>
                </div>

                <a
                  href="https://wa.me/918637200635"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-emerald-600 hover:bg-emerald-700 py-2.5 px-4 text-xs font-bold text-white transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>Chat on WhatsApp</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Trust() {
  return null;
}

function Concard() {
  return null;
}

function Globalpre() {
  return null;
}

export { Con, Trust, Concard, Globalpre };
