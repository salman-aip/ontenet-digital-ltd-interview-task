const links = [
  { label: "Home", href: "#home" },
  { label: "Shop", href: "#flavours" },
  { label: "About", href: "#since" },
  { label: "Gallery", href: "#flavours" },
  { label: "Contact", href: "#contact" },
];

export function Footer() {
  return (
    <footer id="contact" className="border-t border-white/10 bg-black">
      <div className="mx-auto flex max-w-[110rem] flex-col items-center gap-7 px-5 py-12 text-center sm:px-8 lg:flex-row lg:justify-between lg:px-14 lg:text-left">
        <div>
          <a href="#home" className="display-italic text-3xl text-nitro">
            NITRO
          </a>
          <p className="mt-2 max-w-xs text-xs leading-relaxed text-white/50">
            Energy-packed website template featuring 3D animations designed to captivate and engage.
          </p>
        </div>

        <ul className="flex flex-wrap items-center justify-center gap-x-9 gap-y-3">
          {links.map((link) => (
            <li key={link.label}>
              <a href={link.href} className="text-[0.8rem] font-semibold text-white/80 transition-colors hover:text-nitro">
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <p className="text-[0.7rem] tracking-wide text-white/40">© {new Date().getFullYear()} NITRO Energy Drink. All rights reserved.</p>
      </div>
    </footer>
  );
}
