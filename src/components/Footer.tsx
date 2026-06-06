import { ArrowUpRight } from "lucide-react";

const footerLinks = ["产品方案", "技术优势", "应用场景", "服务支持"];
const serviceLinks = ["方案咨询", "设备选型", "安装调试", "运维管理"];

export default function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="section-shell grid gap-12 py-16 md:grid-cols-[1.3fr_0.7fr_0.7fr]">
        <div>
          <div className="mb-6 flex items-center gap-3">
            <span className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-energy to-cyanline">
              <span className="h-5 w-5 rounded-md border-2 border-white" />
            </span>
            <div>
              <p className="font-[family-name:var(--font-inter)] text-lg font-extrabold tracking-[0.12em]">
                Industrial Boiler Solutions
              </p>
              <p className="text-sm text-white/58">工业锅炉企业官网 Demo</p>
            </div>
          </div>
          <p className="max-w-xl text-sm leading-7 text-white/62">
            本网站为学习与作品集展示 Demo，非真实企业官网。
          </p>
          <p className="mt-8 text-sm text-white/42">Portfolio Project 2026</p>
        </div>

        <div>
          <h3 className="mb-5 text-sm font-bold tracking-[0.2em] text-white/72">
            SITE MAP
          </h3>
          <div className="grid gap-3">
            {footerLinks.map((item) => (
              <a
                key={item}
                href="#products"
                className="group flex items-center gap-2 text-sm text-white/58 transition hover:text-white"
              >
                {item}
                <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition group-hover:opacity-100" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3 className="mb-5 text-sm font-bold tracking-[0.2em] text-white/72">
            SUPPORT
          </h3>
          <div className="grid gap-3">
            {serviceLinks.map((item) => (
              <a
                key={item}
                href="#service"
                className="text-sm text-white/58 transition hover:text-white"
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 py-5">
        <div className="section-shell flex flex-col gap-2 text-xs text-white/42 sm:flex-row sm:items-center sm:justify-between">
          <span>Industrial Boiler Solutions</span>
          <span>Original demo website for portfolio presentation.</span>
        </div>
      </div>
    </footer>
  );
}
