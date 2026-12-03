import Image from "next/image";
import { flavors, type Flavor } from "@/data/flavors";

/**
 * Shadow sizing measured against the reference cans:
 * the idle disc is 87% of the can-body width, the active grey disc is 106%.
 * Inside shadow-active.png the grey disc is 264px of the 325px frame and its
 * vertical centre sits at 45.5% of the frame height.
 */
const IDLE_WIDTH = 0.87;
const ACTIVE_WIDTH = 1.06 * (325 / 264);
const ACTIVE_ANCHOR = "45.5%";

function FloorShadow({ flavor, active }: { flavor: Flavor; active: boolean }) {
  const center = 1 + flavor.bodyWidth / 2;

  return (
    <>
      <Image
        src="/images/shadow-idle.png"
        alt=""
        aria-hidden
        width={217}
        height={33}
        style={{
          width: `${flavor.bodyWidth * IDLE_WIDTH}%`,
          left: `${center}%`,
          top: `${flavor.bodyBottom}%`,
        }}
        className={`pointer-events-none absolute h-auto max-w-none -translate-x-1/2 -translate-y-1/2 transition-opacity duration-500 ${
          active ? "opacity-0" : "opacity-100 group-hover:opacity-0"
        }`}
      />
      <Image
        src="/images/shadow-active.png"
        alt=""
        aria-hidden
        width={325}
        height={100}
        style={{
          width: `${flavor.bodyWidth * ACTIVE_WIDTH}%`,
          left: `${center}%`,
          top: `${flavor.bodyBottom}%`,
          transform: `translate(-50%, -${ACTIVE_ANCHOR})`,
        }}
        className={`pointer-events-none absolute h-auto max-w-none transition-opacity duration-500 ${
          active ? "opacity-100" : "opacity-0 group-hover:opacity-100"
        }`}
      />
    </>
  );
}

/** Can heights from the Figma frame — centre (GREEN) is the hero flavour. */
const heights = [
  "h-64 sm:h-72 lg:h-[21rem]",
  "h-72 sm:h-80 lg:h-96",
  "h-80 sm:h-96 lg:h-[27rem]",
  "h-72 sm:h-80 lg:h-96",
  "h-64 sm:h-72 lg:h-[21rem]",
];

/** Frame 003 — the five-flavour lineup. */
export function Flavours() {
  return (
    <section id="flavours" className="relative overflow-hidden bg-coal py-24 lg:py-32">
      {/* spotlight behind the lineup */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_50%_60%_at_50%_45%,rgba(255,255,255,0.05),transparent_65%)]" />

      <h2 className="sr-only">NITRO flavours</h2>

      <ul className="relative mx-auto grid max-w-[110rem] grid-cols-2 items-end gap-x-6 gap-y-14 px-5 sm:px-8 md:grid-cols-3 lg:grid-cols-5 lg:px-14 lg:gap-x-8">
        {flavors.map((flavor, i) => (
          <li
            key={flavor.id}
            className={`group flex cursor-pointer flex-col items-center text-center ${i === 2 ? "col-span-2 md:col-span-1" : ""}`}
          >
            {/* can box — its width/height define the product bounds for the shadow */}
            <div className="relative w-fit">
              <div className="relative transition-transform duration-500 ease-out group-hover:-translate-y-3 group-hover:scale-[1.03]">
                {/* flavour glow */}
                <div
                  className="animate-pulse-glow absolute inset-[10%] rounded-full blur-3xl"
                  style={{ background: `radial-gradient(circle, ${flavor.accent}40 0%, transparent 65%)` }}
                />
                <div className={`relative aspect-[0.4] ${heights[i]}`}>
                  {/* silver silhouette outline, generated from the can body
                      only (trail excluded), sitting exactly behind the can */}
                  <Image
                    src={flavor.outline}
                    alt=""
                    aria-hidden
                    width={flavor.imageWidth}
                    height={flavor.imageHeight}
                    sizes="(max-width: 768px) 40vw, 12rem"
                    className="absolute inset-0 h-full w-full object-contain"
                  />
                  <Image
                    src={flavor.image}
                    alt={`${flavor.name} energy drink can`}
                    width={flavor.imageWidth}
                    height={flavor.imageHeight}
                    sizes="(max-width: 768px) 40vw, 12rem"
                    className="relative h-full w-full object-contain"
                  />
                </div>
              </div>
              {/* Floor shadows from the design: a flat dark ellipse under the
                  side cans, and the wider grey disc with its yellow glow under
                  the centre can. The can covers the top half of the ellipse.
                  Hover swaps a side can onto the glowing disc. */}
              <FloorShadow flavor={flavor} active={i === 2} />
            </div>
            <h3 className="display-italic mt-8 text-base whitespace-nowrap text-white transition-colors group-hover:text-nitro sm:text-lg xl:text-xl">
              {flavor.name}
            </h3>
            <p className="mt-1 text-[0.7rem] font-medium tracking-wide text-white/50">{flavor.intensity}</p>
            <p className="mt-1.5 text-[0.95rem] font-extrabold text-white">{flavor.price}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
