const Footer = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 bottom-0">
      {/* Top Section */}
      <div className="max-w-7xl mx-auto px-6 py-16 grid gap-10 md:grid-cols-4">
        
        {/* Brand */}
        <div>
          <h2 className="text-2xl font-bold text-white">
            <span className="text-rose-600">Prime</span> Self Drive
          </h2>
          <p className="mt-4 text-sm leading-relaxed">
            Premium self-drive car rental service in Indirapuram, Ghaziabad.
            Drive with freedom, comfort, and confidence.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-white font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-3 text-sm">
            <li><a href="/" className="hover:text-rose-500">Home</a></li>
            <li><a href="/cars" className="hover:text-rose-500">Our Cars</a></li>
            <li><a href="/about" className="hover:text-rose-500">About Us</a></li>
            <li><a href="/reviews" className="hover:text-rose-500">Reviews</a></li>
            <li><a href="/contact" className="hover:text-rose-500">Contact</a></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-white font-semibold mb-4">Contact</h3>
          <ul className="space-y-3 text-sm">
            <li>📞 9217414440</li>
            <li>📍 Office No. 23, D Mall, Niti Khand-3,<br />Indirapuram, Ghaziabad – 201014</li>
            <li>⏰ Mon – Sun : 9:00 AM – 9:00 PM</li>
          </ul>
        </div>

        {/* CTA */}
        <div>
          <h3 className="text-white font-semibold mb-4">Book Your Ride</h3>
          <p className="text-sm mb-4">
            Instant booking on WhatsApp. No hidden charges.
          </p>
          <a
            href="https://wa.me/919217414440"
            target="_blank"
            rel="noreferrer"
            className="inline-block rounded-xl bg-rose-600 px-6 py-3 text-white font-semibold hover:bg-rose-700 transition"
          >
            Book on WhatsApp
          </a>
        </div>

      </div>

      {/* Bottom Bar */}
      <div className="border-t border-slate-700 text-center text-sm py-6 text-slate-400">
        © {new Date().getFullYear()} Prime Self Drive. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
