import Navbar from "@/components/Navbar";
import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-[#000000] overflow-hidden">
      {/* Spotlight Effect */}
      <div 
        className="absolute lg:top-[-300] left-1/2 -translate-x-1/2 w-[1000px] md:w-[500px] lg:w-[2000px] h-[300px] md:h-[450px] lg:h-[600px] md:opacity-100 opacity-80 blur-lg pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(255,255,255,0.15) 0%, rgba(255,255,255,0.05) 40%, transparent 70%)' }}
      />
      
      {/* Secondary spotlight glow */} 
      <div 
        className="absolute -top-[80px] md:-top-[150px] lg:-top-[200px] left-1/2 -translate-x-1/2 w-[250px] md:w-[400px] lg:w-[600px] h-[180px] md:h-[300px] lg:h-[400px] rounded-full blur-[50px] md:blur-[80px] lg:blur-[100px] pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 70%)' }}
      />

      {/* Orb Video */}
      <div className="absolute bottom-[-80px] md:bottom-[-150px] lg:bottom-[-200px] left-1/2 -translate-x-1/2 w-[200vw] md:max-w-3xl lg:max-w-5xl h-[280px] md:h-[450px] lg:h-[600px] pointer-events-none z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-full object-contain"
        >
          <source src="/video/Orb.webm" type="video/webm" />
        </video>
      </div>

      {/* Floating Debris Elements */}
      <div className="absolute top-[60%] md:top-[55%] left-[5%] md:left-[10%] lg:left-[15%] w-10 md:w-16 lg:w-24 h-10 md:h-16 lg:h-24 pointer-events-none z-10 animate-float">
        <Image
          src="/images/home/Debris 1.webp"
          alt=""
          fill
          className="object-contain"
        />
      </div>
      <div className="absolute top-[55%] md:top-[50%] right-[5%] md:right-[8%] lg:right-[12%] w-8 md:w-16 lg:w-24 h-8 md:h-16 lg:h-24 pointer-events-none z-10 animate-float-reverse">
        <Image
          src="/images/home/Debris 2.webp"
          alt=""
          fill
          className="object-contain"
        />
      </div>

      {/* Texture Overlay - Soft Light Blend Mode */}
      <div 
        className="absolute inset-0 pointer-events-none z-20"
        style={{ mixBlendMode: 'soft-light' }}
      >
        <Image
          src="/images/Texture.webp"
          alt=""
          fill
          className="object-cover opacity-30"
        />
      </div>

      <Navbar />

      {/* Hero Content */}
      <section className="relative top-[-80px] z-30 flex flex-col items-center justify-center min-h-screen px-4 md:px-6 text-center">
        {/* Main Heading */}
        <h1 className="font-zen-dots text-[1.5rem] md:text-3xl lg:text-5xl bg-linear-to-r from-[#999999] via-white to-[#999999] bg-clip-text text-transparent mb-4 md:mb-6 leading-tight">
          I Build &amp; Ship Products.
        </h1>

        {/* Subheading */}
        <p className="text-[#b1b1b1] text-xs md:text-xs lg:text-base max-w-[280px] md:max-w-md lg:max-w-xl mb-8 md:mb-10">
          Product builder crafting &amp; shipping web apps, developer tools, and digital experiences from 0 to live.
        </p>

        {/* Buttons */}
        <div className="flex flex-row items-center justify-center gap-3 md:gap-4">
          {/* View More Button */}
          <Link
            href="/work"
            className="flex items-center gap-2 md:gap-2.5 bg-black border border-[#4d4d4d] rounded-full px-4 md:px-5 py-1.5 md:py-2 hover:border-[#6d6d6d] transition-all duration-300 group"
          >
            <span className="text-[#cecece] text-xs font-medium">View Work</span>
            <div className="w-5 md:w-6 h-5 md:h-6 bg-[#d9d9d9] rounded-full flex items-center justify-center group-hover:bg-white transition-colors">
              <svg
                className="w-2.5 h-2.5 text-black transition-transform duration-300 -rotate-45 group-hover:rotate-45"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M14 5l7 7m0 0l-7 7m7-7H3"
                />
              </svg>
            </div>
          </Link>

          {/* About Me Button */}
          <Link
            href="/about"
            className="bg-[#d9d9d9] text-black text-xs font-semibold px-4 md:px-5 py-2 md:py-2.5 hover:bg-white transition-colors"
          >
            About Me
          </Link>
        </div>

        {/* Subtle Shipped & Live Products Dock */}
        <div className="mt-6 md:mt-8 flex flex-col items-center gap-2.5 md:gap-3">
          <div className="inline-flex flex-wrap items-center justify-center gap-1.5 md:gap-2.5 px-2.5 py-1.5 md:px-3.5 md:py-2 rounded-full bg-[#0a0a0a]/80 backdrop-blur-md border border-[#262626] hover:border-[#3d3d3d] transition-colors">
            <span className="flex items-center gap-1 md:gap-1.5 pl-0.5 md:pl-1 text-[9px] md:text-[10px] uppercase tracking-[0.12em] md:tracking-[0.16em] text-[#888] font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Shipped
            </span>

            <span className="h-3 md:h-4 w-px bg-[#262626]" />

            <div className="flex items-center justify-center gap-1 md:gap-2">
              <a
                href="https://uidex.site"
                target="_blank"
                rel="noopener noreferrer"
                className="group/prod inline-flex items-center gap-1 md:gap-2 px-2 py-1 md:px-3 md:py-1.5 rounded-full bg-[#141414] hover:bg-[#1f1f1f] border border-[#282828] hover:border-[#4d4d4d] transition-all duration-200"
                title="UIDex — Live at uidex.site"
              >
                <Image
                  src="/images/products/uidex-logo.webp"
                  alt="UIDex Logo"
                  width={24}
                  height={24}
                  className="w-3.5 h-3.5 md:w-6 md:h-6 rounded-sm object-contain"
                />
                <span className="text-[10px] md:text-xs font-medium text-[#cfcfcf] group-hover/prod:text-white transition-colors">
                  UIDex
                </span>
                <svg
                  className="hidden sm:block w-2.5 h-2.5 text-[#666] group-hover/prod:text-white group-hover/prod:translate-x-0.5 group-hover/prod:-translate-y-0.5 transition-all"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M7 7h10v10" />
                </svg>
              </a>

              <a
                href="https://chromewebstore.google.com/detail/dinodash-interactive-new/biplgpkmcbidebfejmdkgppgifjpdggi?hl=en&authuser=0"
                target="_blank"
                rel="noopener noreferrer"
                className="group/prod inline-flex items-center gap-1 md:gap-2 px-2 py-1 md:px-3 md:py-1.5 rounded-full bg-[#141414] hover:bg-[#1f1f1f] border border-[#282828] hover:border-[#4d4d4d] transition-all duration-200"
                title="DinoDash — Live on Chrome Web Store"
              >
                <Image
                  src="/images/products/dinodash-logo.webp"
                  alt="DinoDash Logo"
                  width={24}
                  height={24}
                  className="w-3.5 h-3.5 md:w-6 md:h-6 rounded-sm object-contain"
                />
                <span className="text-[10px] md:text-xs font-medium text-[#cfcfcf] group-hover/prod:text-white transition-colors">
                  DinoDash
                </span>
                <svg
                  className="hidden sm:block w-2.5 h-2.5 text-[#666] group-hover/prod:text-white group-hover/prod:translate-x-0.5 group-hover/prod:-translate-y-0.5 transition-all"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M7 7h10v10" />
                </svg>
              </a>

              <a
                href="https://use-repostory.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
                className="group/prod inline-flex items-center gap-1 md:gap-2 px-2 py-1 md:px-3 md:py-1.5 rounded-full bg-[#141414] hover:bg-[#1f1f1f] border border-[#282828] hover:border-[#4d4d4d] transition-all duration-200"
                title="RepoStory — Live at use-repostory.vercel.app"
              >
                <Image
                  src="/images/products/repostory-logo.webp"
                  alt="RepoStory Logo"
                  width={24}
                  height={24}
                  className="w-3.5 h-3.5 md:w-6 md:h-6 rounded-sm object-contain"
                />
                <span className="text-[10px] md:text-xs font-medium text-[#cfcfcf] group-hover/prod:text-white transition-colors">
                  RepoStory
                </span>
                <svg
                  className="hidden sm:block w-2.5 h-2.5 text-[#666] group-hover/prod:text-white group-hover/prod:translate-x-0.5 group-hover/prod:-translate-y-0.5 transition-all"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M7 7h10v10" />
                </svg>
              </a>
            </div>
          </div>

          {/* Subtle Buy Me a Coffee Pill */}
          <a
            href="https://buymeacoffee.com/revanshu"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#111]/80 hover:bg-[#1c1c1c] border border-[#2a2a2a] hover:border-[#555] text-[11px] font-medium text-[#9a9a9a] hover:text-white transition-all duration-200"
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M18 8h1a4 4 0 0 1 0 8h-1M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z" />
              <line strokeLinecap="round" x1="6" y1="1" x2="6" y2="4" />
              <line strokeLinecap="round" x1="10" y1="1" x2="10" y2="4" />
              <line strokeLinecap="round" x1="14" y1="1" x2="14" y2="4" />
            </svg>
            <span>Buy Me a Coffee</span>
          </a>
        </div>
      </section>
    </main>
  );
}
