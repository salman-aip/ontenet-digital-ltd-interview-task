import Image from "next/image";

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden>
      <path d="M13.5 21v-7h2.4l.4-3h-2.8V9.1c0-.9.3-1.5 1.6-1.5H16V4.9c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4V11H7.5v3h2.3v7h3.7z" />
    </svg>
  );
}
function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="0.5" fill="currentColor" />
    </svg>
  );
}
function XIcon() {
  return (
    <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden>
      <path d="M17.8 3h3l-6.7 7.7L22 21h-6.2l-4.8-6.3L5.4 21h-3l7.2-8.2L2 3h6.4l4.4 5.8L17.8 3zm-1.1 16.1h1.7L7.4 4.8H5.6l11.1 14.3z" />
    </svg>
  );
}
function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden>
      <path d="M6.9 8.6H3.6V21h3.3V8.6zM5.2 3a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm6.2 5.6h-3.2V21h3.3v-6.2c0-1.7.8-2.7 2.1-2.7 1.2 0 1.9.8 1.9 2.7V21h3.3v-6.7c0-3-1.6-4.5-3.9-4.5-1.8 0-2.7 1-3.2 1.8V8.6z" />
    </svg>
  );
}

const socials = [
  { label: "Facebook", Icon: FacebookIcon },
  { label: "Instagram", Icon: InstagramIcon },
  { label: "X", Icon: XIcon },
  { label: "LinkedIn", Icon: LinkedInIcon },
];

/** Frame 001 — hero: giant NITRO type behind a horizontal can. */
export function Hero() {
  return (
    <>
      <section id="home" className="relative flex min-h-svh flex-col overflow-hidden bg-coal">
        {/* vignette */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_55%_at_50%_42%,rgba(223,255,0,0.09),transparent_65%),radial-gradient(ellipse_90%_90%_at_50%_50%,transparent_45%,rgba(0,0,0,0.85)_100%)]" />

        {/* stage */}
        <div className="relative flex flex-1 items-center justify-center pt-24">
          <h1 className="display-italic animate-rise pointer-events-none relative z-0 text-center text-[31vw] leading-[0.85] text-nitro select-none lg:text-[24rem] xl:text-[29rem]">
            NITRO
          </h1>

          {/* real can artwork, laid over the headline */}
          <div className="absolute top-110 lg:top-125 xl:top-135 left-1/2 z-10 aspect-[1024/406] w-[clamp(22rem,60vw,54rem)] -translate-x-1/2 -translate-y-1/2">
            <div className="animate-float relative h-full w-full">
              <Image
                src="/images/nitro-can-hero.png"
                alt="NITRO energy drink can"
                fill
                priority
                sizes="(max-width: 768px) 92vw, 54rem"
                className="object-contain drop-shadow-[0_35px_50px_rgba(0,0,0,0.85)]"
              />
            </div>
          </div>
        </div>

        {/* bottom bar */}
        <div className="relative z-20 mx-auto flex w-full max-w-[110rem] flex-col items-center gap-6 px-5 pb-9 sm:px-8 lg:flex-row lg:items-end lg:justify-between lg:px-14">
          <p className="max-w-[17rem] text-center text-[0.62rem] leading-relaxed font-medium tracking-[0.14em] text-white/70 uppercase lg:text-left">
            {/* Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc pulvinar libero et velit interdum, ac. */}
          </p>

          <div className="flex items-center gap-3 lg:absolute lg:left-1/2 lg:-translate-x-1/2">
            <a href="#flavours" className="bg-white px-7 py-2.5 text-[0.7rem] font-extrabold tracking-wide text-black uppercase transition-transform hover:scale-105">
              Buy Now
            </a>
            <a href="#since" className="border border-white/50 px-7 py-2.5 text-[0.7rem] font-extrabold tracking-wide text-white uppercase transition-colors hover:border-nitro hover:text-nitro">
              More Info
            </a>
          </div>
        </div>
      </section>

      <ul className="fixed right-4 bottom-4 z-50 flex items-center gap-3 sm:right-8 sm:bottom-8">
        {socials.map(({ label, Icon }) => (
          <li key={label}>
            <a
              href="#home"
              aria-label={label}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-nitro/70 text-nitro transition-all hover:bg-nitro hover:text-black"
            >
              <Icon />
            </a>
          </li>
        ))}
      </ul>
    </>
  );
}
