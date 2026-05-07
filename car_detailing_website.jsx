import { useState } from "react";

export default function CarDetailingWebsite() {
  const [form, setForm] = useState({ name: "", phone: "", car: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Stripe Checkout Payment
  const handlePayment = async (e) => {
    e.preventDefault();

    // Send booking data to backend to create Stripe session
    const response = await fetch("/create-checkout-session", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    const session = await response.json();

    // Redirect to Stripe Checkout
    const stripe = window.Stripe("YOUR_STRIPE_PUBLISHABLE_KEY");
    await stripe.redirectToCheckout({ sessionId: session.id });
  };

  return (
    <div className="min-h-screen bg-black text-white">

      {/* Hero Section */}
      <div className="relative h-[70vh] flex items-center justify-center text-center">
        <img
          src="https://images.unsplash.com/photo-1542362567-b07e54358753"
          alt="super cars"
          className="absolute w-full h-full object-cover opacity-40"
        />
        <div className="relative z-10">
          <h1 className="text-4xl md:text-6xl font-bold">
            Premium Car Detailing
          </h1>
          <p className="mt-4 text-lg md:text-2xl">
            Turning old cars into showroom masterpieces using high-quality equipment
          </p>
        </div>
      </div>

      {/* Gallery */}
      <section className="p-8">
        <h2 className="text-3xl font-bold mb-6">Our Work</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <img src="https://images.unsplash.com/photo-1503376780353-7e6692767b70" className="rounded-xl" />
          <img src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7" className="rounded-xl" />
          <img src="https://images.unsplash.com/photo-1511919884226-fd3cad34687c" className="rounded-xl" />
        </div>
      </section>

      {/* Booking Section */}
      <section className="p-8 bg-gray-900">
        <h2 className="text-3xl font-bold mb-4">Book a Detailing Service</h2>
        <p className="mb-4">Prices range from $60 - $100 depending on vehicle type</p>

        {!submitted ? (
          <form onSubmit={handlePayment} className="space-y-4 max-w-md">
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              onChange={handleChange}
              className="w-full p-2 text-black"
              required
            />
            <input
              type="tel"
              name="phone"
              placeholder="Your Phone Number"
              onChange={handleChange}
              className="w-full p-2 text-black"
              required
            />
            <select
              name="car"
              onChange={handleChange}
              className="w-full p-2 text-black"
              required
            >
              <option value="">Select Car Type</option>
              <option value="60">Small Car ($60)</option>
              <option value="80">Sedan ($80)</option>
              <option value="100">SUV / Luxury ($100)</option>
            </select>

            <button className="bg-blue-600 px-4 py-2 rounded">
              Pay with Stripe & Book Now
            </button>
          </form>
        ) : (
          <p className="text-green-400 text-xl">Booking received! We will contact you soon.</p>
        )}
      </section>

      {/* Contact */}
      <footer className="p-6 text-center bg-black border-t border-gray-700">
        <p>Call us: 047865889</p>
      </footer>

    </div>
  );
}
