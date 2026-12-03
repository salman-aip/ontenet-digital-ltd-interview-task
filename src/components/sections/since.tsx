import Image from "next/image";

/** Monochrome football photo panel (real artwork). */
function PhotoPanel() {
  return (
    <div className="relative h-full w-full overflow-hidden rounded-[1.8rem]">
      <Image
        src="/images/nitro-hero-player.png"
        alt="Football player with a ball"
        fill
        sizes="(max-width: 1024px) 92vw, 44rem"
        className="object-cover object-bottom"
      />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,rgba(0,0,0,0.45)_100%)]" />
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
          {/* horizontal can overlapping the photo and reaching towards the headline */}
          <div className="absolute top-1/2 left-1/2 z-10 aspect-[1024/411] w-[min(94vw,36rem)] -translate-x-1/2 -translate-y-1/2 md:w-[44rem] lg:left-[76%] lg:w-[min(138%,76rem)] xl:left-[80%]">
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

        {/* headline artwork */}
        <h2 className="relative z-20 lg:col-span-4">
          <Image
            src="/images/nitro-since-tagline.png"
            alt="SINCE 2002 PRODUCING"
            width={570}
            height={646}
            sizes="(max-width: 1024px) 78vw, 26rem"
            className="mx-auto w-[min(78vw,24rem)] lg:mx-0 lg:w-full lg:max-w-[26rem]"
          />
        </h2>
      </div>
    </section>
  );
}
