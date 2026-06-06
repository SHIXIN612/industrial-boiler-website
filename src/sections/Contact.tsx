"use client";

import { MapPin, Phone, Mail, Send } from "lucide-react";
import { useState } from "react";

const contactInfo = [
  {
    icon: MapPin,
    title: "公司地址",
    value: "上海市浦东新区张江高科技园区",
    sub: "Industrial Zone, Pudong, Shanghai",
  },
  {
    icon: Phone,
    title: "联系电话",
    value: "400-888-9999",
    sub: "7×24 小时服务热线",
  },
  {
    icon: Mail,
    title: "电子邮箱",
    value: "info@industrial-boiler-demo.com",
    sub: "Demo 邮箱，非真实地址",
  },
];

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="bg-white py-28">
      <div className="section-shell">
        <div className="mb-16 text-center">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-energy">
            Contact Us
          </p>
          <h2 className="mt-4 text-3xl font-black text-ink md:text-4xl">
            联系我们
          </h2>
          <div className="mx-auto mt-6 h-1 w-16 rounded-full bg-gradient-to-r from-energy to-cyanline" />
        </div>

        <div className="grid gap-8 lg:grid-cols-[1fr_1.4fr]">
          <div className="grid gap-5">
            {contactInfo.map((info) => {
              const Icon = info.icon;
              return (
                <div
                  key={info.title}
                  className="flex items-start gap-4 rounded-2xl border border-line bg-panel p-6 transition hover:border-energy/30"
                >
                  <div className="grid h-12 w-12 flex-shrink-0 place-items-center rounded-xl bg-mist">
                    <Icon className="h-6 w-6 text-energy" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-ink">{info.title}</p>
                    <p className="mt-1 text-sm text-graphite">{info.value}</p>
                    <p className="mt-0.5 text-xs text-steel">{info.sub}</p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="rounded-2xl border border-line bg-panel p-8">
            {submitted ? (
              <div className="flex h-full flex-col items-center justify-center text-center">
                <div className="mb-4 grid h-16 w-16 place-items-center rounded-full bg-energy/10">
                  <Send className="h-8 w-8 text-energy" />
                </div>
                <h3 className="text-xl font-bold text-ink">感谢您的咨询</h3>
                <p className="mt-2 text-sm text-steel">
                  我们会尽快与您联系。这是 Demo 表单，不会实际发送数据。
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-6 rounded-full bg-energy px-6 py-2 text-sm font-semibold text-white transition hover:bg-deepblue"
                >
                  返回表单
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="grid gap-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="name"
                      className="mb-2 block text-sm font-semibold text-ink"
                    >
                      姓名 <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      placeholder="您的姓名"
                      className="w-full rounded-xl border border-line bg-white px-4 py-3 text-sm text-ink outline-none transition focus:border-energy focus:ring-2 focus:ring-energy/20"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="email"
                      className="mb-2 block text-sm font-semibold text-ink"
                    >
                      邮箱 <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      placeholder="your@email.com"
                      className="w-full rounded-xl border border-line bg-white px-4 py-3 text-sm text-ink outline-none transition focus:border-energy focus:ring-2 focus:ring-energy/20"
                    />
                  </div>
                </div>
                <div>
                  <label
                    htmlFor="phone"
                    className="mb-2 block text-sm font-semibold text-ink"
                  >
                    电话
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    placeholder="您的联系电话"
                    className="w-full rounded-xl border border-line bg-white px-4 py-3 text-sm text-ink outline-none transition focus:border-energy focus:ring-2 focus:ring-energy/20"
                  />
                </div>
                <div>
                  <label
                    htmlFor="message"
                    className="mb-2 block text-sm font-semibold text-ink"
                  >
                    需求描述 <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    required
                    placeholder="请描述您的需求..."
                    className="w-full resize-none rounded-xl border border-line bg-white px-4 py-3 text-sm text-ink outline-none transition focus:border-energy focus:ring-2 focus:ring-energy/20"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-energy px-8 py-3.5 text-sm font-bold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-deepblue hover:shadow-glow"
                >
                  <Send className="h-4 w-4" />
                  提交咨询
                </button>
                <p className="text-xs text-steel">
                  * 这是 Demo 表单，提交后不会实际发送数据
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
