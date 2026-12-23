
"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Heart,
  Clock,
  MessageCircle,
  ArrowLeft,
} from "lucide-react";

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setSubmitted(true);
    setForm({
      name: "",
      email: "",
      subject: "",
      message: "",
    });
  };

  const contactDetails = [
    {
      icon: Mail,
      title: "Email Address",
      value: "your-email@example.com",
      description: "Send us your questions or feedback.",
    },
    {
      icon: Phone,
      title: "Phone Number",
      value: "+880 1XXX-XXXXXX",
      description: "Contact us for assistance.",
    },
    {
      icon: MapPin,
      title: "Location",
      value: "Bangladesh",
      description: "Supporting blood donation across Bangladesh.",
    },
  ];

  return (
    <main className="min-h-screen overflow-hidden bg-white">

      {/* HERO */}
      <section className="bg-[#FFF5F6] px-5 py-8 sm:px-8 lg:py-10">
        <div className="mx-auto max-w-[1100px]">

          {/* BACK TO HOME BUTTON */}
          <motion.div
            initial={{ opacity: 0, x: -15 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Link
              href="/"
              className="inline-flex h-10 items-center gap-2 rounded-xl border border-[#E9AAB0] bg-white px-4 text-sm font-semibold text-[#B90019] shadow-sm transition-all duration-300 hover:-translate-x-1 hover:bg-[#C90019] hover:text-white"
            >
              <ArrowLeft size={17} />
              Back to Home
            </Link>
          </motion.div>

          {/* HERO CONTENT */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mx-auto max-w-[750px] py-10 text-center sm:py-12"
          >
            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#C90019] shadow-lg shadow-red-200">
              <MessageCircle size={27} className="text-white" />
            </div>

            <p className="text-xs font-bold uppercase tracking-[3px] text-[#C90019]">
              Get In Touch
            </p>

            <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-[#151C28] sm:text-5xl">
              Contact <span className="text-[#C90019]">Us</span>
            </h1>

            <p className="mx-auto mt-5 max-w-[600px] text-sm leading-7 text-gray-600 sm:text-base">
              Have a question about BloodBondu? Need help with blood
              donation requests or finding donors? We are here to help.
              Send us a message and get in touch with our team.
            </p>
          </motion.div>
        </div>
      </section>

      {/* CONTACT CONTENT */}
      <section className="px-5 py-14 sm:px-8 lg:py-20">
        <div className="mx-auto grid max-w-[1100px] gap-10 lg:grid-cols-[0.85fr_1.15fr]">

          {/* LEFT CONTACT INFORMATION */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-xs font-bold uppercase tracking-[2px] text-[#C90019]">
              Contact Information
            </p>

            <h2 className="mt-3 text-3xl font-extrabold leading-tight text-[#151C28]">
              Let&apos;s Talk About
              <span className="block text-[#C90019]">
                Saving Lives.
              </span>
            </h2>

            <p className="mt-4 text-sm leading-7 text-gray-600">
              Whether you are a donor, volunteer, or someone looking
              for blood, feel free to contact us with your questions.
            </p>

            <div className="mt-8 space-y-5">
              {contactDetails.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.title}
                    className="flex items-start gap-4 rounded-xl border border-gray-100 bg-white p-4 shadow-sm transition hover:border-[#E9AAB0] hover:shadow-md"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FFF0F1]">
                      <Icon size={21} className="text-[#C90019]" />
                    </div>

                    <div>
                      <h3 className="text-sm font-bold text-[#151C28]">
                        {item.title}
                      </h3>

                      <p className="mt-1 text-sm font-semibold text-[#C90019]">
                        {item.value}
                      </p>

                      <p className="mt-1 text-xs text-gray-500">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* SUPPORT NOTE */}
            <div className="mt-7 rounded-xl bg-[#FFF5F6] p-5">
              <div className="flex items-center gap-2">
                <Clock size={19} className="text-[#C90019]" />
                <h3 className="text-sm font-bold text-[#151C28]">
                  Support Information
                </h3>
              </div>

              <p className="mt-2 text-xs leading-6 text-gray-600">
                For urgent medical emergencies, contact your nearest
                hospital or emergency service directly. BloodBondu
                is a platform for connecting donors and recipients.
              </p>
            </div>
          </motion.div>

          {/* RIGHT CONTACT FORM */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-2xl border border-gray-100 bg-white p-6 shadow-[0_5px_30px_rgba(0,0,0,0.06)] sm:p-8"
          >
            <h2 className="text-2xl font-extrabold text-[#151C28]">
              Send Us a <span className="text-[#C90019]">Message</span>
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              Fill out the form below to get in touch.
            </p>

            <form onSubmit={handleSubmit} className="mt-7 space-y-5">

              {/* NAME */}
              <div>
                <label
                  htmlFor="name"
                  className="mb-2 block text-sm font-semibold text-[#252525]"
                >
                  Your Name
                </label>

                <input
                  id="name"
                  type="text"
                  required
                  placeholder="Enter your full name"
                  value={form.name}
                  onChange={(event) =>
                    setForm({ ...form, name: event.target.value })
                  }
                  className="h-12 w-full rounded-xl border border-gray-200 px-4 text-sm outline-none transition placeholder:text-gray-400 focus:border-[#C90019] focus:ring-2 focus:ring-[#C90019]/10"
                />
              </div>

              {/* EMAIL */}
              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-semibold text-[#252525]"
                >
                  Email Address
                </label>

                <input
                  id="email"
                  type="email"
                  required
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={(event) =>
                    setForm({ ...form, email: event.target.value })
                  }
                  className="h-12 w-full rounded-xl border border-gray-200 px-4 text-sm outline-none transition placeholder:text-gray-400 focus:border-[#C90019] focus:ring-2 focus:ring-[#C90019]/10"
                />
              </div>

              {/* SUBJECT */}
              <div>
                <label
                  htmlFor="subject"
                  className="mb-2 block text-sm font-semibold text-[#252525]"
                >
                  Subject
                </label>

                <input
                  id="subject"
                  type="text"
                  required
                  placeholder="Enter message subject"
                  value={form.subject}
                  onChange={(event) =>
                    setForm({ ...form, subject: event.target.value })
                  }
                  className="h-12 w-full rounded-xl border border-gray-200 px-4 text-sm outline-none transition placeholder:text-gray-400 focus:border-[#C90019] focus:ring-2 focus:ring-[#C90019]/10"
                />
              </div>

              {/* MESSAGE */}
              <div>
                <label
                  htmlFor="message"
                  className="mb-2 block text-sm font-semibold text-[#252525]"
                >
                  Your Message
                </label>

                <textarea
                  id="message"
                  required
                  rows={5}
                  placeholder="Write your message here..."
                  value={form.message}
                  onChange={(event) =>
                    setForm({ ...form, message: event.target.value })
                  }
                  className="w-full resize-none rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition placeholder:text-gray-400 focus:border-[#C90019] focus:ring-2 focus:ring-[#C90019]/10"
                />
              </div>

              {/* SUCCESS MESSAGE */}
              {submitted && (
                <div
                  role="status"
                  className="rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700"
                >
                  This is a frontend demo. Your message has not been sent.
                  Connect the form to your backend to receive messages.
                </div>
              )}

              {/* SUBMIT BUTTON */}
              <button
                type="submit"
                className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#C90019] text-sm font-bold text-white transition hover:bg-[#A90016]"
              >
                Send Message
                <Send size={17} />
              </button>
            </form>
          </motion.div>
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="px-5 pb-14 sm:px-8">
        <div className="mx-auto flex max-w-[1100px] flex-col items-center justify-between gap-5 rounded-2xl bg-[#FFF0F1] px-6 py-8 text-center sm:flex-row sm:text-left">
          <div>
            <h2 className="text-xl font-extrabold text-[#151C28]">
              Together, We Can Save Lives.
            </h2>

            <p className="mt-2 text-sm text-gray-600">
              Become part of the BloodBondu donor community.
            </p>
          </div>

          <Link
            href="/sign-up"
            className="inline-flex h-11 shrink-0 items-center gap-2 rounded-xl bg-[#C90019] px-5 text-sm font-bold text-white transition hover:bg-[#A90016]"
          >
            <Heart size={17} />
            Join as a Donor
          </Link>
        </div>
      </section>
    </main>
  );
}
