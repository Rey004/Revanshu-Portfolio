import Image from "next/image";
import Link from "next/link";
import BackgroundTexture from "@/components/BackgroundTexture";
import ProjectSwiper from "@/components/ProjectSwiper";
import GitHubCommits from "@/components/GitHubCommits";
import { experiences } from "@/data/experience";

export const metadata = {
  title: "Links | Revanshu",
  description: "Shipped products, ongoing builds, recent commits, and important links for Revanshu.",
};

const shippedAndOngoing = [
  {
    title: "UIDex",
    subtitle: "UI libraries & Design Skills for humans & AI",
    url: "https://uidex.site",
    logo: "/images/products/uidex-logo.webp",
    status: "Live",
  },
  {
    title: "DinoDash",
    subtitle: "Interactive Chrome New Tab + 60fps Dino Runner",
    url: "https://chromewebstore.google.com/detail/dinodash-interactive-new/biplgpkmcbidebfejmdkgppgifjpdggi?hl=en&authuser=0",
    logo: "/images/products/dinodash-logo.webp",
    status: "Live",
  },
  {
    title: "RepoStory",
    subtitle: "Turn GitHub repo stats into developer story cards",
    url: "https://use-repostory.vercel.app",
    logo: "/images/products/repostory-logo.webp",
    status: "Live",
  },
];

const socialIcons = [
  {
    label: "GitHub",
    href: "https://github.com/Rey004",
    icon: (
      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
        <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
      </svg>
    ),
  },
  {
    label: "X",
    href: "https://x.com/Revanshu04",
    icon: (
      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/revanshu",
    icon: (
      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
        <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
      </svg>
    ),
  },
  {
    label: "Instagram",
    href: "https://instagram.com/revanshu_04",
    icon: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
      </svg>
    ),
  },
  {
    label: "Email",
    href: "mailto:revanshu444@gmail.com",
    icon: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
        <polyline points="22,6 12,13 2,6" />
      </svg>
    ),
  },
];

export default function LinksPage() {
  return (
    <main className="relative min-h-screen bg-[#060606] text-white overflow-x-hidden">
      <BackgroundTexture />

      {/* Subtle top spotlight */}
      <div
        className="absolute -top-32 left-1/2 -translate-x-1/2 w-[500px] h-[350px] rounded-full blur-[110px] opacity-30 pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(255,255,255,0.22) 0%, transparent 70%)" }}
      />

      <div className="relative z-10 max-w-lg mx-auto px-5 pt-16 pb-20 md:pt-20 md:pb-24 flex flex-col gap-9">
        {/* Profile Header + Top Action Buttons */}
        <div className="flex flex-col items-center text-center">
          <div className="relative w-24 h-24 rounded-2xl overflow-hidden border border-[#444] shadow-2xl mb-4 bg-[#111]">
            <Image
              src="/images/profile-pixel.webp"
              alt="Revanshu"
              fill
              className="object-cover"
              priority
            />
          </div>

          <h1 className="font-zen-dots text-2xl md:text-3xl bg-linear-to-r from-[#999999] via-white to-[#999999] bg-clip-text text-transparent">
            Revanshu
          </h1>

          <div className="mt-2 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#101010] border border-[#2a2a2a] text-[11px] font-mono text-[#a3a3a3]">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            Product Builder · Shipping Live
          </div>

          <p className="mt-3 text-xs md:text-sm text-[#9a9a9a] max-w-sm leading-relaxed">
            Building &amp; shipping web apps, developer tools, and AI-powered products from 0 to live.
          </p>

          {/* Small Social Icons Row */}
          <div className="mt-4 flex items-center justify-center gap-2">
            {socialIcons.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target={s.href.startsWith("mailto:") ? undefined : "_blank"}
                rel={s.href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
                aria-label={s.label}
                title={s.label}
                className="w-9 h-9 rounded-lg border border-[#2c2c2c] bg-[#0e0e0e] hover:bg-white hover:text-black hover:border-white text-[#9a9a9a] flex items-center justify-center transition-all duration-200 active:scale-95"
              >
                {s.icon}
              </a>
            ))}
          </div>

          {/* Top Action Buttons: Buy Me a Coffee, Visit Portfolio, Resume Download */}
          <div className="mt-6 w-full flex flex-col gap-3">
            <a
              href="https://buymeacoffee.com/revanshu"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2.5 py-3 px-5 rounded-xl bg-[#141414] hover:bg-[#1f1f1f] border border-[#3a3a3a] hover:border-white text-white text-xs md:text-sm font-semibold transition-all active:scale-[0.99]"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M18 8h1a4 4 0 0 1 0 8h-1M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z" />
                <line strokeLinecap="round" x1="6" y1="1" x2="6" y2="4" />
                <line strokeLinecap="round" x1="10" y1="1" x2="10" y2="4" />
                <line strokeLinecap="round" x1="14" y1="1" x2="14" y2="4" />
              </svg>
              <span>Buy Me a Coffee</span>
            </a>

            <div className="grid grid-cols-2 gap-3">
              <Link
                href="/"
                className="inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#141414] hover:bg-[#1e1e1e] border border-[#333] hover:border-[#555] text-xs font-semibold text-white transition-all active:scale-[0.99]"
              >
                <span>Visit Portfolio</span>
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M7 7h10v10" />
                </svg>
              </Link>

              <a
                href="/Revanshu_Resume.pdf"
                download="Revanshu_Resume.pdf"
                className="inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#d9d9d9] hover:bg-white text-black text-xs font-extrabold transition-all active:scale-[0.99]"
              >
                <span>Resume</span>
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* Shipped Products & RepoStory */}
        <div>
          <div className="flex items-center justify-between mb-3 px-1">
            <span className="text-[11px] font-mono uppercase tracking-widest text-[#777]">
              Shipped Products
            </span>
            <span className="text-[10px] font-mono text-[#666]">
              {shippedAndOngoing.length} live
            </span>
          </div>

          <div className="space-y-2.5">
            {shippedAndOngoing.map((item) => (
              <a
                key={item.title}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-3 p-3.5 rounded-xl bg-[#0d0d0d] hover:bg-[#151515] border border-[#262626] hover:border-[#555] transition-all duration-200 active:scale-[0.99]"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-11 h-11 rounded-lg bg-[#161616] border border-[#2c2c2c] flex items-center justify-center shrink-0 overflow-hidden p-1.5">
                    <Image
                      src={item.logo}
                      alt={`${item.title} logo`}
                      width={34}
                      height={34}
                      className="object-contain rounded"
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <h2 className="text-sm font-semibold text-[#ececec] group-hover:text-white truncate">
                        {item.title}
                      </h2>
                      <span className="text-[9px] font-mono uppercase tracking-wider px-1.5 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 shrink-0">
                        {item.status}
                      </span>
                    </div>
                    <p className="text-xs text-[#888] truncate mt-0.5">
                      {item.subtitle}
                    </p>
                  </div>
                </div>

                <svg
                  className="w-4 h-4 text-[#666] group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M7 7h10v10" />
                </svg>
              </a>
            ))}
          </div>
        </div>

        {/* Random Projects Card Swiper + Show More */}
        <ProjectSwiper />

        {/* Concise Experience Section */}
        <div className="space-y-3">
          <div className="flex items-center justify-between px-1">
            <span className="text-[11px] font-mono uppercase tracking-widest text-[#777]">
              Experience
            </span>
            <Link
              href="/about#experience"
              className="text-[11px] font-mono text-[#9a9a9a] hover:text-white transition-colors inline-flex items-center gap-1"
            >
              <span>More Info</span>
              <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>

          <div className="border border-[#242424] rounded-xl bg-[#0c0c0c] divide-y divide-[#1a1a1a] overflow-hidden">
            {experiences.map((exp) => (
              <Link
                key={exp.id}
                href="/about#experience"
                className="group flex items-center justify-between gap-3 px-4 py-3 hover:bg-[#141414] transition-colors"
              >
                <div className="min-w-0">
                  <p className="text-xs md:text-sm font-semibold text-[#e6e6e6] group-hover:text-white truncate">
                    {exp.role}
                  </p>
                  <p className="text-[11px] text-[#888] truncate">
                    {exp.org}
                  </p>
                </div>
                <span className="shrink-0 text-[10px] font-mono text-[#777] group-hover:text-[#bbb] transition-colors">
                  {exp.period}
                </span>
              </Link>
            ))}
          </div>

          <Link
            href="/about#experience"
            className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#111] hover:bg-[#1a1a1a] border border-[#2a2a2a] hover:border-[#4d4d4d] text-xs font-semibold text-[#d3d3d3] hover:text-white transition-all"
          >
            <span>More Info on About</span>
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </Link>
        </div>

        {/* Live GitHub Contributions */}
        <div className="space-y-3">
          <div className="flex items-center justify-between px-1">
            <span className="text-[11px] font-mono uppercase tracking-widest text-[#777]">
              GitHub Contributions
            </span>
          </div>
          <GitHubCommits compact />
        </div>

        {/* Minimal Footer */}
        <div className="pt-4 text-center">
          <p className="text-[11px] font-mono text-[#555]">
            © {new Date().getFullYear()} Revanshu · Built &amp; Shipped
          </p>
        </div>
      </div>
    </main>
  );
}
