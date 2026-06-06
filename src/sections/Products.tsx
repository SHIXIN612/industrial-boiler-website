import { ArrowRight } from "lucide-react";
import Image from "next/image";

const products = [
  {
    name: "燃气锅炉",
    nameEn: "Gas Boiler",
    desc: "高效清洁，广泛应用于食品、医药行业，热效率高达 98%",
    image: "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=600&q=80",
  },
  {
    name: "燃油锅炉",
    nameEn: "Oil Boiler",
    desc: "稳定可靠，适合偏远地区使用，运行成本低",
    image: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=600&q=80",
  },
  {
    name: "电加热锅炉",
    nameEn: "Electric Boiler",
    desc: "零排放，适用于环保要求高的场所，智能控温",
    image: "https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?w=600&q=80",
  },
  {
    name: "生物质锅炉",
    nameEn: "Biomass Boiler",
    desc: "绿色环保，利用可再生资源，碳中和首选",
    image: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=600&q=80",
  },
  {
    name: "余热回收锅炉",
    nameEn: "Waste Heat Recovery",
    desc: "节能降耗，提升能源利用率，降低运营成本",
    image: "https://images.unsplash.com/photo-1466611653911-95081537e5b7?w=600&q=80",
  },
  {
    name: "智能控制系统",
    nameEn: "Smart Control System",
    desc: "物联网远程监控，智能运维，数据驱动决策",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=600&q=80",
  },
];

export default function Products() {
  return (
    <section id="products" className="bg-panel py-28">
      <div className="section-shell">
        <div className="mb-16 text-center">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-energy">
            Products & Solutions
          </p>
          <h2 className="mt-4 text-3xl font-black text-ink md:text-4xl">
            产品方案
          </h2>
          <div className="mx-auto mt-6 h-1 w-16 rounded-full bg-gradient-to-r from-energy to-cyanline" />
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <div
              key={product.nameEn}
              className="group overflow-hidden rounded-2xl border border-line bg-white shadow-md transition hover:-translate-y-2 hover:shadow-industrial"
            >
              <div className="relative h-52 overflow-hidden">
                <Image
                  src={product.image}
                  alt={product.name}
                  width={600}
                  height={400}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                />
              </div>
              <div className="p-6">
                <h3 className="text-lg font-bold text-ink">{product.name}</h3>
                <p className="mt-1 text-xs font-medium uppercase tracking-wider text-steel">
                  {product.nameEn}
                </p>
                <p className="mt-3 text-sm leading-6 text-steel">
                  {product.desc}
                </p>
                <div className="mt-4 flex items-center gap-2 text-sm font-semibold text-energy opacity-0 transition group-hover:opacity-100">
                  了解详情
                  <ArrowRight className="h-4 w-4" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
