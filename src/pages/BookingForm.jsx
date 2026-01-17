import { useParams } from "react-router-dom";
import cars from "../data/data.json";

const BookingForm = () => {
  const { id } = useParams();
  const car = cars.find((c) => c.id === Number(id));

  return (
    <section className="max-w-3xl mx-auto px-6 py-20">
      <h1 className="text-3xl font-bold text-slate-900 mb-6">
        Book <span className="text-rose-600">{car?.name}</span>
      </h1>

      <form
        action="https://api.web3forms.com/submit"
        method="POST"
        className="bg-white rounded-2xl shadow-lg p-8 space-y-6"
      >
        {/* WEB3FORMS ACCESS KEY */}
        <input
          type="hidden"
          name="access_key"
          value="4c31e106-ed27-43ec-9811-03a496832d22"
        />

        {/* SEND TO EMAIL */}
        <input
          type="hidden"
          name="subject"
          value={`New Car Booking - ${car?.name}`}
        />

        <input type="hidden" name="Car" value={car?.name} />

        <div>
          <label className="block text-sm font-medium">Name</label>
          <input
            type="text"
            name="name"
            required
            className="mt-1 w-full rounded-lg border px-4 py-3"
          />
        </div>

        <div>
          <label className="block text-sm font-medium">Phone</label>
          <input
            type="tel"
            name="phone"
            required
            className="mt-1 w-full rounded-lg border px-4 py-3"
          />
        </div>

        <div>
          <label className="block text-sm font-medium">Email</label>
          <input
            type="email"
            name="email"
            className="mt-1 w-full rounded-lg border px-4 py-3"
          />
        </div>

        <div>
          <label className="block text-sm font-medium">Pickup Date</label>
          <input
            type="date"
            name="pickup_date"
            required
            className="mt-1 w-full rounded-lg border px-4 py-3"
          />
        </div>

        <div>
          <label className="block text-sm font-medium">Message</label>
          <textarea
            name="message"
            rows="4"
            className="mt-1 w-full rounded-lg border px-4 py-3"
            placeholder="Any specific requirement?"
          ></textarea>
        </div>

        <button
          type="submit"
          className="w-full rounded-xl bg-rose-600 py-3 text-white font-semibold hover:bg-rose-700 transition"
        >
          Submit Booking
        </button>
      </form>
    </section>
  );
};

export default BookingForm;
