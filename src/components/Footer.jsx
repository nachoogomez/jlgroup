import logo from "../assets/logo.png";


const LEGAL = [
  { label: "Privacy Policy", href: "#" },
  { label: "Terms of Service", href: "#" },
  { label: "Contact Us", href: "#contacto" },
];

function Footer() {
  return (
    <footer className="bg-navy-900 text-white/70">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <img src={logo} alt="J&L Group" className="h-8 w-auto" />
            <p className="mt-2 text-xs">
              Ingeniería · Mantenimiento · Construcción
            </p>
          </div>
        </div>

        <hr className="mt-8 border-white/10" />

        <div className="mt-6 flex flex-col items-start justify-between gap-4 text-xs md:flex-row md:items-center">
          <p>© 2025 J&amp;L Group. All Rights Reserved.</p>
          <ul className="flex flex-wrap gap-4">
            {LEGAL.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  className="hover:text-white transition-colors"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
