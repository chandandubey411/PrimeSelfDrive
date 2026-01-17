import { useState } from "react";
import carsData from "../data/data.json";
import { Link } from "react-router-dom";

const OurCars = () => {
  const [fuelFilter, setFuelFilter] = useState("All");
  const [transmissionFilter, setTransmissionFilter] = useState("All");

  const filteredCars = carsData.filter((car) => {
    return (
      (fuelFilter === "All" || car.fuel === fuelFilter) &&
      (transmissionFilter === "All" ||
        car.transmission === transmissionFilter)
    );
  });

  return (
    <main className="bg-slate-50">
      {/* HERO / INTRO */}
      <section className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-6 py-20">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900">
            Our <span className="text-rose-600">Cars</span>
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-slate-600">
            Choose from a wide range of well-maintained self-drive cars.
            Affordable pricing, transparent process, and instant booking.
          </p>
        </div>
      </section>

      {/* STATS BAR */}
      <section className="bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div>
            <p className="text-3xl font-bold text-rose-500">40+</p>
            <p className="text-sm text-slate-300">Cars Available</p>
          </div>
          <div>
            <p className="text-3xl font-bold text-rose-500">₹79</p>
            <p className="text-sm text-slate-300">Starting / Hour</p>
          </div>
          <div>
            <p className="text-3xl font-bold text-rose-500">24/7</p>
            <p className="text-sm text-slate-300">Support</p>
          </div>
          <div>
            <p className="text-3xl font-bold text-rose-500">100%</p>
            <p className="text-sm text-slate-300">Transparent Pricing</p>
          </div>
        </div>
      </section>

      {/* FILTERS */}
      <section className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex flex-wrap gap-4 items-center">
          <select
            value={fuelFilter}
            onChange={(e) => setFuelFilter(e.target.value)}
            className="rounded-xl border px-4 py-2"
          >
            <option value="All">All Fuel Types</option>
            <option value="Petrol">Petrol</option>
            <option value="Diesel">Diesel</option>
          </select>

          <select
            value={transmissionFilter}
            onChange={(e) => setTransmissionFilter(e.target.value)}
            className="rounded-xl border px-4 py-2"
          >
            <option value="All">All Transmissions</option>
            <option value="Manual">Manual</option>
            <option value="Automatic">Automatic</option>
          </select>

          <p className="ml-auto text-sm text-slate-500">
            Showing {filteredCars.length} cars
          </p>
        </div>
      </section>

      {/* CARS GRID (YOUR SAME BOXES) */}
      <section className="max-w-7xl mx-auto px-6 pb-20">
        <div className="grid md:grid-cols-3 gap-8">
          {filteredCars.map((car) => (
            <div
              key={car.id}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:-translate-y-1 transition"
            >
              <img
                src={car.image}
                alt={car.name}
                className="h-48 w-full object-cover"
              />

              <div className="p-6">
                <h2 className="text-xl font-semibold text-slate-900">
                  {car.name}
                </h2>
                <p className="text-sm text-slate-500">{car.company}</p>

                <div className="mt-4 space-y-2 text-sm text-slate-700">
                  <p>⛽ Fuel: <strong>{car.fuel}</strong></p>
                  <p>⚙ Transmission: <strong>{car.transmission}</strong></p>
                  <p>
                    💰 Price:{" "}
                    <strong>₹{car.pricePerHour}/hour</strong>
                  </p>
                </div>

                <Link
                  to={`/book/${car.id}`}
                  className="mt-6 block text-center rounded-xl bg-rose-600 py-3 text-white font-semibold hover:bg-rose-700 transition"
                >
                  Book Now
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="bg-rose-600 text-white">
        <div className="max-w-7xl mx-auto px-6 py-16 text-center">
          <h2 className="text-3xl font-bold">
            Ready to book your self-drive car?
          </h2>
          <p className="mt-4 text-lg opacity-90">
            Contact us now and get instant confirmation.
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

export default OurCars;
