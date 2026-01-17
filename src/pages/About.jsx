const About = () => {
  return (
    <main className="bg-slate-50">
      {/* HERO */}
      <section className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-6 py-20">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900">
            About <span className="text-rose-600">Prime Self Drive</span>
          </h1>
          <p className="mt-6 max-w-3xl text-lg text-slate-600">
            Prime Self Drive is a trusted self-drive car rental service based in
            Indirapuram, Ghaziabad. We provide clean, well-maintained cars at
            affordable prices with complete transparency.
          </p>
        </div>
      </section>

      {/* OVERVIEW */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold text-slate-900">
              Who We Are
            </h2>
            <p className="mt-4 text-slate-600 leading-relaxed">
              We started Prime Self Drive with one clear goal — to make
              self-drive car rentals simple, affordable, and reliable. Whether
              you need a car for daily use, a weekend trip, or a long-term
              requirement, we have options to suit every need.
            </p>
            <p className="mt-4 text-slate-600 leading-relaxed">
              Our fleet includes hatchbacks, sedans, and SUVs with both manual
              and automatic transmission options. Every vehicle is regularly
              serviced and sanitized for your safety and comfort.
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h3 className="text-xl font-semibold text-slate-900 mb-4">
              Quick Facts
            </h3>
            <ul className="space-y-3 text-slate-700">
              <li>🚗 40+ Cars Available</li>
              <li>📍 Based in Indirapuram, Ghaziabad</li>
              <li>⏰ Flexible Rental Durations</li>
              <li>💯 No Hidden Charges</li>
              <li>📞 24/7 Customer Support</li>
            </ul>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-slate-900 text-center">
            Why Choose Us
          </h2>

          <div className="mt-14 grid md:grid-cols-4 gap-8">
            {[
              {
                title: "Well-Maintained Cars",
                desc: "Every vehicle is regularly serviced and checked for safety."
              },
              {
                title: "Affordable Pricing",
                desc: "Hourly pricing starting at just ₹79 with no hidden costs."
              },
              {
                title: "Easy Booking",
                desc: "Quick booking via WhatsApp or online form."
              },
              {
                title: "Trusted Service",
                desc: "Local, reliable service trusted by hundreds of customers."
              }
            ].map((item, index) => (
              <div
                key={index}
                className="rounded-2xl border border-slate-200 p-6 text-center hover:shadow-lg transition"
              >
                <h3 className="font-semibold text-lg text-slate-900">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm text-slate-600">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MISSION */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="bg-slate-900 rounded-2xl text-white p-10 md:p-14">
          <h2 className="text-3xl font-bold">
            Our Mission
          </h2>
          <p className="mt-4 max-w-3xl text-slate-300 leading-relaxed">
            Our mission is to provide a seamless self-drive experience where
            customers enjoy complete freedom, comfort, and peace of mind. We
            aim to become the most trusted self-drive car rental brand in
            Ghaziabad and nearby areas.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-rose-600 text-white">
        <div className="max-w-7xl mx-auto px-6 py-16 text-center">
          <h2 className="text-3xl font-bold">
            Experience Freedom of Driving
          </h2>
          <p className="mt-4 text-lg opacity-90">
            Book your self-drive car today with Prime Self Drive.
          </p>

          <a
            href="https://wa.me/919217414440"
            target="_blank"
            rel="noreferrer"
            className="inline-block mt-6 rounded-xl bg-white px-8 py-3 font-semibold text-rose-600 hover:bg-slate-100 transition"
          >
            Book on WhatsApp
          </a>
        </div>
      </section>
    </main>
  );
};

export default About;
