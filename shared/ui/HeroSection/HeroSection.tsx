export function HeroSection() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-br from-[#e6f7f8] via-white to-[#e9f1ff]"
    >
      {/* TOOTH PATTERN BACKGROUND */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.07]">
        <svg
          className="h-full w-full"
          xmlns="http://www.w3.org/2000/svg"
          width="100%"
          height="100%"
        >
          <defs>
            <pattern
              id="toothPattern"
              x="0"
              y="0"
              width="120"
              height="120"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M60 20c-14 0-24 10-24 24 0 18 6 48 12 60 2 4 6 4 8 0 2-4 2-10 4-10s2 6 4 10c2 4 6 4 8 0 6-12 12-42 12-60 0-14-10-24-24-24z"
                fill="none"
                stroke="#0ea5e9"
                strokeWidth="2"
              />
            </pattern>
          </defs>

          <rect width="100%" height="100%" fill="url(#toothPattern)" />
        </svg>
      </div>

      {/* MEDICAL BACKGROUND GLOW */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-32 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-cyan-300/40 blur-[140px]" />
        <div className="absolute top-40 left-1/4 h-[420px] w-[420px] rounded-full bg-blue-300/30 blur-[140px]" />
        <div className="absolute bottom-0 right-0 h-[360px] w-[360px] rounded-full bg-indigo-300/20 blur-[140px]" />
      </div>

      <div className="relative mx-auto flex min-h-[94vh] max-w-7xl flex-col items-center justify-center px-4 text-center sm:px-6 lg:px-8">
        {/* BADGE */}
        <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 py-1.5 text-xs font-medium text-cyan-700 sm:text-sm">
          🦷 Zamonaviy stomatologiya klinikasi
        </span>

        {/* TITLE */}
        <h1 className="max-w-4xl text-3xl font-bold leading-snug text-gray-900 sm:text-4xl sm:leading-tight lg:text-5xl lg:leading-tight">
          Sog‘lom va chiroyli
          <span className="mx-2 text-cyan-600">tabassum</span>—
          <span className="text-blue-600"> bizning </span>
          kasbimiz
        </h1>

        {/* DESCRIPTION */}
        <p className="mt-6 max-w-2xl text-base text-gray-600 sm:mt-8 sm:text-lg lg:text-xl">
          Diagnostika, davolash va estetik stomatologiya — zamonaviy uskunalar,
          tajribali shifokorlar va og‘riqsiz muolajalar bilan.
        </p>

        {/* ACTIONS */}
        <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:justify-center">
          <a
            href="#appointment"
            className="group relative inline-flex items-center justify-center rounded-full bg-cyan-600 px-6 py-3 text-sm font-medium text-white transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_0_28px_rgba(6,182,212,0.45)] sm:text-base"
          >
            Qabulga yozilish
            <span className="ml-2 transition-transform group-hover:translate-x-1">
              →
            </span>
          </a>

          <a
            href="#services"
            className="inline-flex items-center justify-center rounded-full border border-blue-500/40 px-6 py-3 text-sm font-medium text-blue-600 transition-all duration-300 hover:-translate-y-1 hover:bg-blue-500/10 sm:text-base"
          >
            Xizmatlar
          </a>
        </div>
      </div>
      
    </section>
  );
}
