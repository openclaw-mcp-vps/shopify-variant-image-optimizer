export default function Home() {
  const faqs = [
    {
      q: 'How does the image optimizer connect to my Shopify store?',
      a: 'You install our Shopify app via OAuth. We use the Admin API and webhooks to read your product images and push optimized variant orders back automatically.'
    },
    {
      q: 'How does A/B testing work for variant images?',
      a: 'We rotate image sequences across visitor sessions, measure add-to-cart and purchase rates via Shopify Analytics, and automatically promote the winning sequence after statistical significance is reached.'
    },
    {
      q: 'Is my store data safe?',
      a: 'We request read-only access to products and analytics. No customer PII is stored. All data is encrypted in transit and at rest, and you can revoke access at any time.'
    }
  ]

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-16 text-center">
        <span className="inline-block mb-4 px-3 py-1 rounded-full bg-[#161b22] border border-[#30363d] text-xs text-[#58a6ff] uppercase tracking-widest">
          Shopify Image Optimization
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Auto-optimize product variant images{' '}
          <span className="text-[#58a6ff]">for conversion</span>
        </h1>
        <p className="text-lg text-[#8b949e] mb-8 max-w-xl mx-auto">
          Connect your Shopify store, let AI analyze your variant images, run A/B tests on image sequences, and watch conversion rates climb — on autopilot.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold px-8 py-3 rounded-lg transition-colors text-base"
        >
          Start optimizing — $15/mo
        </a>
        <p className="mt-3 text-xs text-[#6e7681]">Cancel anytime. No credit card required to try.</p>

        <div className="mt-14 grid grid-cols-3 gap-6 text-center">
          {[['AI Image Analysis', 'Computer vision scores every variant image for quality and relevance'],
            ['A/B Test Sequences', 'Rotate image orders across sessions and find the highest-converting lineup'],
            ['Conversion Tracking', 'Tie image changes directly to add-to-cart and purchase metrics']
          ].map(([title, desc]) => (
            <div key={title} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5 text-left">
              <p className="font-semibold text-white text-sm mb-1">{title}</p>
              <p className="text-xs text-[#8b949e] leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-16">
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8 text-center shadow-lg">
          <p className="text-xs uppercase tracking-widest text-[#58a6ff] mb-2">Pro Plan</p>
          <p className="text-5xl font-bold text-white mb-1">$15</p>
          <p className="text-sm text-[#8b949e] mb-6">per month</p>
          <ul className="text-sm text-[#c9d1d9] space-y-2 mb-8 text-left">
            {['Unlimited products & variants','AI image quality scoring','Automated A/B test rotation','Conversion impact dashboard','Shopify webhook sync','Email support'].map(f => (
              <li key={f} className="flex items-center gap-2">
                <span className="text-[#58a6ff] font-bold">✓</span>{f}
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold py-3 rounded-lg transition-colors"
          >
            Get started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently asked questions</h2>
        <div className="space-y-4">
          {faqs.map(({ q, a }) => (
            <div key={q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
              <p className="font-semibold text-white mb-2">{q}</p>
              <p className="text-sm text-[#8b949e] leading-relaxed">{a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center pb-8 text-xs text-[#6e7681]">
        © {new Date().getFullYear()} Shopify Variant Image Optimizer. All rights reserved.
      </footer>
    </main>
  )
}
