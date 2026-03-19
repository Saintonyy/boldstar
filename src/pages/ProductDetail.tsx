import NeomorphButton from '../components/NeomorphButton';

export default function ProductDetail() {
  const symbolName = "SYMBOL_NAME"; // Configurable symbol

  return (
    <main className="pt-24 pb-32 px-6 max-w-7xl mx-auto">
      {/* Hero Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Image Showcase (Asymmetric Offset) */}
        <div className="lg:col-span-7 relative">
          <div className="aspect-square neomorph-recessed bg-surface rounded-2xl flex items-center justify-center overflow-hidden">
            <img className="w-4/5 h-auto mix-blend-multiply transition-transform duration-500 hover:scale-105" alt="Technical industrial jacket on transparent background" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBU8gLEgENn0F6Qe98phkeI_aW9zlrLfDax7DsBNSQ1C8j4JWGylEI6LhFJeSgh4OZ2GABJMS1yiWQC2XAiNTZG906sD-CbfXwgkmqQZpBazn_5XxiD3NZH-kXfXRJKu9b9eZkPt0IfCnHP2GpbUJlNVQ49wG-ECA4zrUCQP4DZqzzYfWtAxyZa1Dr2qtm9YE1k9hVZaVz_IugXaDMmwjZSeIxhaIgZB9DayhfVpE1-FovgY-RNZ_wUJssvCtOX8kOy7BsLcMW7iLs" />
          </div>
          {/* Industrial Tag Overlay */}
          <div className="absolute -bottom-4 -left-4 neomorph-raised bg-surface px-6 py-3 rounded-lg border-l-4 border-primary-container">
            <span className="font-mono text-[10px] font-bold tracking-widest text-secondary uppercase">
              {`<_>`} SERIES-09 // ATELIER
            </span>
          </div>
        </div>

        {/* Product Intel */}
        <div className="lg:col-span-5 flex flex-col gap-8">
          <div>
            <span className="text-secondary font-mono font-bold text-[10px] tracking-[0.2em] uppercase mb-2 block">
              // CORE_EQUIPMENT
            </span>
            <h2 className="font-headline text-5xl font-black leading-none tracking-tighter text-on-surface mb-4">
              [ OXIDE FIELD JACKET ]
            </h2>
            <p className="text-secondary font-medium leading-relaxed max-w-md">
              A heavy-duty architectural layer cast from reinforced polymer-treated canvas. Designed for high-stress environments and thermal retention in industrial zones.
            </p>
          </div>

          {/* Size Selector (Recessed neomorphism) */}
          <div className="flex flex-col gap-4">
            <label className="font-mono text-[10px] font-bold text-secondary uppercase tracking-widest">
              [_] {symbolName} SELECT_UNIT_SCALE
            </label>
            <div className="grid grid-cols-4 gap-3">
              <button className="neomorph-raised bg-surface py-4 rounded-xl font-bold text-secondary hover:text-on-surface transition-colors">S</button>
              <button className="neomorph-recessed bg-surface py-4 rounded-xl font-bold text-primary-container border-2 border-primary shadow-[inset_0_0_12px_rgba(233,255,96,0.4)]">M</button>
              <button className="neomorph-raised bg-surface py-4 rounded-xl font-bold text-secondary hover:text-on-surface transition-colors">L</button>
              <button className="neomorph-raised bg-surface py-4 rounded-xl font-bold text-secondary hover:text-on-surface transition-colors">XL</button>
            </div>
          </div>

          {/* Action Block */}
          <div className="flex items-center gap-4 pt-4">
            <NeomorphButton variant="primary" className="flex-1 py-5 text-sm">
              ADD TO UNIT
            </NeomorphButton>
            <button className="w-16 h-16 neomorph-raised bg-surface rounded-xl flex items-center justify-center text-secondary hover:text-primary-container transition-colors">
              <span className="material-symbols-outlined text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>favorite</span>
            </button>
          </div>
        </div>
      </div>

      {/* Technical Specification Grid */}
      <section className="mt-24">
        <h3 className="font-headline text-2xl font-black tracking-tighter mb-10 flex items-center gap-4">
          [ TECHNICAL DATA ]
          <div className="h-px flex-1 bg-surface-container-highest opacity-50"></div>
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Spec Card 1 */}
          <div className="neomorph-raised bg-surface p-8 rounded-2xl flex flex-col gap-6">
            <div className="flex justify-between items-center w-full text-secondary text-[10px] font-mono">
              <span>{`<_> SYS.STRC`}</span>
              <span className="text-primary-container text-lg leading-none">•</span>
            </div>
            <div>
              <h4 className="font-label font-black text-on-surface uppercase text-sm mb-2">Structure</h4>
              <p className="text-secondary text-sm font-medium">100% Rust-dyed industrial canvas with reinforced double-seam welding at stress points.</p>
            </div>
          </div>
          {/* Spec Card 2 */}
          <div className="neomorph-raised bg-surface p-8 rounded-2xl flex flex-col gap-6">
            <div className="flex justify-between items-center w-full text-secondary text-[10px] font-mono">
              <span>{`<_> SYS.MEMB`}</span>
              <span className="text-primary-container text-lg leading-none">•</span>
            </div>
            <div>
              <h4 className="font-label font-black text-on-surface uppercase text-sm mb-2">Membrane</h4>
              <p className="text-secondary text-sm font-medium">Multi-layered thermal barrier designed for environments between -15°C and +20°C.</p>
            </div>
          </div>
          {/* Spec Card 3 */}
          <div className="neomorph-raised bg-surface p-8 rounded-2xl flex flex-col gap-6">
            <div className="flex justify-between items-center w-full text-secondary text-[10px] font-mono">
              <span>{`<_> SYS.UTIL`}</span>
              <span className="text-primary-container text-lg leading-none">•</span>
            </div>
            <div>
              <h4 className="font-label font-black text-on-surface uppercase text-sm mb-2">Utility</h4>
              <p className="text-secondary text-sm font-medium">Modular internal grid system for equipment attachment and rapid-access deployment.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Secondary Detail (Asymmetric) */}
      <section className="mt-24 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="order-2 lg:order-1 flex flex-col gap-6">
          <div className="neomorph-recessed bg-surface p-2 rounded-2xl">
            <div className="neomorph-raised bg-surface p-8 rounded-xl">
              <span className="font-mono text-[10px] font-bold text-secondary uppercase block mb-6">
                // INSPECTION_REPORT
              </span>
              <div className="flex flex-col gap-6">
                <div>
                  <div className="flex justify-between items-end mb-2">
                    <span className="text-xs font-bold uppercase text-secondary">Durability Rating</span>
                    <span className="text-lg font-black font-mono text-primary-container">9.8/10</span>
                  </div>
                  <div className="h-2 w-full bg-surface-container-highest rounded-full overflow-hidden neomorph-recessed">
                    <div className="h-full bg-primary-container w-[98%]"></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between items-end mb-2">
                    <span className="text-xs font-bold uppercase text-secondary">Thermal Index</span>
                    <span className="text-lg font-black font-mono text-primary-container">A++</span>
                  </div>
                  <div className="h-2 w-full bg-surface-container-highest rounded-full overflow-hidden neomorph-recessed">
                    <div className="h-full bg-primary-container w-[85%]"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="order-1 lg:order-2">
          <div className="aspect-video neomorph-recessed rounded-2xl overflow-hidden grayscale contrast-125">
            <img className="w-full h-full object-cover opacity-60" alt="Industrial metal texture and factory pipes" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDsLFv8vgl94uK_gCZgvjwl0xVVDa2E6x6l-VULt9phfNKC-C4TrHZyYRkgRxzv147vtgCMp51XNfIvzYq7kZemhw_dF7QOlWW8qSGOW8ZCQ-xyUZjKH0xqEOkcO09nwhwb0xASNLlTRVdCdvDEqPov4bco_CFCliUv1mzIgeQPo6yPgz_BnJNcIAd2Kh1q6Tmuhq6lUQzj_YtI_lmNpXQshIPD9SMT0PKXF0xVIcgUkYf8ZSKEh0S_ZtYi4aYBrEn7KXTJhpMoZSA" />
          </div>
        </div>
      </section>
    </main>
  );
}
