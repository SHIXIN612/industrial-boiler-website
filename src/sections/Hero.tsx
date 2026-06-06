import Image from "next/image";
import { ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative isolate min-h-[860px] overflow-hidden bg-ink pt-20 text-white"
    >
      <Image
        src="https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=2200&q=85"
        alt="工业能源装备与制造车间"
        fill
        priority
        sizes="100vw"
        className="object-cover opacity-72"
      />
      <div className="absolute inset-0 bg-[linear-gradient(105deg,rgba(8,17,31,0.95)_0%,rgba(8,17,31,0.78)_42%,rgba(8,17,31,0.28)_100%)]" />
      <div className="industrial-grid absolute inset-0 opacity-50" />
      <div className="absolute left-1/2 top-36 h-80 w-80 rounded-full bg-cyanline/20 blur-[110px]" />
      <div className="absolute bottom-0 left-0 right-0 h-44 bg-gradient-to-t from-ink to-transparent" />

      <div className="section-shell relative z-10 flex min-h-[780px] flex-col justify-center pb-12">
        <div className="max-w-4xl fade-up">
          <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-white/18 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-cyanline backdrop-blur-md">
            Smart Thermal Energy Systems
          </div>
          <h1 className="text-balance text-4xl font-black leading-[1.08] tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
            高效节能工业锅炉与低氮燃烧解决方案
          </h1>
          <p className="mt-7 max-w-3xl text-base leading-8 text-white/72 md:text-xl">
            为工业园区、酒店、医院、学校及制造业客户提供安全、节能、环保、智能的一体化锅炉系统解决方案。
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <a
              href="#products"
              className="group inline-flex items-center justify-center gap-3 rounded-full bg-cyanline px-7 py-4 text-sm font-bold text-ink shadow-glow transition hover:-translate-y-1 hover:bg-white"
            >
              查看产品方案
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-full border border-white/22 bg-white/10 px-7 py-4 text-sm font-bold text-white backdrop-blur-md transition hover:-translate-y-1 hover:bg-white hover:text-ink"
            >
              联系商务顾问
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
