import Image from "next/image";

/** Monochrome sports-photo panel, drawn with gradients/SVG (no photo asset). */
function PhotoPanel() {
  return (
    <div className="relative h-full w-full overflow-hidden rounded-[1.8rem] bg-[linear-gradient(160deg,#4a4a4a_0%,#1a1a1a_45%,#050505_100%)]">
      {/* floodlight glows */}
      <div className="absolute -top-10 right-[12%] h-48 w-48 rounded-full bg-white/25 blur-3xl" />
      <div className="absolute top-[30%] left-[8%] h-32 w-32 rounded-full bg-white/10 blur-2xl" />
      {/* pitch stripes */}
      <div className="absolute inset-x-0 bottom-0 h-[38%] bg-[repeating-linear-gradient(90deg,rgba(255,255,255,0.06)_0_3rem,transparent_3rem_6rem)] [mask-image:linear-gradient(to_top,black,transparent)]" />
      {/* floodlight beams */}
      <div className="absolute -top-[20%] left-[16%] h-[85%] w-[16%] rotate-[24deg] bg-gradient-to-b from-white/25 to-transparent blur-md" />
      <div className="absolute -top-[20%] right-[20%] h-[85%] w-[13%] rotate-[-20deg] bg-gradient-to-b from-white/20 to-transparent blur-md" />
      {/* ball */}
      <svg viewBox="0 0 100 100" className="absolute bottom-[6%] left-[10%] w-[15%] opacity-90" aria-hidden>
        <circle cx="50" cy="50" r="46" fill="#e8e8e8" />
        <polygon points="50,32 64,42 59,58 41,58 36,42" fill="#111" />
        <polygon points="50,6 60,20 42,20" fill="#111" />
        <polygon points="88,38 76,48 84,62" fill="#111" />
        <polygon points="76,86 60,78 50,92" fill="#111" />
        <polygon points="24,86 40,78 32,64" fill="#111" />
        <polygon points="12,38 24,48 16,62" fill="#111" />
        <circle cx="50" cy="50" r="46" fill="none" stroke="#111" strokeWidth="2" />
      </svg>
      {/* grain / fade */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(0,0,0,0.65)_100%)]" />
    </div>
  );
}

/** Frame 002 — SINCE 2002 PRODUCING with oversized horizontal can. */
export function Since() {
  return (
    <section id="since" className="relative overflow-hidden bg-coal py-24 lg:py-32">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_60%_at_70%_50%,rgba(223,255,0,0.07),transparent_65%)]" />
      <div className="relative mx-auto grid max-w-[110rem] items-center gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-6 lg:px-14">
        {/* photo + can */}
        <div className="relative lg:col-span-8">
          <div className="h-[22rem] sm:h-[26rem] lg:h-[32rem] lg:w-[78%]">
            <PhotoPanel />
          </div>
          {/* horizontal can overlapping the photo and headline */}
          <div className="absolute top-1/2 left-1/2 z-10 aspect-[1024/411] w-[clamp(20rem,52vw,46rem)] -translate-x-1/2 -translate-y-1/2 lg:left-[54%]">
            <div className="animate-float-slow relative h-full w-full">
              <Image
                src="/images/nitro-can-horizontal.png"
                alt="NITRO energy drink can"
                fill
                sizes="(max-width: 768px) 92vw, 46rem"
                className="object-contain drop-shadow-[0_35px_50px_rgba(0,0,0,0.85)]"
              />
            </div>
          </div>
        </div>

        {/* headline */}
        <h2 className="display-italic relative z-20 text-center text-[19vw] leading-[0.88] text-nitro sm:text-7xl lg:col-span-4 lg:text-left lg:text-[5.2rem] xl:text-[6.5rem]">
          <span className="block">SINCE</span>
          <span className="block lg:ml-10">2002</span>
          <span className="block">
            PROD
            <br />
            UCING
          </span>
        </h2>
      </div>
    </section>
  );
}
