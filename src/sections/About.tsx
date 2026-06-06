import Image from "next/image";
import { CheckCircle } from "lucide-react";

const highlights = [
  "20 年工业锅炉研发与制造经验",
  "通过 ISO 9001 / ISO 14001 认证",
  "全国 30+ 服务网点，24 小时响应",
  "累计服务 1000+ 工业客户",
];

export default function About() {
  return (
    <section id="about" className="bg-white py-28">
      <div className="section-shell">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <div className="relative">
            <div className="overflow-hidden rounded-3xl shadow-industrial">
              <Image
                src="https://images.unsplash.com/photo-1565043666747-69f6646db940?w=800&q=80"
                alt="工业锅炉制造车间"
                width={800}
                height={600}
                className="h-[420px] w-full object-cover transition duration-700 hover:scale-105 lg:h-[520px]"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 rounded-2xl bg-energy px-6 py-4 shadow-glow">
              <p className="font-[family-name:var(--font-inter)] text-2xl font-black text-white">
                20+
              </p>
              <p className="text-xs text-white/80">Years Experience</p>
            </div>
          </div>

          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-energy">
              About Us
            </p>
            <h2 className="mt-4 text-3xl font-black leading-tight text-ink md:text-4xl">
              专注工业热能
              <br />
              <span className="text-energy">智能解决方案</span>
            </h2>
            <div className="mt-6 h-1 w-16 rounded-full bg-gradient-to-r from-energy to-cyanline" />
            <p className="mt-8 leading-8 text-steel">
              Industrial Boiler Solutions 成立于 2004 年，是一家集锅炉研发、
              制造、销售与服务于一体的综合性企业。我们致力于为客户提供高效、
              节能、环保的工业锅炉系统解决方案，产品广泛应用于食品加工、
              医药制造、化工、纺织等行业。
            </p>
            <div className="mt-8 grid gap-4">
              {highlights.map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 flex-shrink-0 text-energy" />
                  <span className="text-sm font-medium text-graphite">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
