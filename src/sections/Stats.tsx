const stats = [
  { value: "20+", label: "年行业经验", sublabel: "Industry Experience" },
  { value: "1000+", label: "成功项目", sublabel: "Completed Projects" },
  { value: "50+", label: "技术专利", sublabel: "Technical Patents" },
  { value: "99.8%", label: "客户满意度", sublabel: "Client Satisfaction" },
];

export default function Stats() {
  return (
    <section className="relative -mt-1 bg-ink py-20">
      <div className="section-shell">
        <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="group rounded-2xl border border-white/10 bg-white/5 p-8 text-center backdrop-blur-sm transition hover:-translate-y-1 hover:border-cyanline/40 hover:bg-white/8"
            >
              <p className="font-[family-name:var(--font-inter)] text-4xl font-black text-cyanline md:text-5xl">
                {stat.value}
              </p>
              <p className="mt-3 text-sm font-semibold text-white/90">
                {stat.label}
              </p>
              <p className="mt-1 text-xs text-white/42">{stat.sublabel}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
