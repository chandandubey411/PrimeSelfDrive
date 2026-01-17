import { useEffect, useState } from "react";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white shadow-lg"
          : "bg-white/90 backdrop-blur"
      }`}
    >
      {/* Top info bar */}
      <div className="hidden lg:flex justify-between items-center text-xs bg-slate-900 text-white px-6 py-2">
        <span>📞 9217414440</span>
        <span>
          Office No. 23, D Mall, Niti Khand-3, Indirapuram, Ghaziabad – 201014
        </span>
      </div>

      {/* Main Navbar */}
      <nav className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
        {/* Logo */}
        <div className="text-2xl font-bold tracking-wide flex items-center gap-1">
           <img src="logo.png" className="h-20 w-20"></img>
          <span className="text-rose-600">Prime</span>{" "}
          <span className="text-slate-900">Self Drive</span>
        </div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center gap-8 text-slate-800 font-medium">
          <li><a href="/" className="hover:text-rose-600">Home</a></li>
          <li><a href="/cars" className="hover:text-rose-600">Our Cars</a></li>
          <li><a href="/about" className="hover:text-rose-600">About</a></li>
          <li><a href="/reviews" className="hover:text-rose-600">Reviews</a></li>
          <li><a href="/contact" className="hover:text-rose-600">Contact</a></li>

          <li>
            <a
              href="https://wa.me/919217414440"
              target="_blank"
              rel="noreferrer"
              className="ml-4 inline-flex items-center justify-center rounded-xl bg-rose-600 px-5 py-2 text-white font-semibold hover:bg-rose-700 transition"
            >
              Book Now
            </a>
          </li>
        </ul>

        {/* Mobile Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-3xl text-slate-900"
        >
          ☰
        </button>
      </nav>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t shadow-lg">
          <ul className="flex flex-col gap-6 px-6 py-8 text-slate-800 font-medium">
            <li><a href="/" onClick={() => setMenuOpen(false)}>Home</a></li>
            <li><a href="/cars" onClick={() => setMenuOpen(false)}>Our Cars</a></li>
            <li><a href="/about" onClick={() => setMenuOpen(false)}>About</a></li>
            <li><a href="/reviews" onClick={() => setMenuOpen(false)}>Reviews</a></li>
            <li><a href="/contact" onClick={() => setMenuOpen(false)}>Contact</a></li>

            <a
              href="https://wa.me/919217414440"
              target="_blank"
              rel="noreferrer"
              className="mt-4 rounded-xl bg-rose-600 py-3 text-center text-white font-semibold"
            >
              Book Now
            </a>
          </ul>
        </div>
      )}
    </header>
  );
};

export default Navbar;
