'use client'

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin } from "lucide-react";
import emailjs from "emailjs-com";

const Contact = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    emailjs
      .send(
        "service_821wvqd",
        "template_o7wmt0e",
        {
          name: form.name,
          email: form.email,
          phone: form.phone,
          message: form.message,
        },
        "dklDegeb1240Xe2KT"
      )
      .then(() => {
        setLoading(false);
        setSuccess(true);
        setForm({
          name: "",
          email: "",
          phone: "",
          message: "",
        });
      })
      .catch(() => {
        setLoading(false);
        alert("Алдаа гарлаа. Дахин оролдоно уу.");
      });
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-28 pb-16 min-h-screen bg-dark"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-24 items-stretch">

          {/* LEFT INFO */}
          <motion.div
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="bg-card border border-white/10 rounded-2xl p-6 md:p-8 lg:pr-16 flex flex-col justify-between"
          >
            <div>
              <span className="text-primary font-bold tracking-widest uppercase text-xs mb-3 block">
                Холбоо барих
              </span>

              <h1 className="text-4xl md:text-5xl font-display font-bold mb-6">
                Төслөө <br />
                <span className="text-gradient">эхлүүлцгээе.</span>
              </h1>

              <p className="text-gray-400 text-base mb-8 max-w-sm">
                Асуух зүйл байна уу?
                Бидэнд хүсэлтээ илгээхийг хүсвэл формыг бөглөөд илгээнэ үү.
                Таны санал, асуулт бидэнд чухал бөгөөд аль болох хурдан хариу өгнө.
              </p>
            </div>

            <div className="space-y-5">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center text-primary">
                  <Mail size={18} />
                </div>
                <div>
                  <div className="text-xs text-gray-500 mb-1">Имэйл</div>
                  <div className="text-lg font-medium">info@vmedia.mn</div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center text-primary">
                  <Phone size={18} />
                </div>
                <div>
                  <div className="text-xs text-gray-500 mb-1">Утас</div>
                  <div className="text-lg font-medium">+976 5515-4144</div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center text-primary">
                  <MapPin size={18} />
                </div>
                <div>
                  <div className="text-xs text-gray-500 mb-1">Байршил</div>
                  <div className="text-lg font-medium">
                    Монгол улс, Улаанбаатар хот,
                    Сүхбаатар дүүрэг 9-р хороо, B center
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* RIGHT FORM */}
          <motion.div
            initial={{ x: 20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="bg-card border border-white/10 rounded-2xl p-6 md:p-8 lg:pl-16"
          >
            <form className="space-y-5" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="space-y-1">
                  <label className="text-xs font-medium text-gray-300">НЭР</label>
                  <input
                    type="text"
                    placeholder="Нэр"
                    value={form.name}
                    onChange={(e) =>
                      setForm({ ...form, name: e.target.value })
                    }
                    required
                    className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white focus:border-primary"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-medium text-gray-300">ИМЭЙЛ</label>
                  <input
                    type="email"
                    placeholder="example@email.com"
                    value={form.email}
                    onChange={(e) =>
                      setForm({ ...form, email: e.target.value })
                    }
                    required
                    className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white focus:border-primary"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-medium text-gray-300">
                  УТАСНЫ ДУГААР
                </label>
                <input
                  type="tel"
                  placeholder="+976 9911-2233"
                  value={form.phone}
                  onChange={(e) =>
                    setForm({ ...form, phone: e.target.value })
                  }
                  required
                  className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white focus:border-primary"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-medium text-gray-300">МЕССЕЖ</label>
                <textarea
                  rows={6}
                  placeholder="Мессежээ бичнэ үү..."
                  value={form.message}
                  onChange={(e) =>
                    setForm({ ...form, message: e.target.value })
                  }
                  required
                  className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white focus:border-primary"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-white text-black font-bold py-3 rounded-lg hover:bg-gray-200 transition-colors"
              >
                {loading ? "Илгээж байна..." : "ИЛГЭЭХ"}
              </button>

              {success && (
                <p className="text-green-400 text-center text-sm">
                  ✅ Амжилттай илгээгдлээ!
                </p>
              )}
            </form>
          </motion.div>

        </div>
      </div>
    </motion.div>
  );
};

export default Contact;
