const Reviews = () => {
  const reviews = [
    {
      id: 1,
      name: "Rahul Sharma",
      location: "Indirapuram",
      rating: 5,
      review:
        "Very smooth experience. Car was clean and well maintained. Booking process was easy and transparent. Highly recommended."
    },
    {
      id: 2,
      name: "Ankit Verma",
      location: "Noida",
      rating: 4,
      review:
        "Good service and reasonable pricing. Pick-up and return was hassle free. Will definitely book again."
    },
    {
      id: 3,
      name: "Neha Gupta",
      location: "Ghaziabad",
      rating: 5,
      review:
        "Booked a self-drive car for weekend trip. Car condition was excellent and support team was very helpful."
    },
    {
      id: 4,
      name: "Amit Singh",
      location: "Delhi",
      rating: 5,
      review:
        "One of the best self-drive services in Ghaziabad. No hidden charges and cars are in great condition."
    },
    {
      id: 5,
      name: "Pooja Mehra",
      location: "Vaishali",
      rating: 4,
      review:
        "Affordable pricing and reliable service. The booking process was quick and smooth."
    }
  ];

  return (
    <main className="bg-slate-50">
      {/* HERO */}
      <section className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-6 py-20">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900">
            Customer <span className="text-rose-600">Reviews</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-slate-600">
            Hear what our customers say about their experience with Prime Self
            Drive.
          </p>
        </div>
      </section>

      {/* STATS */}
      <section className="bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div>
            <p className="text-3xl font-bold text-rose-500">4.8★</p>
            <p className="text-sm text-slate-300">Average Rating</p>
          </div>
          <div>
            <p className="text-3xl font-bold text-rose-500">500+</p>
            <p className="text-sm text-slate-300">Happy Customers</p>
          </div>
          <div>
            <p className="text-3xl font-bold text-rose-500">40+</p>
            <p className="text-sm text-slate-300">Cars in Fleet</p>
          </div>
          <div>
            <p className="text-3xl font-bold text-rose-500">100%</p>
            <p className="text-sm text-slate-300">Transparent Pricing</p>
          </div>
        </div>
      </section>

      {/* REVIEWS GRID */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl shadow-lg p-6 hover:-translate-y-1 transition"
            >
              {/* Rating */}
              <div className="flex items-center mb-4">
                {Array.from({ length: 5 }).map((_, i) => (
                  <span key={i} className="text-rose-500 text-lg">
                    {i < item.rating ? "★" : "☆"}
                  </span>
                ))}
              </div>

              {/* Review */}
              <p className="text-slate-600 text-sm leading-relaxed">
                “{item.review}”
              </p>

              {/* User */}
              <div className="mt-6 border-t pt-4">
                <p className="font-semibold text-slate-900">
                  {item.name}
                </p>
                <p className="text-xs text-slate-500">
                  {item.location}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-rose-600 text-white">
        <div className="max-w-7xl mx-auto px-6 py-16 text-center">
          <h2 className="text-3xl font-bold">
            Join Our Happy Customers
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

export default Reviews;
