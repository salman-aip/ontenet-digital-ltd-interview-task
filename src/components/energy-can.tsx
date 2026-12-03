import { useId } from "react";

export interface Flavor {
  id: string;
  name: string;
  intensity: string;
  price: string;
  /** Main lightning / glow colour */
  accent: string;
  /** Secondary gradient colour */
  accentSoft: string;
}

export const flavors: Flavor[] = [
  { id: "orange", name: "NITRO ORANGE", intensity: "High intensity", price: "10.58 $", accent: "#ff9a00", accentSoft: "#ffd23f" },
  { id: "red", name: "NITRO RED", intensity: "High intensity", price: "11.00 $", accent: "#ff1e3c", accentSoft: "#ff6b81" },
  { id: "green", name: "NITRO GREEN", intensity: "High intensity", price: "12.00 $", accent: "#a6ff00", accentSoft: "#dfff00" },
  { id: "sky", name: "NITRO SKY", intensity: "High intensity", price: "11.00 $", accent: "#00c2ff", accentSoft: "#7fe7ff" },
  { id: "blue", name: "NITRO BLUE", intensity: "High intensity", price: "10.58 $", accent: "#5a4bff", accentSoft: "#a99bff" },
];

interface EnergyCanProps {
  flavor: Flavor;
  className?: string;
  style?: React.CSSProperties;
}

/**
 * Energy-drink can drawn in pure CSS/SVG so every flavour reuses the same
 * artwork with its own lightning colour — no image assets needed.
 * Renders a vertical can filling its parent box; rotate the parent for
 * the horizontal hero treatment seen in the Figma frames.
 */
export function EnergyCan({ flavor, className = "", style }: EnergyCanProps) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const gradientId = `bolt-${flavor.id}-${uid}`;

  return (
    <div className={`relative ${className}`} style={style} aria-label={`${flavor.name} energy drink can`} role="img">
      {/* flavour glow */}
      <div
        className="animate-pulse-glow absolute inset-[8%] rounded-full blur-3xl"
        style={{ background: `radial-gradient(circle, ${flavor.accent}55 0%, transparent 65%)` }}
      />
      {/* can body */}
      <div className="relative h-full w-full overflow-hidden rounded-t-[6%] rounded-b-[10%] bg-[linear-gradient(100deg,#000_0%,#2b2b2b_18%,#050505_42%,#1c1c1c_68%,#333_88%,#000_100%)] shadow-[inset_0_0_40px_rgba(0,0,0,0.9),0_30px_60px_rgba(0,0,0,0.8)]">
        {/* silver rim */}
        <div className="absolute inset-x-[4%] top-0 h-[2.2%] rounded-b-md bg-[linear-gradient(90deg,#6b6b6b,#f2f2f2_30%,#8a8a8a_55%,#e8e8e8_80%,#5c5c5c)]" />
        <div className="absolute inset-x-0 top-[2.2%] h-[1.2%] bg-black/70" />
        {/* vertical sheen */}
        <div className="absolute top-0 bottom-0 left-[16%] w-[10%] bg-white/10 blur-md" />
        <div className="absolute top-0 bottom-0 right-[10%] w-[6%] bg-white/5 blur-sm" />
        {/* droplets */}
        <div className="absolute top-[22%] left-[22%] h-1.5 w-1.5 rounded-full bg-white/40" />
        <div className="absolute top-[34%] left-[70%] h-1 w-1 rounded-full bg-white/30" />
        <div className="absolute top-[58%] left-[18%] h-1 w-1 rounded-full bg-white/30" />
        <div className="absolute top-[66%] left-[78%] h-1.5 w-1.5 rounded-full bg-white/25" />

        {/* lightning bolt */}
        <svg viewBox="0 0 100 110" className="absolute top-[12%] left-1/2 w-[72%] -translate-x-1/2 drop-shadow-[0_0_18px_rgba(255,255,255,0.25)]" style={{ filter: `drop-shadow(0 0 14px ${flavor.accent})` }}>
          <defs>
            <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={flavor.accentSoft} />
              <stop offset="55%" stopColor={flavor.accent} />
              <stop offset="100%" stopColor="#0a0a0a" />
            </linearGradient>
          </defs>
          <path d="M62 2 L18 62 L40 62 L28 108 L84 40 L58 40 Z" fill={`url(#${gradientId})`} stroke={flavor.accentSoft} strokeWidth="2" strokeLinejoin="round" />
        </svg>

        {/* label */}
        <div className="absolute inset-x-0 bottom-[9%] text-center">
          <p className="display-italic text-[clamp(1rem,2.2vw,1.7rem)] leading-none text-white">
            NIT<span style={{ color: flavor.accent }}>RO</span>
          </p>
          <p className="mt-1 text-[0.42rem] font-bold tracking-[0.55em] text-white/70 uppercase">Energy Drink</p>
          <p className="mt-2 text-[0.38rem] tracking-[0.3em] text-white/35 uppercase">Zero Sugar · Flavour</p>
        </div>
      </div>
      {/* floor shadow */}
      <div className="absolute -bottom-[4%] left-1/2 h-[4%] w-[78%] -translate-x-1/2 rounded-[100%] bg-black blur-md" />
      <div
        className="absolute -bottom-[3%] left-1/2 h-[3%] w-[60%] -translate-x-1/2 rounded-[100%] blur-lg"
        style={{ background: `${flavor.accent}66` }}
      />
    </div>
  );
}
