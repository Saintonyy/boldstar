import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <main className="pt-24 pb-32">
      {/* Hero Section */}
      <section className="px-6 mb-20 relative">
        <div className="flex flex-col md:flex-row items-center gap-12 md:gap-0">
          <div className="w-full md:w-1/2 z-10 flex flex-col items-start gap-8">
            <div className="space-y-2">
              <span className="text-secondary font-mono font-bold tracking-[0.2em] uppercase text-xs">
                // COLLECTION 2026_
              </span>
              <h2 className="text-6xl md:text-8xl font-black leading-none tracking-tighter text-on-surface">
                SYSTEM<br />*CORE
              </h2>
            </div>
            <p className="max-w-md text-secondary leading-relaxed">Cast in permanent architecture. High-fidelity digital streetwear forged for the brutalist landscape.</p>
            <Link to="/catalog" className="bg-primary-container text-primary px-10 py-5 rounded-xl flex items-center gap-4 group transition-all active:scale-95 hover:bg-black shadow-lg">
              <span className="font-bold tracking-widest uppercase text-sm">[ DEPLOY SELECTION ]</span>
              <span className="material-symbols-outlined transition-transform group-hover:translate-x-1">arrow_forward</span>
            </Link>
          </div>
          <div className="w-full md:w-1/2 relative flex justify-center items-center">
            {/* Geometric Background Element */}
            <div className="absolute inset-0 bg-surface-container-high rounded-full blur-3xl opacity-30 -z-10"></div>
            <img className="w-full max-w-lg object-contain drop-shadow-2xl mix-blend-multiply filter contrast-125" alt="High-end industrial jacket on invisible mannequin" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA-1WzuLjLBBwQwXYpawhbHVWum_YYXSWFML8g1KDD4w6p30qnqQcn99eEkq-meT8_KSth-WJQsusxpQGMAMnPGh9dQsS9mKPyzGSlqAnKmrz3LAwbPyI-tilifVLL7EHnZijLSWVA3nC4F2hJumOZxqX7sUoxjgmaVY1hMju_yrT2dyJcTZpu1DMitPivIihOg0fqMhsDDVK8SMp2Ph3zSrQkFm_YciYMMXurdl9m69h7g3I1s2V0qGJZKuvNM53oVFGlnjnPXLn8" />
          </div>
        </div>
      </section>

      {/* Industrial Specs Section (Asymmetric Bento Grid) */}
      <section className="px-6 mb-24">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Large Feature Card */}
          <div className="md:col-span-8 bg-surface-container-low p-10 rounded-2xl neomorph-raised flex flex-col justify-between min-h-[400px]">
            <div>
              <div className="flex items-center gap-2 mb-6">
                <span className="material-symbols-outlined text-primary-container text-2xl">precision_manufacturing</span>
                <span className="text-xs font-mono font-bold text-secondary uppercase tracking-widest">{`<_>`} SYS.INTEGRITY</span>
              </div>
              <h3 className="text-4xl font-bold tracking-tight mb-4">Material Integrity</h3>
              <p className="text-secondary max-w-sm">Every thread is a reinforcement. Every seam is a weld. 2026 textiles are engineered for the concrete habitat.</p>
            </div>
            <div className="flex gap-4 mt-8">
              <div className="bg-surface p-4 rounded-xl neomorph-recessed flex items-center gap-2">
                <span className="material-symbols-outlined text-xs text-primary-container">verified</span>
                <span className="text-[10px] font-bold uppercase tracking-widest text-secondary">[ ISO-9001 ]</span>
              </div>
              <div className="bg-surface p-4 rounded-xl neomorph-recessed flex items-center gap-2">
                <span className="material-symbols-outlined text-xs text-primary-container">thermostat</span>
                <span className="text-[10px] font-bold uppercase tracking-widest text-secondary">[ HEAT-FORCED ]</span>
              </div>
            </div>
          </div>

          {/* Small Technical Card */}
          <div className="md:col-span-4 bg-surface p-8 rounded-2xl neomorph-raised flex flex-col justify-center items-center text-center gap-6">
            <div className="w-24 h-24 rounded-full bg-surface neomorph-recessed flex items-center justify-center">
              <span className="material-symbols-outlined text-primary-container text-4xl">layers</span>
            </div>
            <h4 className="font-bold tracking-tighter text-xl uppercase">Modular<br />Architecture</h4>
            <span className="text-[10px] font-mono font-bold text-secondary uppercase tracking-[0.3em]">BUILD YOUR LAYER</span>
          </div>

          {/* Product Grid - Row 2 */}
          <Link to="/product" className="md:col-span-4 aspect-square overflow-hidden rounded-2xl bg-surface neomorph-raised group cursor-pointer relative block p-6 flex flex-col">
            <div className="flex justify-between items-center w-full text-secondary text-[10px] font-mono mb-4 z-10">
              <span>{`<_> SYS.01`}</span>
              <span className="text-primary-container group-hover:text-primary transition-colors text-lg leading-none">•</span>
            </div>
            <div className="absolute inset-0 p-6 pt-16">
              <img className="w-full h-full object-contain mix-blend-multiply opacity-90 group-hover:opacity-100 transition-transform duration-500 group-hover:scale-110" alt="Minimalist black high-end streetwear tshirt" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDLn3i2Cd01kWPMFDfjbeM4Xal2H6r1hb2w5iwBC5I0C95fbn4EphZRmhm71kPko4dXoGmtWDtDwjhgtM4SY1NKWZekh-6-xJQrP8wTJSA_UntZSg9wSmgxwCEcBRcM9oA98P1eKzTYpaGdljGWX7bVGvWWi2EYE9T0e6rkjKVfIEvXdHo-30Occ1gHLm5IOz4asGFB_MntjxhVjrd2cSYX6ZkEcbeq2ddve5qktUNE7cX6eFslHpQZJZDrrMhuCk2rGVBBdsZyxPo" />
            </div>
            <div className="mt-auto z-10 bg-surface/90 backdrop-blur-md p-4 rounded-xl flex justify-between items-center opacity-0 group-hover:opacity-100 transition-opacity border border-surface-container-highest">
              <span className="font-bold font-mono text-[10px] uppercase">[ CORE TEE ]</span>
              <span className="text-primary-container font-mono font-bold">$120</span>
            </div>
          </Link>

          <Link to="/product" className="md:col-span-4 aspect-square overflow-hidden rounded-2xl bg-surface neomorph-raised group cursor-pointer relative block p-6 flex flex-col">
            <div className="flex justify-between items-center w-full text-secondary text-[10px] font-mono mb-4 z-10">
              <span>{`<_> SYS.02`}</span>
              <span className="text-primary-container group-hover:text-primary transition-colors text-lg leading-none">•</span>
            </div>
            <div className="absolute inset-0 p-6 pt-16">
              <img className="w-full h-full object-contain mix-blend-multiply opacity-90 group-hover:opacity-100 transition-transform duration-500 group-hover:scale-110" alt="Heavy denim industrial jacket" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAVWrHefFmescw9n622P6gJbn-ak5BYB6brCvgxM6KbenfkWym7WCQltE08ykXwMd4W6aVK-qaQObp0PwlgBkug3fUfGkoKEiOhUW5toc7T3_M2sRy_Fp2YsTyjF5lYbasOpScxDuEd3aN1xY01BsN7QMPj-rSNXcwcvq8_WXeiVLqi5Rg4zE_pqjvyfMYvIPIWm1eL3stZM3nylGXoOZt4QIUkQUJO-PWKwWodC4okxr59qJx7i-2RGWppE84D7PfYBd8CXOfDSXw" />
            </div>
            <div className="mt-auto z-10 bg-surface/90 backdrop-blur-md p-4 rounded-xl flex justify-between items-center opacity-0 group-hover:opacity-100 transition-opacity border border-surface-container-highest">
              <span className="font-bold font-mono text-[10px] uppercase">[ FORGE DENIM ]</span>
              <span className="text-primary-container font-mono font-bold">$450</span>
            </div>
          </Link>

          <Link to="/archive" className="md:col-span-4 bg-primary-container p-10 rounded-2xl flex flex-col justify-between text-surface block group hover:bg-black transition-colors">
            <div className="flex justify-between items-start">
              <span className="font-black text-3xl tracking-tighter">[ ARCHIVE ]</span>
              <span className="material-symbols-outlined text-primary group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform">north_east</span>
            </div>
            <p className="text-xs font-mono opacity-80 uppercase tracking-widest leading-relaxed mt-8">Access past deployments and retired industrial prototypes.</p>
          </Link>
        </div>
      </section>

      {/* Newsletter / Dispatch Section */}
      <section className="px-6 mb-24">
        <div className="bg-surface p-12 rounded-3xl neomorph-recessed flex flex-col items-center text-center gap-8">
          <div className="space-y-2">
            <h2 className="text-4xl font-black tracking-tighter uppercase">Join the Dispatch</h2>
            <p className="text-secondary font-mono text-xs uppercase tracking-widest">Receive technical updates and early access codes.</p>
          </div>
          <div className="w-full max-w-md flex flex-col sm:flex-row gap-4">
            <div className="flex-1 bg-surface rounded-xl neomorph-recessed p-4 flex items-center">
              <input className="bg-transparent border-none outline-none w-full text-xs font-mono font-bold placeholder:text-secondary focus:ring-0" placeholder="ENCRYPTED_EMAIL_ADDR" type="email" />
            </div>
            <button className="bg-primary-container text-primary px-8 py-4 rounded-xl font-bold uppercase text-[10px] tracking-widest hover:bg-black transition-colors shadow-lg active:scale-95">
              [ REGISTER ]
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
