import Image from "next/image";

const applications = [
  {
    name: "食品加工行业",
    nameEn: "Food Processing",
    desc: "蒸汽消毒、加热、干燥，满足食品安全标准",
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&q=80",
    tags: ["蒸汽消毒", "加热干燥", "食品级"],
  },
  {
    name: "医药制造行业",
    nameEn: "Pharmaceutical",
    desc: "洁净蒸汽、灭菌，符合 GMP 标准要求",
    image: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=600&q=80",
    tags: ["GMP 认证", "洁净蒸汽", "精准控温"],
  },
  {
    name: "化工行业",
    nameEn: "Chemical Industry",
    desc: "工艺加热、反应釜供热，耐腐蚀防爆设计",
    image: "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=600&q=80",
    tags: ["耐腐蚀", "防爆设计", "高温供热"],
  },
  {
    name: "纺织印染行业",
    nameEn: "Textile & Dyeing",
    desc: "蒸汽定型、烘干，大蒸汽量连续运行",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=600&q=80",
    tags: ["大蒸汽量", "连续运行", "节能降耗"],
  },
];

export default function Applications() {
  return (
    <section id="applications" className="bg-ink py-28">
      <div className="section-shell">
        <div className="mb-16 text-center">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-cyanline">
            Applications
          </p>
          <h2 className="mt-4 text-3xl font-black text-white md:text-4xl">
            应用场景
          </h2>
          <div className="mx-auto mt-6 h-1 w-16 rounded-full bg-gradient-to-r from-cyanline to-energy" />
          <p className="mx-auto mt-6 max-w-2xl text-white/62">
            我们的锅炉系统广泛应用于多个行业，为不同类型客户提供定制化解决方案
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {applications.map((app) => (
            <div
              key={app.nameEn}
              className="group overflow-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm transition hover:-translate-y-1 hover:border-cyanline/30"
            >
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={app.image}
                  alt={app.name}
                  width={600}
                  height={400}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/80 to-transparent" />
              </div>
              <div className="p-6">
                <h3 className="text-lg font-bold text-white">{app.name}</h3>
                <p className="mt-1 text-xs font-medium uppercase tracking-wider text-cyanline">
                  {app.nameEn}
                </p>
                <p className="mt-3 text-sm leading-6 text-white/62">
                  {app.desc}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {app.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/15 bg-white/8 px-3 py-1 text-xs text-white/72"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
