import { Shield, Cpu, Leaf, Gauge } from "lucide-react";

const techItems = [
  {
    icon: Gauge,
    title: "高效节能",
    titleEn: "High Efficiency",
    desc: "热效率高达 98%，采用冷凝回收技术，年节约燃料成本 20%+",
    color: "from-energy to-cyanline",
  },
  {
    icon: Shield,
    title: "安全可靠",
    titleEn: "Safety First",
    desc: "多重安全保护系统，实时监测压力、温度、水位，确保运行安全",
    color: "from-cyanline to-energy",
  },
  {
    icon: Cpu,
    title: "智能控制",
    titleEn: "Smart Control",
    desc: "物联网远程监控平台，手机 APP 实时查看运行状态，智能预警",
    color: "from-energy to-deepblue",
  },
  {
    icon: Leaf,
    title: "环保达标",
    titleEn: "Eco Friendly",
    desc: "低氮燃烧技术，NOx 排放 < 30mg/m³，符合国家最严排放标准",
    color: "from-deepblue to-energy",
  },
];

export default function Technology() {
  return (
    <section id="technology" className="bg-white py-28">
      <div className="section-shell">
        <div className="mb-16 text-center">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-energy">
            Technology Advantages
          </p>
          <h2 className="mt-4 text-3xl font-black text-ink md:text-4xl">
            技术优势
          </h2>
          <div className="mx-auto mt-6 h-1 w-16 rounded-full bg-gradient-to-r from-energy to-cyanline" />
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {techItems.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.titleEn}
                className="group relative overflow-hidden rounded-2xl border border-line bg-panel p-8 transition hover:-translate-y-2 hover:border-energy/30 hover:shadow-industrial"
              >
                <div
                  className={`mb-6 grid h-14 w-14 place-items-center rounded-xl bg-gradient-to-br ${item.color} shadow-lg`}
                >
                  <Icon className="h-7 w-7 text-white" />
                </div>
                <h3 className="text-lg font-bold text-ink">{item.title}</h3>
                <p className="mt-1 text-xs font-medium uppercase tracking-wider text-steel">
                  {item.titleEn}
                </p>
                <p className="mt-4 text-sm leading-6 text-steel">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
