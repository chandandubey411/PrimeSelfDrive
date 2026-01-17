const Home = () => {
  return (
    <main className="bg-slate-50">
      {/* HERO / LANDER */}
      <section className="relative bg-white">
        <div className="max-w-7xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-12 items-center">
          {/* Text */}
          <div>
            <h1 className="text-4xl md:text-5xl font-bold text-slate-900 leading-tight">
              Premium <span className="text-rose-600">Self Drive</span> Cars in
              Ghaziabad
            </h1>
            <p className="mt-6 text-lg text-slate-600">
              Book reliable, clean and well-maintained self-drive cars in
              Indirapuram. No driver. No hidden charges. Just drive.
            </p>

            <div className="mt-8 flex gap-4">
              <a
                href="/cars"
                className="rounded-xl bg-rose-600 px-6 py-3 text-white font-semibold hover:bg-rose-700 transition"
              >
                View Cars
              </a>
              <a
                href="https://wa.me/919217414440"
                target="_blank"
                rel="noreferrer"
                className="rounded-xl border border-slate-300 px-6 py-3 font-semibold text-slate-800 hover:bg-slate-100 transition"
              >
                Book on WhatsApp
              </a>
            </div>
          </div>

          {/* Image */}
          <div className="relative">
            <img
              src="https://filesblog.technavio.org/wp-content/webp-express/webp-images/uploads/2018/11/Self-driving-Car-Companies-672x372.jpg.webp"
              alt="Self Drive Car"
              className="rounded-2xl shadow-lg"
            />
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-slate-900">
            Why Choose <span className="text-rose-600">Prime Self Drive</span>
          </h2>

          <div className="mt-14 grid md:grid-cols-4 gap-8">
            {[
              "Well Maintained Cars",
              "Affordable Pricing",
              "24/7 Support",
              "No Hidden Charges",
            ].map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-6 shadow-lg hover:-translate-y-1 transition"
              >
                <h3 className="font-semibold text-lg text-slate-800">
                  {item}
                </h3>
                <p className="mt-3 text-sm text-slate-600">
                  We ensure a hassle-free and premium self-drive experience for
                  every customer.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* OUR SERVICES */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-slate-900 text-center">
            Our Services
          </h2>

          <div className="mt-14 grid md:grid-cols-3 gap-10">
            {[
              "Daily Self Drive Rentals",
              "Outstation Trips",
              "Long Term Rentals",
            ].map((service, index) => (
              <div
                key={index}
                className="rounded-2xl border border-slate-200 p-8 text-center hover:shadow-lg transition"
              >
                <h3 className="text-xl font-semibold text-slate-800">
                  {service}
                </h3>
                <p className="mt-4 text-slate-600 text-sm">
                  Flexible plans designed to suit your travel needs with
                  complete transparency.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED CARS */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex justify-between items-center mb-10">
            <h2 className="text-3xl font-bold text-slate-900">
              Featured Cars
            </h2>
            <a
              href="/cars"
              className="text-rose-600 font-semibold hover:underline"
            >
              View All
            </a>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {["Hatchback", "Sedan", "SUV"].map((car, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:-translate-y-1 transition"
              >
                <img
                  src={`/car-${index + 1}.png`}
                  alt={car}
                  className="h-48 w-full object-cover"
                />
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-slate-800">
                    {car}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600">
                    Comfortable and reliable option for city & highway drives.
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS / GUIDE */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-slate-900">
            How It Works
          </h2>

          <div className="mt-14 grid md:grid-cols-4 gap-8">
            {[
              "Choose Your Car",
              "Contact & Verify",
              "Make Payment",
              "Drive & Return",
            ].map((step, index) => (
              <div
                key={index}
                className="bg-slate-50 rounded-2xl p-6 shadow"
              >
                <div className="text-rose-600 text-3xl font-bold mb-4">
                  {index + 1}
                </div>
                <h3 className="font-semibold text-slate-800">{step}</h3>
                <p className="mt-3 text-sm text-slate-600">
                  Simple and transparent booking process designed for your
                  convenience.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default Home;
