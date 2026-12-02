import React from "react";
import { Link } from "react-router";
import { ArrowUpRight, Camera, MapPin, Sparkles, Users } from "lucide-react";

const GOOGLE_MAPS_URL =
  "https://www.google.com/maps/@21.2933127,86.6873629,38a,75y,330.04h,91.17t/data=!3m7!1e1!3m5!1smSUdYdOe2X91mnV_2Qea5Q!2e0!6shttps:%2F%2Fstreetviewpixels-pa.clients6.google.com%2Fv1%2Fthumbnail%3Fcb_client%3Dmaps_sv.tactile%26w%3D900%26h%3D600%26pitch%3D-1.1702891748346076%26panoid%3DmSUdYdOe2X91mnV_2Qea5Q%26yaw%3D330.0374240120974!7i13312!8i6656?entry=ttu&g_ep=EgoyMDI2MTEzMC4wIKXMDSoASAFQAw%3D%3D";

export default function StudioMosaic() {
  return (
    <section className="relative w-full bg-brand-surface py-16 sm:py-24 px-4 sm:px-6 lg:px-8 border-t border-brand-earth/15 overflow-hidden">
      {/* Subtle ambient background glows */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-20 right-1/4 h-72 w-72 rounded-full bg-brand-gold/15 blur-3xl" />
        <div className="absolute bottom-0 left-1/4 h-72 w-72 rounded-full bg-brand-teal/10 blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-brand-gold/20 border border-brand-gold/40 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-brand-earth mb-3.5">
              <Camera className="w-3.5 h-3.5 text-brand-earth" />
              Inside Our Studio
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-brand-teal leading-tight">
              Where Craft Meets{" "}
              <span className="bg-gradient-to-r from-brand-teal to-brand-earth bg-clip-text text-transparent underline decoration-brand-gold/70 decoration-4 underline-offset-8">
                Collaboration
              </span>
            </h2>
            <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
              A glimpse into our workspace, engineering builds, and client-first culture in Odisha.
            </p>
          </div>

          <Link
            to="/about"
            className="inline-flex items-center gap-2 self-start md:self-auto rounded-full bg-white/80 backdrop-blur-md border border-brand-teal/20 px-5 py-2.5 text-xs sm:text-sm font-bold text-brand-teal hover:bg-brand-teal hover:text-white transition-colors whitespace-nowrap shadow-xs"
          >
            <span>Meet the Studio</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Responsive Photo Mosaic Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4 sm:gap-5">
          {/* Tile 1: Large Feature Photo */}
          <div className="group relative sm:col-span-2 lg:col-span-6 lg:row-span-2 min-h-[280px] sm:min-h-[360px] lg:min-h-[440px] rounded-3xl overflow-hidden border border-white/80 ring-1 ring-brand-earth/15 shadow-lg">
            <img
              src="/TechIMG/Businesses Trust SDH_result1.webp"
              alt="Nitya Sundaram Productions client collaboration"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/15 to-transparent" />
            <div className="absolute bottom-4 left-4 right-4 rounded-2xl bg-slate-950/60 backdrop-blur-md border border-white/15 px-4 py-3 text-white">
              <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-brand-gold">
                <Users className="w-3.5 h-3.5" />
                <span>Client Partnerships</span>
              </div>
              <p className="text-sm sm:text-base font-bold mt-0.5">
                Transparent Discovery &amp; Delivery
              </p>
            </div>
          </div>

          {/* Tile 2: Wide Product / Workspace Build */}
          <div className="group relative sm:col-span-2 lg:col-span-6 min-h-[220px] sm:min-h-[240px] rounded-3xl overflow-hidden border border-white/80 ring-1 ring-brand-earth/15 shadow-lg">
            <img
              src="/TechIMG/Dashbord_result1.webp"
              alt="Nitya Sundaram Productions dashboard engineering"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/15 to-transparent" />
            <div className="absolute bottom-4 left-4 right-4 rounded-2xl bg-slate-950/60 backdrop-blur-md border border-white/15 px-4 py-3 text-white">
              <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-brand-gold">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Engineering Desk</span>
              </div>
              <p className="text-sm sm:text-base font-bold mt-0.5">
                Custom Dashboards &amp; Scalable Web Apps
              </p>
            </div>
          </div>

          {/* Tile 3: Studio Identity */}
          <div className="group relative lg:col-span-3 min-h-[200px] rounded-3xl overflow-hidden bg-white/75 backdrop-blur-xl border border-white/90 ring-1 ring-brand-earth/15 shadow-lg p-5 flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-wider text-brand-earth bg-brand-earth-soft px-2.5 py-1 rounded-full">
                Our Identity
              </span>
              <img
                src="/TechIMG/Realistic Nature Logo_result2.webp"
                alt="Nitya Sundaram Productions emblem"
                loading="lazy"
                className="h-12 w-12 rounded-xl bg-white p-1 object-contain shadow-sm group-hover:scale-110 transition-transform duration-300"
              />
            </div>
            <div className="mt-6">
              <h3 className="text-base sm:text-lg font-bold text-brand-teal">
                Five Elements Craft
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">
                Built on clarity, balance, and purposeful execution.
              </p>
            </div>
          </div>

          {/* Tile 4: Studio Location Card */}
          <a
            href={GOOGLE_MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative lg:col-span-3 min-h-[200px] rounded-3xl overflow-hidden bg-brand-dark text-white border border-white/15 shadow-lg p-5 flex flex-col justify-between hover:ring-2 hover:ring-brand-gold/60 transition-all"
          >
            <div className="flex items-center justify-between">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-gold/20 text-brand-gold border border-brand-gold/30">
                <MapPin className="w-5 h-5" />
              </span>
              <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-brand-gold group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
            </div>
            <div className="mt-6">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-brand-gold">
                Visit Our Office
              </p>
              <h3 className="text-base sm:text-lg font-bold text-white mt-0.5">
                Above Axis Bank, Soro
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                Balasore &amp; Bhubaneswar, Odisha
              </p>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}
