// app/page.tsx
// 这是可直接放进 Next.js 项目的首页代码

type Product = {
  name: string;
  subtitle: string;
  price: string;
  original: string;
  badge: string;
  description: string;
  points: string[];
  cta: string;
  hot: boolean;
};

type Step = {
  title: string;
  desc: string;
};

type FAQ = {
  q: string;
  a: string;
};

const products: Product[] = [
  {
    name: "ChatGPT Business",
    subtitle: "邀请制，更稳更快",
    price: "¥160/月",
    original: "¥260",
    badge: "爆款推荐",
    description:
      "Business 为邀请制开通，不影响你的个人账户，安全性更高，整体性能更高、速度更快，十分推荐优先使用。",
    points: ["不影响个人账户", "邀请制开通", "性能更高速度更快"],
    cta: "立即购买 Business",
    hot: true,
  },
  {
    name: "ChatGPT Plus",
    subtitle: "个人高频使用首选",
    price: "¥140/月",
    original: "¥200",
    badge: "热门选择",
    description:
      "适合日常问答、学习、写作、翻译、内容整理等高频场景。默认提供全新账号，更适合重视账号安全和历史记录隔离的用户。",
    points: ["提供全新账号", "不建议直充自己账号", "售后支持"],
    cta: "立即购买 ChatGPT Plus",
    hot: false,
  },
  {
    name: "Gemini Business",
    subtitle: "功能更全，按月开通",
    price: "¥100/月",
    original: "¥210",
    badge: "高性价比",
    description:
      "Gemini Business 模式，支持 Gemini 3 Pro (Preview)、2.5 Pro、2.5 Flash、Nano Banana Pro 等功能，适合长期高频使用。",
    points: ["Gemini 3 Pro (Preview)", "2.5 Pro & 2.5 Flash", "Nano Banana Pro"],
    cta: "立即购买 Gemini",
    hot: false,
  },
  {
    name: "Claude Pro",
    subtitle: "写作与长文本强项",
    price: "¥500/月",
    original: "¥700",
    badge: "高端需求",
    description: "适合重度写作、长文分析、深度问答、代码辅助与创作场景。",
    points: ["长文本强", "适合创作", "高端用户常选"],
    cta: "立即购买 Claude",
    hot: false,
  },
];

const highlights: string[] = [
  "打开网页即可扫码付款",
  "付款后联系客服完成充值",
  "重点推荐 ChatGPT Business",
  "页面现在即可直接成交",
];

const steps: Step[] = [
  {
    title: "选产品",
    desc: "进入网站后直接选择需要的会员产品，优先推荐 ChatGPT Business。",
  },
  {
    title: "扫码支付",
    desc: "使用页面里的微信收款码直接付款，支付流程更直接。",
  },
  {
    title: "联系微信",
    desc: "付款后按页面提示联系微信 flypig513，并发送付款截图。",
  },
  {
    title: "完成充值",
    desc: "确认付款和产品信息后，我们会尽快为你完成充值。",
  },
];

const faqs: FAQ[] = [
  {
    q: "多久可以处理？",
    a: "一般下单后 5 到 30 分钟内安排处理，高峰期会有客服说明。",
  },
  {
    q: "ChatGPT Plus 为什么默认提供新账号？",
    a: "由于充值 Plus 存在一定风险，为了尽量保护你主账号中宝贵的历史信息和使用记录，我们默认提供全新账号，因此不推荐直接充值到你自己的主账号。",
  },
  {
    q: "ChatGPT Business 有什么优势？",
    a: "Business 为邀请制开通，不影响个人账户，安全性更高，整体性能和速度表现也更好，更推荐长期使用用户优先选择。",
  },
  {
    q: "退款与售后怎么处理？",
    a: "因数字服务一经开通即产生实际成本，非账号问题、非服务异常情况通常不支持退款；如遇账号异常或被封，我们会先协助处理，若确认无法继续使用，将扣除 20 元服务费后按未使用天数进行退款。若未成功开通或超过承诺时间未处理，也支持联系客服退款或重新交付。",
  },
  {
    q: "支付后怎么完成充值？",
    a: "用户扫码支付后，请联系微信 flypig513，发送付款截图与购买产品信息，我们会尽快完成充值。",
  },
];

function SectionTitle({
  eyebrow,
  title,
  desc,
}: {
  eyebrow: string;
  title: string;
  desc?: string;
}) {
  return (
    <div className="max-w-2xl">
      <p className="text-sm font-medium uppercase tracking-[0.22em] text-cyan-300/90">{eyebrow}</p>
      <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">{title}</h2>
      {desc ? <p className="mt-4 text-base leading-7 text-slate-300">{desc}</p> : null}
    </div>
  );
}

function ProductCard({ item }: { item: Product }) {
  return (
    <div
      className={`group relative overflow-hidden rounded-3xl border p-6 transition duration-300 hover:-translate-y-1 ${
        item.hot
          ? "border-cyan-400/40 bg-gradient-to-b from-cyan-400/15 to-slate-900 shadow-2xl shadow-cyan-950/30"
          : "border-white/10 bg-white/[0.04] hover:border-white/20"
      }`}
    >
      <div className="absolute inset-0 opacity-0 transition group-hover:opacity-100">
        <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-cyan-400/10 blur-2xl" />
      </div>

      <div className="relative">
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="inline-flex rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300">
              {item.badge}
            </div>
            <h3 className="mt-4 text-2xl font-semibold text-white">{item.name}</h3>
            <p className="mt-2 text-sm text-slate-400">{item.subtitle}</p>
          </div>
          {item.hot ? (
            <div className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-slate-950">
              热销
            </div>
          ) : null}
        </div>

        <p className="mt-5 text-sm leading-6 text-slate-300">{item.description}</p>

        <div className="mt-6 flex items-end gap-3">
          <span className="text-4xl font-bold text-white">{item.price}</span>
          <span className="pb-1 text-sm text-slate-500 line-through">{item.original}</span>
        </div>

        <div className="mt-6 space-y-2">
          {item.points.map((point) => (
            <div key={point} className="rounded-2xl bg-black/20 px-4 py-3 text-sm text-slate-200">
              ✓ {point}
            </div>
          ))}
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <a
            href="#order"
            className="inline-flex items-center justify-center rounded-2xl bg-white px-5 py-3 text-sm font-semibold text-slate-950 transition hover:scale-[1.01]"
          >
            {item.cta}
          </a>
          <a
            href="#order"
            className="inline-flex items-center justify-center rounded-2xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
          >
            扫码付款
          </a>
        </div>
      </div>
    </div>
  );
}

export default function AiMembershipDemoPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <header className="sticky top-0 z-40 border-b border-white/10 bg-slate-950/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-10">
          <div>
            <div className="text-xl font-bold tracking-tight">AI together</div>
            <div className="text-xs text-slate-400">AI 会员优惠汇总站</div>
          </div>

          <div className="hidden items-center gap-6 text-sm text-slate-300 md:flex">
            <a href="#products" className="hover:text-white">
              产品价格
            </a>
            <a href="#order" className="hover:text-white">
              立即付款
            </a>
            <a href="#how" className="hover:text-white">
              充值流程
            </a>
            <a href="#faq" className="hover:text-white">
              购买须知
            </a>
          </div>

          <a
            href="#order"
            className="rounded-2xl bg-white px-4 py-2 text-sm font-semibold text-slate-950"
          >
            立即下单
          </a>
        </div>
      </header>

      <section className="relative overflow-hidden border-b border-white/10 bg-gradient-to-br from-slate-950 via-slate-900 to-cyan-950/60">
        <div className="absolute inset-0">
          <div className="absolute left-8 top-12 h-56 w-56 rounded-full bg-cyan-500/15 blur-3xl" />
          <div className="absolute right-0 top-8 h-72 w-72 rounded-full bg-fuchsia-500/10 blur-3xl" />
          <div className="absolute bottom-0 left-1/3 h-40 w-40 rounded-full bg-white/5 blur-3xl" />
        </div>

        <div className="relative mx-auto grid max-w-7xl gap-12 px-6 py-16 lg:grid-cols-[1.15fr_0.85fr] lg:px-10 lg:py-24">
          <div className="flex flex-col justify-center">
            <div className="mb-4 inline-flex w-fit rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-1 text-sm text-cyan-200">
              AI together · 热门 AI 会员优惠开通
            </div>

            <h1 className="max-w-3xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              打开网页直接下单，
              <span className="bg-gradient-to-r from-cyan-300 to-white bg-clip-text text-transparent">
                快速开通 ChatGPT、Claude、Gemini
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
              ChatGPT、Claude、Gemini 热门会员优惠开通。支持微信扫码付款，付款后联系客服即可快速处理。
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#products"
                className="rounded-2xl bg-white px-6 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-white/10"
              >
                查看全部产品并下单
              </a>
              <a
                href="#order"
                className="rounded-2xl border border-white/10 bg-white/5 px-6 py-3 text-sm font-semibold text-white backdrop-blur hover:bg-white/10"
              >
                立即扫码付款
              </a>
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:max-w-2xl">
              {highlights.map((item) => (
                <div
                  key={item}
                  className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-200"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center">
            <div className="w-full rounded-[30px] border border-white/10 bg-white/5 p-5 shadow-2xl shadow-cyan-950/30 backdrop-blur-xl">
              <div className="rounded-[24px] border border-white/10 bg-slate-900/80 p-5">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <div className="text-sm text-slate-400">热卖推荐</div>
                    <div className="mt-1 text-2xl font-semibold text-white">ChatGPT Business</div>
                  </div>
                  <div className="rounded-full bg-emerald-400/15 px-3 py-1 text-sm text-emerald-300">
                    当前主推
                  </div>
                </div>

                <div className="mt-5 space-y-3 rounded-2xl bg-slate-800/70 p-4 text-sm text-slate-300">
                  <div className="flex items-center justify-between">
                    <span>价格</span>
                    <span className="font-medium text-white">¥160/月</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>模式</span>
                    <span className="font-medium text-white">邀请制开通</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>特点</span>
                    <span className="font-medium text-white">更稳更快，不影响个人账户</span>
                  </div>
                </div>

                <div className="mt-5 rounded-2xl border border-cyan-400/20 bg-cyan-400/10 p-4">
                  <div className="text-sm text-cyan-200">推荐开通</div>
                  <div className="mt-1 text-lg font-semibold text-white">
                    扫码付款后，联系客服即可完成充值
                  </div>
                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    <a
                      href="#order"
                      className="inline-flex items-center justify-center rounded-xl bg-white px-4 py-2 text-sm font-semibold text-slate-950"
                    >
                      立即付款
                    </a>
                    <a
                      href="#faq"
                      className="inline-flex items-center justify-center rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-sm text-white"
                    >
                      查看购买须知
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="products" className="mx-auto max-w-7xl px-6 py-18 lg:px-10">
        <SectionTitle eyebrow="产品与价格" title="热门 AI 会员，按需选择开通" />

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {products.map((item) => (
            <ProductCard key={item.name} item={item} />
          ))}
        </div>
      </section>

      <section id="order" className="border-y border-white/10 bg-white/[0.03]">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-18 lg:grid-cols-[1fr_0.95fr] lg:px-10">
          <div>
            <SectionTitle eyebrow="立即开通" title="扫码支付后，联系客服完成充值" />

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl border border-cyan-400/20 bg-cyan-400/10 p-5">
                <div className="text-lg font-semibold text-white">直接扫码付款</div>
                <p className="mt-3 text-sm leading-6 text-slate-300">
                  用户选择产品后，直接扫码支付即可，无需额外跳转，流程更短更容易成交。
                </p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-5">
                <div className="text-lg font-semibold text-white">付款后联系客服</div>
                <p className="mt-3 text-sm leading-6 text-slate-300">
                  付款完成后按页面提示联系微信 flypig513，发送付款截图与购买产品信息，即可完成充值。
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-[30px] border border-white/10 bg-slate-900/80 p-6">
            <div className="text-sm uppercase tracking-[0.2em] text-cyan-300">微信付款</div>
            <h3 className="mt-3 text-2xl font-bold">扫码付款后联系客服完成充值</h3>
            <p className="mt-3 text-sm leading-6 text-slate-300">
              扫码完成付款后，添加微信 flypig513，发送付款截图和购买产品名称即可安排处理。
            </p>

            <div className="mt-6 overflow-hidden rounded-3xl border border-white/10 bg-white p-4 text-slate-900">
              <img
                src="/wechat-pay.jpg"
                alt="微信支付收款码"
                className="h-auto w-full rounded-2xl object-cover"
              />
            </div>

            <div className="mt-6 space-y-3">
              <div className="rounded-2xl border border-cyan-400/20 bg-cyan-400/10 px-4 py-3 text-sm text-slate-100">
                支付成功后，请立即联系微信：flypig513
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-300">
                联系时请发送：付款截图 + 购买产品名称
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-300">
                处理时效：一般 5-30 分钟内安排
              </div>
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <button className="rounded-2xl bg-white px-5 py-3 text-sm font-semibold text-slate-950">
                已付款，联系微信 flypig513
              </button>
              <button className="rounded-2xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-white">
                保存收款码并付款
              </button>
            </div>
          </div>
        </div>
      </section>

      <section id="how" className="mx-auto max-w-7xl px-6 py-18 lg:px-10">
        <SectionTitle eyebrow="开通流程" title="4 步完成开通" />

        <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {steps.map((step, index) => (
            <div key={step.title} className="rounded-3xl border border-white/10 bg-white/[0.04] p-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-lg font-bold text-slate-950">
                {index + 1}
              </div>
              <div className="mt-5 text-xl font-semibold text-white">{step.title}</div>
              <p className="mt-3 text-sm leading-6 text-slate-300">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-18 lg:px-10">
        <div className="rounded-[32px] border border-amber-400/20 bg-amber-400/10 p-7">
          <div className="text-sm uppercase tracking-[0.2em] text-amber-200">购买须知与退款说明</div>
          <h2 className="mt-3 text-3xl font-bold">购买须知与退款说明</h2>
          <div className="mt-6 grid gap-4 lg:grid-cols-2">
            <div className="rounded-3xl border border-white/10 bg-black/20 p-5 text-sm leading-7 text-slate-200">
              由于本产品属于数字服务，一经成功开通即会产生实际服务成本，因此在账号正常、服务正常的情况下，非账号问题、非服务异常情况通常不支持退款。我们会在购买前尽量把产品模式、使用方式和注意事项说明清楚，帮助你判断是否适合再下单。
            </div>
            <div className="rounded-3xl border border-white/10 bg-black/20 p-5 text-sm leading-7 text-slate-200">
              如在正常使用过程中出现账号异常、被封或无法继续使用的情况，我们会先协助处理；若确认无法继续使用，将扣除 20 元服务费后按未使用天数进行退款。如未成功开通，或超过承诺时间仍未处理，也支持联系客服退款或重新交付。
            </div>
          </div>
        </div>
      </section>

      <section id="faq" className="mx-auto max-w-7xl px-6 pb-20 lg:px-10">
        <div className="grid gap-8 lg:grid-cols-[1fr_0.92fr]">
          <div>
            <SectionTitle eyebrow="常见问题" title="购买前你可能关心这些" />

            <div className="mt-8 space-y-4">
              {faqs.map((item) => (
                <div key={item.q} className="rounded-3xl border border-white/10 bg-white/[0.04] p-5">
                  <div className="text-lg font-semibold text-white">{item.q}</div>
                  <div className="mt-2 text-sm leading-7 text-slate-300">{item.a}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[32px] border border-white/10 bg-slate-900/80 p-7">
            <div className="text-sm uppercase tracking-[0.2em] text-cyan-300">付款后须知</div>
            <h3 className="mt-3 text-3xl font-bold">付款后按提示联系微信即可</h3>
            <p className="mt-4 text-sm leading-7 text-slate-300">
              付款后请尽快联系微信 flypig513，并发送付款截图和购买产品名称，我们会按顺序尽快处理。
            </p>

            <div className="mt-6 space-y-3 text-sm text-slate-300">
              <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                1. 扫码完成付款
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                2. 添加微信 flypig513
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                3. 发送付款截图和产品名称
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                4. 等待 5-30 分钟内处理
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 bg-slate-950">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-8 text-sm text-slate-400 lg:flex-row lg:items-center lg:justify-between lg:px-10">
          <div>
            <div className="font-semibold text-white">AI together</div>
            <div className="mt-1">AI 会员优惠汇总站 · 客服微信：flypig513</div>
          </div>
          <div className="text-slate-500">支持微信扫码付款 · 付款后联系客服处理</div>
        </div>
      </footer>
    </div>
  );
}
