import Image from "next/image";
import { flavors } from "@/data/flavors";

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
                  {/* very faint neutral silver rim light tracing the can body
                      (body starts ~1% into the PNG box) so the shape reads on black */}
                  <div
                    aria-hidden
                    style={{
                      borderColor: "rgba(225,225,225,0.20)",
                      left: "calc(1% - 2px)",
                      /* middle half of the can body only */
                      top: `${flavor.bodyTop + (flavor.bodyBottom - flavor.bodyTop) * 0.25}%`,
                      width: `calc(${flavor.bodyWidth}% + 4px)`,
                      height: `${(flavor.bodyBottom - flavor.bodyTop) * 0.5}%`,
                    }}
                    className="absolute border-x"
                  />
                  <Image
                    src={flavor.image}
                    alt={`${flavor.name} energy drink can`}
                    width={flavor.imageWidth}
                    height={flavor.imageHeight}
                    sizes="(max-width: 768px) 40vw, 12rem"
                    className="relative h-full w-full object-contain drop-shadow-[0_18px_24px_rgba(0,0,0,0.8)]"
                  />
                </div>
              </div>
              {/* floor shadow — same width as the can body, never wider.
                  Body starts ~1% into the PNG box; centre flavour is active,
                  hover activates the rest */}
              <div
                aria-hidden
                style={{ width: `${flavor.bodyWidth}%`, top: `${flavor.bodyBottom}%` }}
                className={`absolute left-[1%] h-[1.15rem] -translate-y-1/2 rounded-[100%] transition-all duration-500 group-hover:border-[3px] group-hover:border-[#3C3C3C] group-hover:bg-[#828282] group-hover:shadow-[0_4px_29.9px_0_#E0E6005C] ${
                  i === 2
                    ? "border-[3px] border-[#3C3C3C] bg-[#828282] shadow-[0_4px_29.9px_0_#E0E6005C]"
                    : "bg-[#212121]"
                }`}
              />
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
