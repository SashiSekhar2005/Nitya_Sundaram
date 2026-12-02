import React, { useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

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
    `Hi Nitya Sundaram Productions,\nName: ${formData.name}\nPhone: ${formData.phone}\nNeed: ${formData.need}\nBudget: ${formData.budget}${
      formData.details ? `\nNote: ${formData.details}` : ""
    }`
  );

  return (
    <section className="relative bg-brand-surface text-slate-900 pt-24 pb-16 sm:pt-28 sm:pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Subtle ambient orbs */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-24 left-1/4 h-80 w-80 rounded-full bg-brand-gold/15 blur-3xl" />
        <div className="absolute bottom-0 right-1/4 h-80 w-80 rounded-full bg-brand-teal/10 blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Top Heading + Badges */}
        <div className="max-w-3xl mb-10 sm:mb-12">
          <div className="flex flex-wrap items-center gap-2.5 mb-4">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-gold/20 border border-brand-gold/40 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-brand-earth">
              <Sparkles className="w-3.5 h-3.5" />
              Get in Touch
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 px-3.5 py-1 text-xs font-bold text-emerald-800">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              We reply within 24 hours
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-teal/10 border border-brand-teal/20 px-3.5 py-1 text-xs font-semibold text-brand-teal">
              <Clock className="w-3.5 h-3.5" />
              Mon–Fri: 9 AM – 9 PM
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-brand-teal leading-tight">
            Let&apos;s Build Something{" "}
            <span className="bg-gradient-to-r from-brand-teal to-brand-earth bg-clip-text text-transparent underline decoration-brand-gold/70 decoration-4 underline-offset-8">
              Impactful
            </span>
          </h1>
          <p className="mt-3 text-sm sm:text-base text-slate-600">
            Share your project details below or reach us directly on Call or WhatsApp.
          </p>
        </div>

        {/* Prominent Mobile Tap-to-Call & WhatsApp Buttons */}
        <div className="grid grid-cols-2 gap-3 mb-8 lg:hidden">
          <a
            href="tel:+918637200635"
            className="flex items-center justify-center gap-2 rounded-2xl bg-brand-gold hover:bg-brand-gold-hover py-3.5 px-4 text-sm font-bold text-slate-950 shadow-md"
          >
            <Phone className="w-4 h-4" />
            <span>Tap to Call</span>
          </a>
          <a
            href="https://wa.me/918637200635"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 rounded-2xl bg-emerald-600 hover:bg-emerald-700 py-3.5 px-4 text-sm font-bold text-white shadow-md"
          >
            <MessageCircle className="w-4 h-4" />
            <span>WhatsApp</span>
          </a>
        </div>

        {/* Left: Short Form | Right: Live Google Map + Office Photo */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Short Form */}
          <div className="lg:col-span-5 rounded-3xl bg-white/85 backdrop-blur-xl border border-white ring-1 ring-brand-earth/15 p-6 sm:p-8 shadow-[0_12px_40px_rgba(15,76,92,0.08)]">
            <h2 className="text-xl sm:text-2xl font-bold text-brand-teal mb-1">
              Request a Free Quote
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mb-6">
              Takes less than a minute. Zero obligation.
            </p>

            {submitted ? (
              <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-6 text-center space-y-3">
                <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
                <h3 className="text-lg font-bold text-slate-900">
                  Inquiry Ready to Send!
                </h3>
                <p className="text-xs sm:text-sm text-slate-600">
                  Choose WhatsApp or Email below to send your brief directly to our team.
                </p>
                <div className="flex flex-col gap-2.5 pt-2">
                  <a
                    href={`https://wa.me/918637200635?text=${whatsappText}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-emerald-600 hover:bg-emerald-700 py-2.5 px-5 text-xs sm:text-sm font-bold text-white"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Send via WhatsApp</span>
                  </a>
                  <a
                    href={`mailto:info@nityasundaramproduction.com?subject=${encodeURIComponent(
                      `Project Inquiry: ${formData.need} - ${formData.name}`
                    )}&body=${whatsappText}`}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-gold hover:bg-brand-gold-hover py-2.5 px-5 text-xs sm:text-sm font-bold text-slate-950"
                  >
                    <Mail className="w-4 h-4" />
                    <span>Send via Email</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="text-xs font-semibold text-slate-500 hover:text-slate-800 pt-1 cursor-pointer"
                  >
                    Edit details
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Enter your full name"
                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm outline-none focus:border-brand-teal"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                    Phone / WhatsApp Number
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

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                    What Do You Need?
                  </label>
                  <select
                    value={formData.need}
                    onChange={(e) => setFormData({ ...formData, need: e.target.value })}
                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm outline-none focus:border-brand-teal"
                  >
                    {NEEDS.map((n) => (
                      <option key={n} value={n}>
                        {n}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                    Estimated Budget Range
                  </label>
                  <select
                    value={formData.budget}
                    onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm outline-none focus:border-brand-teal"
                  >
                    {BUDGETS.map((b) => (
                      <option key={b} value={b}>
                        {b}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                    Brief Note (Optional)
                  </label>
                  <textarea
                    rows={2}
                    value={formData.details}
                    onChange={(e) => setFormData({ ...formData, details: e.target.value })}
                    placeholder="1–2 lines about your project..."
                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm outline-none focus:border-brand-teal"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-brand-gold hover:bg-brand-gold-hover py-3.5 px-6 text-sm font-bold text-slate-950 shadow-md shadow-amber-500/20 transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Get Free Quote</span>
                </button>
              </form>
            )}
          </div>

          {/* Right Column: Live Google Map + Office Entrance Photo + Direct Info */}
          <div className="lg:col-span-7 space-y-5">
            {/* Live Google Map */}
            <div className="relative h-[280px] sm:h-[340px] rounded-3xl overflow-hidden border border-white ring-1 ring-brand-earth/15 shadow-lg bg-slate-900">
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

            {/* Office Entrance Photo + Direct Contact Strip */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {/* Office Entrance Photo Card */}
              <div className="group relative min-h-[190px] rounded-3xl overflow-hidden border border-white ring-1 ring-brand-earth/15 shadow-md">
                <img
                  src="/TechIMG/Businesses Trust SDH_result1.webp"
                  alt="Nitya Sundaram Productions studio entrance"
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/30 to-transparent" />
                <div className="relative z-10 h-full p-5 flex flex-col justify-end text-white">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-brand-gold">
                    Our Offices
                  </p>
                  <p className="text-sm font-bold mt-0.5">
                    Soro, Balasore &amp; Khandagiri, Bhubaneswar
                  </p>
                  <p className="text-xs text-slate-300 mt-0.5">Odisha, India</p>
                </div>
              </div>

              {/* Direct Call, WhatsApp & Email Card */}
              <div className="rounded-3xl bg-white/85 backdrop-blur-xl border border-white ring-1 ring-brand-earth/15 p-5 shadow-md flex flex-col justify-between space-y-3">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-brand-earth">
                    Direct Channels
                  </p>
                  <div className="mt-3 space-y-2.5 text-sm">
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
                  <MessageCircle className="w-4 h-4" />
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
