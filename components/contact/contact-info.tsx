import { Download, Mail, MapPin, Phone } from "lucide-react";
import { SITE_CONFIG, SOCIAL_LINKS } from "@/constants";

export function ContactInfo() {
  return (
    <div className="flex flex-col gap-6">
      <div className="glass-card flex flex-col gap-5 p-6 sm:p-8">
        <div className="flex items-center gap-4">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-500/15 text-blue-400">
            <Mail className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <p className="text-xs uppercase tracking-wide text-slate-400">Email</p>
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="text-sm font-medium text-white transition-colors hover:text-blue-400"
            >
              {SITE_CONFIG.email}
            </a>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-purple-500/15 text-purple-400">
            <Phone className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <p className="text-xs uppercase tracking-wide text-slate-400">Phone</p>
            <a
              href={`tel:${SITE_CONFIG.phone.replace(/\s+/g, "")}`}
              className="text-sm font-medium text-white transition-colors hover:text-purple-400"
            >
              {SITE_CONFIG.phone}
            </a>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-cyan-500/15 text-cyan-400">
            <MapPin className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <p className="text-xs uppercase tracking-wide text-slate-400">Location</p>
            <p className="text-sm font-medium text-white">{SITE_CONFIG.location}</p>
          </div>
        </div>
      </div>

      <div className="glass-card flex flex-col gap-3 p-6 sm:p-8">
        <p className="text-xs uppercase tracking-wide text-slate-400">
          Find me online
        </p>
        <div className="flex flex-col gap-2">
          {SOCIAL_LINKS.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target={social.href.startsWith("http") ? "_blank" : undefined}
              rel={social.href.startsWith("http") ? "noreferrer noopener" : undefined}
              className="group flex items-center justify-between rounded-xl border border-white/5 bg-white/[0.02] px-4 py-3 text-sm text-slate-300 transition-all duration-300 hover:border-white/15 hover:bg-white/[0.05] hover:text-white"
            >
              <span className="flex items-center gap-3">
                <social.icon className="h-4 w-4" aria-hidden="true" />
                {social.label}
              </span>
              <span className="text-xs text-slate-600 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-slate-400">
                &rarr;
              </span>
            </a>
          ))}
        </div>
      </div>

      <a href={SITE_CONFIG.resumeUrl} download className="btn-primary w-full">
        <Download className="h-4 w-4" aria-hidden="true" />
        Download Resume
      </a>
    </div>
  );
}
