// app/page.tsx
// 这是可直接放进 Next.js 项目的首页代码

const products = [
  {
    name: "ChatGPT Plus",
    subtitle: "个人高频使用首选",
    price: "¥140/月",
    original: "¥200",
    badge: "爆款推荐",
    description: "适合日常问答、学习、写作、翻译、内容整理等高频场景。",
    points: ["稳定开通", "适合个人用户", "售后支持"],
    cta: "立即购买 ChatGPT Plus",
    hot: true,
  },
  {
    name: "ChatGPT Business",
    subtitle: "团队协作与办公效率",
    price: "¥160/月",
    original: "¥260",
    badge: "团队版",
    description: "适合小团队、工作室、协作办公与企业日常 AI 提效场景。",
    points: ["团队办公", "更适合协作", "客服对接"],
    cta: "立即购买 Business",
    hot: false,
  },
  {
    name: "Gemini",
    subtitle: "高性价比长期使用",
    price: "¥210/年",
    original: "¥399",
    badge: "高性价比",
    description: "适合轻中度用户、长期使用需求与追求低成本的入门用户。",
    points: ["按年更划算", "长期使用", "稳定供应"],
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

const highlights = [
  "打开网页即可下单",
  "微信客服人工承接",
  "后续引导进入小程序",
  "适合做私域沉淀与复购",
];

const steps = [
  {
    title: "选产品",
    desc: "用户进入网站后，直接选择需要的 AI 会员产品。",
  },
  {
    title: "立即下单",
    desc: "点击购买按钮，进入下单或支付流程。",
  },
  {
    title: "添加客服",
    desc: "支付成功后自动提示添加微信 flypig513 进行确认。",
  },
  {
    title: "进入小程序",
    desc: "后续通过你的小程序查看订单、售后与复购。",
  },
];

const faqs = [
  {
    q: "多久可以处理？",
    a: "一般下单后 5 到 30 分钟内安排处理，高峰期会有客服说明。",
  },
  {
    q: "买完后怎么联系你？",
    a: "页面底部、按钮区域和下单引导都会提示添加微信：flypig513。",
  },
  {
    q: "小程序什么时候接入？",
    a: "现在页面已经预留了引导区，等你给我二维码后就能直接加进去。",
  },
  {
    q: "这个页面之后能接支付吗？",
    a: "可以，下一步就能把按钮改成真实下单与支付流程。",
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

function ProductCard({
  item,
}: {
  item: {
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
}) {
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
            href="#wechat"
            className="inline-flex items-center justify-center rounded-2xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
          >
            先加客服咨询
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
            <a href="#products" className="hover:text-white">产品价格</a>
            <a href="#how" className="hover:text-white">下单流程</a>
            <a href="#faq" className="hover:text-white">常见问题</a>
            <a href="#wechat" className="hover:text-white">联系客服</a>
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
              这是你的正式成交页雏形：用户访问域名后就能看到产品、价格、购买按钮与客服联系方式。
              后续再接入支付和小程序二维码，就能形成完整成交闭环。
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#products"
                className="rounded-2xl bg-white px-6 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-white/10"
              >
                查看全部产品并下单
              </a>
              <a
                href="#wechat"
                className="rounded-2xl border border-white/10 bg-white/5 px-6 py-3 text-sm font-semibold text-white backdrop-blur hover:bg-white/10"
              >
                添加客服微信 flypig513
              </a>
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:max-w-2xl">
              {highlights.map((item) => (
                <div key={item} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-200">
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
                    <div className="text-sm text-slate-400">成交页核心引导</div>
                    <div className="mt-1 text-2xl font-semibold text-white">付款后引导进入私域</div>
                  </div>
                  <div className="rounded-full bg-emerald-400/15 px-3 py-1 text-sm text-emerald-300">
                    当前可先人工承接
                  </div>
                </div>

                <div className="mt-5 space-y-3 rounded-2xl bg-slate-800/70 p-4 text-sm text-slate-300">
                  <div className="flex items-center justify-between">
                    <span>品牌名</span>
                    <span className="font-medium text-white">AI together</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>客服微信</span>
                    <span className="font-medium text-white">flypig513</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>成交模式</span>
                    <span className="font-medium text-white">网页下单 → 小程序承接</span>
                  </div>
                </div>

                <div className="mt-5 rounded-2xl border border-cyan-400/20 bg-cyan-400/10 p-4">
                  <div className="text-sm text-cyan-200">下一步接入</div>
                  <div className="mt-1 text-lg font-semibold text-white">支付按钮、成功页、小程序二维码</div>
                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    <a
                      href="#order"
                      className="inline-flex items-center justify-center rounded-xl bg-white px-4 py-2 text-sm font-semibold text-slate-950"
                    >
                      继续做下单页
                    </a>
                    <a
                      href="#wechat"
                      className="inline-flex items-center justify-center rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-sm text-white"
                    >
                      先联系客服承接
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="products" className="mx-auto max-w-7xl px-6 py-18 lg:px-10">
        <SectionTitle
          eyebrow="产品与价格"
          title="直接展示真实产品，用户进站就能选"
          desc="这一屏就是成交页最核心的部分。产品、价格、立即购买按钮都已经放进去了，后面只需要把按钮接到真实下单流程即可。"
        />

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {products.map((item) => (
            <ProductCard key={item.name} item={item} />
          ))}
        </div>
      </section>

      <section id="order" className="border-y border-white/10 bg-white/[0.03]">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-18 lg:grid-cols-[1fr_0.95fr] lg:px-10">
          <div>
            <SectionTitle
              eyebrow="下单动作"
              title="现在就可以把这里做成真实下单入口"
              desc="当前阶段建议先把按钮做成表单或联系客服承接；下一阶段再接支付，形成真正的网站订单流。"
            />

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-5">
                <div className="text-lg font-semibold text-white">方案一：先人工承接</div>
                <p className="mt-3 text-sm leading-6 text-slate-300">
                  用户点击购买后，跳到客服说明区，先加微信成交。最快上线，最适合现在先验证流量和转化。
                </p>
              </div>
              <div className="rounded-3xl border border-cyan-400/20 bg-cyan-400/10 p-5">
                <div className="text-lg font-semibold text-white">方案二：下一步接支付</div>
                <p className="mt-3 text-sm leading-6 text-slate-300">
                  点击购买后创建订单，发起支付，支付成功后再引导进入你的小程序。
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-[30px] border border-white/10 bg-slate-900/80 p-6">
            <div className="text-sm uppercase tracking-[0.2em] text-cyan-300">下单引导示例</div>
            <h3 className="mt-3 text-2xl font-bold">立即购买 / 提交订单</h3>
            <p className="mt-3 text-sm leading-6 text-slate-300">
              这块可以继续扩展成真实表单页，填写产品、联系方式、备注需求，或者直接接支付。
            </p>

            <div className="mt-6 space-y-3">
              <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-300">
                选择产品：ChatGPT Plus / Business / Gemini / Claude
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-300">
                联系方式：后续可接手机号、微信号或邮箱
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-300">
                支付方式：下一步可对接微信支付
              </div>
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <a
                href="#wechat"
                className="inline-flex items-center justify-center rounded-2xl bg-white px-5 py-3 text-sm font-semibold text-slate-950"
              >
                先走微信成交
              </a>
              <button className="rounded-2xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-white">
                预留支付按钮
              </button>
            </div>
          </div>
        </div>
      </section>

      <section id="how" className="mx-auto max-w-7xl px-6 py-18 lg:px-10">
        <SectionTitle
          eyebrow="成交流程"
          title="用户从打开网站到进入私域，只需要 4 步"
          desc="你要的核心不是一个普通展示站，而是一个能完成转化和导流的成交漏斗。"
        />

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

      <section id="wechat" className="mx-auto max-w-7xl px-6 py-18 lg:px-10">
        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-[32px] border border-cyan-400/20 bg-gradient-to-br from-cyan-400/10 to-slate-900 p-7">
            <div className="text-sm uppercase tracking-[0.2em] text-cyan-200">客服承接区</div>
            <h2 className="mt-3 text-3xl font-bold">先把微信成交链路跑通</h2>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-300">
              在真实网站上线初期，建议所有购买按钮都能引导到这个区域。这样你可以先看用户点击和咨询情况，再决定正式支付接入的优先级。
            </p>

            <div className="mt-6 rounded-3xl border border-white/10 bg-black/20 p-5">
              <div className="text-sm text-slate-400">客服微信</div>
              <div className="mt-2 text-3xl font-bold text-white">flypig513</div>
              <div className="mt-3 text-sm text-slate-300">
                正式版这里可以加“一键复制微信号”按钮，也可以加你的企业微信二维码。
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <button className="rounded-2xl bg-white px-5 py-3 text-sm font-semibold text-slate-950">
                复制微信号（后续接功能）
              </button>
              <button className="rounded-2xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-white">
                预留小程序二维码位置
              </button>
            </div>
          </div>

          <div className="rounded-[32px] border border-white/10 bg-white/[0.04] p-7">
            <div className="text-sm uppercase tracking-[0.2em] text-slate-400">正式站下一步</div>
            <h3 className="mt-3 text-2xl font-bold">这几个功能再补上，就是真网站了</h3>
            <div className="mt-6 space-y-3 text-sm text-slate-300">
              <div className="rounded-2xl border border-white/10 bg-black/20 px-4 py-3">1. 接入你的真实域名</div>
              <div className="rounded-2xl border border-white/10 bg-black/20 px-4 py-3">2. 把当前页面部署到线上</div>
              <div className="rounded-2xl border border-white/10 bg-black/20 px-4 py-3">3. 给购买按钮接表单或支付</div>
              <div className="rounded-2xl border border-white/10 bg-black/20 px-4 py-3">4. 加入支付成功页</div>
              <div className="rounded-2xl border border-white/10 bg-black/20 px-4 py-3">5. 补上小程序二维码与订单引导</div>
            </div>
          </div>
        </div>
      </section>

      <section id="faq" className="mx-auto max-w-7xl px-6 pb-20 lg:px-10">
        <div className="grid gap-8 lg:grid-cols-[1fr_0.92fr]">
          <div>
            <SectionTitle
              eyebrow="常见问题"
              title="把用户最关心的问题提前讲清楚，更容易成交"
              desc="成交页不是只要好看，还要能消除疑虑。FAQ 是很关键的转化模块。"
            />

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
            <div className="text-sm uppercase tracking-[0.2em] text-cyan-300">现在最该做的事</div>
            <h3 className="mt-3 text-3xl font-bold">把它部署成真实可访问的网站</h3>
            <p className="mt-4 text-sm leading-7 text-slate-300">
              当前这个页面已经接近真实落地页了。下一步不是再改文案，而是把它变成一个能通过域名访问的网站。
            </p>

            <div className="mt-6 space-y-3 text-sm text-slate-300">
              <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">部署到 Vercel 或 Netlify</div>
              <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">绑定你的域名</div>
              <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">先把购买按钮接到微信承接</div>
              <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">后续再接真实支付和小程序</div>
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <button className="rounded-2xl bg-white px-5 py-3 text-sm font-semibold text-slate-950">
                继续做部署版
              </button>
              <button className="rounded-2xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-white">
                下一步接支付
              </button>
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
          <div className="text-slate-500">当前版本：真实成交页 Demo / 下一步可直接部署上线</div>
        </div>
      </footer>
    </div>
  );
}
