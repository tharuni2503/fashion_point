import { useState } from "react";
import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaClock,
} from "react-icons/fa";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you! Your message has been sent.");
    setForm({
      name: "",
      email: "",
      subject: "",
      message: "",
    });
  };

  return (
    <section className="bg-[#FFF8F2] py-16">

      <div className="mx-auto max-w-7xl px-6">

        {/* Heading */}

        <div className="text-center">

          <span className="rounded-full bg-red-100 px-4 py-2 text-sm font-semibold text-[#E63946]">
            Contact Us
          </span>

          <h1 className="mt-5 text-5xl font-bold text-slate-800">
            We'd Love to Hear From You
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-lg text-gray-600">
            Have questions about our products or your order?
            Reach out to our friendly support team anytime.
          </p>

        </div>

        <div className="mt-16 grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">

          {/* Contact Form */}

          <div className="rounded-3xl bg-white p-8 shadow-lg">

            <h2 className="text-3xl font-bold">
              Send us a Message
            </h2>

            <form
              onSubmit={handleSubmit}
              className="mt-8 space-y-5"
            >

              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={form.name}
                onChange={handleChange}
                required
                className="w-full rounded-xl border p-4 outline-none focus:border-[#E63946]"
              />

              <input
                type="email"
                name="email"
                placeholder="Email Address"
                value={form.email}
                onChange={handleChange}
                required
                className="w-full rounded-xl border p-4 outline-none focus:border-[#E63946]"
              />

              <input
                type="text"
                name="subject"
                placeholder="Subject"
                value={form.subject}
                onChange={handleChange}
                required
                className="w-full rounded-xl border p-4 outline-none focus:border-[#E63946]"
              />

              <textarea
                rows="6"
                name="message"
                placeholder="Write your message..."
                value={form.message}
                onChange={handleChange}
                required
                className="w-full rounded-xl border p-4 outline-none focus:border-[#E63946]"
              />

              <button
                type="submit"
                className="w-full rounded-xl bg-[#E63946] py-4 font-semibold text-white transition hover:bg-red-600"
              >
                Send Message
              </button>

            </form>

          </div>

          {/* Contact Details */}

          <div className="space-y-6">
            {/* Contact Card */}

<div className="rounded-3xl bg-white p-8 shadow-lg">

  <h2 className="text-3xl font-bold text-slate-800">
    Contact Information
  </h2>

  <div className="mt-8 space-y-6">

    <div className="flex items-start gap-4">

      <div className="rounded-full bg-red-100 p-4 text-[#E63946]">
        <FaPhoneAlt />
      </div>

      <div>
        <h3 className="font-semibold">Phone</h3>
        <p className="text-gray-600">+91 98765 43210</p>
      </div>

    </div>

    <div className="flex items-start gap-4">

      <div className="rounded-full bg-red-100 p-4 text-[#E63946]">
        <FaEnvelope />
      </div>

      <div>
        <h3 className="font-semibold">Email</h3>
        <p className="text-gray-600">support@fashionpoint.com</p>
      </div>

    </div>

    <div className="flex items-start gap-4">

      <div className="rounded-full bg-red-100 p-4 text-[#E63946]">
        <FaMapMarkerAlt />
      </div>

      <div>
        <h3 className="font-semibold">Address</h3>
        <p className="text-gray-600">
          Fashion Point, Hyderabad,
          Telangana, India
        </p>
      </div>

    </div>

  </div>

</div>

{/* Business Hours */}

<div className="rounded-3xl bg-white p-8 shadow-lg">

  <div className="flex items-center gap-3">

    <FaClock className="text-2xl text-[#E63946]" />

    <h2 className="text-2xl font-bold">
      Business Hours
    </h2>

  </div>

  <div className="mt-6 space-y-3 text-gray-600">

    <div className="flex justify-between">
      <span>Monday - Friday</span>
      <span>9:00 AM - 8:00 PM</span>
    </div>

    <div className="flex justify-between">
      <span>Saturday</span>
      <span>10:00 AM - 6:00 PM</span>
    </div>

    <div className="flex justify-between">
      <span>Sunday</span>
      <span>Closed</span>
    </div>

  </div>

</div>

{/* Social Media */}

<div className="rounded-3xl bg-white p-8 shadow-lg">

  <h2 className="text-2xl font-bold">
    Follow Us
  </h2>

  <div className="mt-6 flex gap-4">

    <a
      href="#"
      className="rounded-full bg-[#E63946] p-4 text-white transition hover:scale-110"
    >
      <FaFacebookF />
    </a>

    <a
      href="#"
      className="rounded-full bg-[#E63946] p-4 text-white transition hover:scale-110"
    >
      <FaInstagram />
    </a>

    <a
      href="#"
      className="rounded-full bg-[#E63946] p-4 text-white transition hover:scale-110"
    >
      <FaTwitter />
    </a>

  </div>

</div>

</div>

</div>

{/* FAQ */}

<div className="mt-20">

  <h2 className="text-center text-4xl font-bold text-slate-800">
    Frequently Asked Questions
  </h2>

  <div className="mx-auto mt-12 max-w-4xl space-y-6">

    <div className="rounded-2xl bg-white p-6 shadow-md">

      <h3 className="font-semibold text-[#E63946]">
        How long does shipping take?
      </h3>

      <p className="mt-3 text-gray-600">
        Standard delivery usually takes 3–5 business days across India.
      </p>

    </div>

    <div className="rounded-2xl bg-white p-6 shadow-md">

      <h3 className="font-semibold text-[#E63946]">
        Can I return a product?
      </h3>

      <p className="mt-3 text-gray-600">
        Yes, we offer a hassle-free 7-day return and exchange policy.
      </p>

    </div>

    <div className="rounded-2xl bg-white p-6 shadow-md">

      <h3 className="font-semibold text-[#E63946]">
        Which payment methods are accepted?
      </h3>

      <p className="mt-3 text-gray-600">
        We accept Credit/Debit Cards, UPI, Net Banking, and Cash on Delivery.
      </p>

    </div>

  </div>

</div>

{/* Map */}

<div className="mt-20">

  <div className="overflow-hidden rounded-3xl shadow-xl">

    <iframe
      title="Fashion Point Location"
      src="https://www.google.com/maps?q=Hyderabad&output=embed"
      className="h-[450px] w-full border-0"
      loading="lazy"
    ></iframe>

  </div>

</div>

</div>

</section>
);
}