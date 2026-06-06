import { Headphones, Wrench, BookOpen, Truck } from "lucide-react";

const services = [
  {
    icon: Headphones,
    title: "方案咨询",
    titleEn: "Consulting",
    desc: "专业工程师一对一咨询，根据需求定制最优解决方案",
  },
  {
    icon: Wrench,
    title: "安装调试",
    titleEn: "Installation",
    desc: "专业团队现场安装调试，确保设备稳定运行",
  },
  {
    icon: BookOpen,
    title: "技术培训",
    titleEn: "Training",
    desc: "提供操作培训和技术文档，让您的团队快速上手",
  },
  {
    icon: Truck,
    title: "运维管理",
    titleEn: "Maintenance",
    desc: "7×24 小时响应，定期巡检维护，保障设备长期稳定",
  },
];

export default function Service() {
  return (
    <section id="service" className="bg-panel py-28">
      <div className="section-shell">
        <div className="mb-16 text-center">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-energy">
            Service & Support
          </p>
          <h2 className="mt-4 text-3xl font-black text-ink md:text-4xl">
            服务支持
          </h2>
          <div className="mx-auto mt-6 h-1 w-16 rounded-full bg-gradient-to-r from-energy to-cyanline" />
          <p className="mx-auto mt-6 max-w-2xl text-steel">
            从方案咨询到运维管理，我们提供全生命周期的专业服务
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.titleEn}
                className="group rounded-2xl border border-line bg-white p-8 text-center shadow-sm transition hover:-translate-y-2 hover:border-energy/30 hover:shadow-industrial"
              >
                <div className="mx-auto mb-6 grid h-16 w-16 place-items-center rounded-2xl bg-mist transition group-hover:bg-energy group-hover:shadow-glow">
                  <Icon className="h-8 w-8 text-energy transition group-hover:text-white" />
                </div>
                <h3 className="text-lg font-bold text-ink">{service.title}</h3>
                <p className="mt-1 text-xs font-medium uppercase tracking-wider text-steel">
                  {service.titleEn}
                </p>
                <p className="mt-4 text-sm leading-6 text-steel">
                  {service.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
