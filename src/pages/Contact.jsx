const ContactUs = () => {
  return (
    <main className="bg-slate-50">
      {/* HERO */}
      <section className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-6 py-20">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900">
            Contact <span className="text-rose-600">Us</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-slate-600">
            Have questions or want to book a self-drive car?  
            Get in touch with Prime Self Drive — we’re here to help.
          </p>
        </div>
      </section>

      {/* CONTACT CONTENT */}
      <section className="max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-12">
        {/* LEFT - INFO */}
        <div>
          <h2 className="text-3xl font-bold text-slate-900 mb-6">
            Get in Touch
          </h2>

          <div className="space-y-5 text-slate-700">
            <p>📍 <strong>Address:</strong><br />
              Office No. 23, D Mall, Niti Khand-3,<br />
              Indirapuram, Ghaziabad – 201014
            </p>

            <p>📞 <strong>Phone:</strong><br />
              <a href="tel:9217414440" className="text-rose-600 font-semibold">
                9217414440
              </a>
            </p>

            <p>✉️ <strong>Email:</strong><br />
              <a
                href="mailto:Primeselfdrive@gmail.com"
                className="text-rose-600 font-semibold"
              >
                Primeselfdrive@gmail.com
              </a>
            </p>

            <p>⏰ <strong>Working Hours:</strong><br />
              Mon – Sun : 9:00 AM – 9:00 PM
            </p>
          </div>

          {/* WHATSAPP CTA */}
          <a
            href="https://wa.me/919217414440"
            target="_blank"
            rel="noreferrer"
            className="inline-block mt-8 rounded-xl bg-rose-600 px-6 py-3 text-white font-semibold hover:bg-rose-700 transition"
          >
            Chat on WhatsApp
          </a>
        </div>

        {/* RIGHT - FORM */}
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h3 className="text-xl font-semibold text-slate-900 mb-6">
            Send Us a Message
          </h3>

          <form
            action="https://api.web3forms.com/submit"
            method="POST"
            className="space-y-5"
          >
            {/* WEB3FORMS ACCESS KEY */}
            <input
              type="hidden"
              name="access_key"
              value="4c31e106-ed27-43ec-9811-03a496832d22"
            />

            <input
              type="hidden"
              name="subject"
              value="New Contact Enquiry - Prime Self Drive"
            />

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
              <label className="block text-sm font-medium">Message</label>
              <textarea
                name="message"
                rows="4"
                required
                className="mt-1 w-full rounded-lg border px-4 py-3"
                placeholder="Tell us your requirement..."
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full rounded-xl bg-rose-600 py-3 text-white font-semibold hover:bg-rose-700 transition"
            >
              Submit Message
            </button>
          </form>
        </div>
      </section>

      {/* MAP */}
      <section className="bg-white">
        <iframe
          title="Prime Self Drive Location"
          src="https://www.google.com/maps?q=D%20Mall%20Niti%20Khand%203%20Indirapuram%20Ghaziabad&output=embed"
          className="w-full h-[400px] border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </section>
    </main>
  );
};

export default ContactUs;
