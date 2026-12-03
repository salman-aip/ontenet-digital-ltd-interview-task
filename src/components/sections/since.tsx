import { EnergyCan, flavors } from "@/components/energy-can";

/** Monochrome sports-photo panel, drawn with gradients/SVG (no photo asset). */
function PhotoPanel() {
  return (
    <div className="relative h-full w-full overflow-hidden rounded-[1.8rem] bg-[linear-gradient(160deg,#4a4a4a_0%,#1a1a1a_45%,#050505_100%)]">
      {/* floodlight glows */}
      <div className="absolute -top-10 right-[12%] h-48 w-48 rounded-full bg-white/25 blur-3xl" />
      <div className="absolute top-[30%] left-[8%] h-32 w-32 rounded-full bg-white/10 blur-2xl" />
      {/* pitch stripes */}
      <div className="absolute inset-x-0 bottom-0 h-[38%] bg-[repeating-linear-gradient(90deg,rgba(255,255,255,0.06)_0_3rem,transparent_3rem_6rem)] [mask-image:linear-gradient(to_top,black,transparent)]" />
      {/* player silhouette */}
      <svg viewBox="0 0 300 260" className="absolute bottom-0 left-[6%] w-[62%] text-black/80" fill="currentColor" aria-hidden>
        <circle cx="88" cy="34" r="20" />
        <path d="M70 52 L118 58 L138 108 L104 116 L96 92 L84 118 L58 112 L48 70 Z" />
        <path d="M84 114 L102 112 L112 176 L132 214 L112 224 L82 178 Z" />
        <path d="M58 112 L82 118 L64 168 L48 216 L28 206 L34 156 Z" />
        <path d="M52 66 L20 92 L30 108 L58 90 Z" />
        <path d="M124 66 L164 54 L170 72 L134 88 Z" />
      </svg>
      {/* ball */}
      <svg viewBox="0 0 100 100" className="absolute bottom-[7%] left-[38%] w-[19%]" aria-hidden>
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
          <div className="absolute top-1/2 left-1/2 z-10 h-[clamp(6.5rem,15vw,11.5rem)] w-[clamp(19rem,48vw,42rem)] -translate-x-1/2 -translate-y-1/2 lg:left-[54%]">
            <div className="animate-float-slow relative h-full w-full">
              <EnergyCan
                flavor={flavors[2]}
                className="absolute top-1/2 left-1/2 aspect-[0.34] h-[clamp(19rem,48vw,42rem)] -translate-x-1/2 -translate-y-1/2 rotate-90"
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
