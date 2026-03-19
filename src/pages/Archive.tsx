import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import NeomorphButton from '../components/NeomorphButton';

export default function Archive() {
  const { isAuthenticated, logout } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  const archiveItems = [
    { id: "ARC-001", name: "PROTOTYPE V0", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBU8gLEgENn0F6Qe98phkeI_aW9zlrLfDax7DsBNSQ1C8j4JWGylEI6LhFJeSgh4OZ2GABJMS1yiWQC2XAiNTZG906sD-CbfXwgkmqQZpBazn_5XxiD3NZH-kXfXRJKu9b9eZkPt0IfCnHP2GpbUJlNVQ49wG-ECA4zrUCQP4DZqzzYfWtAxyZa1Dr2qtm9YE1k9hVZaVz_IugXaDMmwjZSeIxhaIgZB9DayhfVpE1-FovgY-RNZ_wUJssvCtOX8kOy7BsLcMW7iLs" },
    { id: "ARC-002", name: "OBSIDIAN SHELL", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBqJY0CTeDN2i9MGfxw7dV_zZq3VwTCVZk9SfQtaQbEHNQ0ItOAqoNnbCyUweAy2I2TRNfVrYKWVozEr-wPbgDJE5aLO0EuF48nOFAQ0ZxeVasiZbzXeiNRQLQIH-dDa0oSkBWLLjNRbebaNkxdrrbkWWMgWLUQBL0LiGu79TwIIXEInY5RsnlU-L5TIrvYUTBu_bluAh2PF658Z_iKbtV8yGISLI2KvHrC5RvUv2L9Obh47DCz_S-Zt7izHFQttyIt4eUyka6UHeI" },
    { id: "ARC-003", name: "TACTICAL HARNESS", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCXc5YWtrVATsRny-xfCaXGsAcUiBVKIxTcGligNzn_GLj19AybYIhPJwnUWG6qp0ccI8tP7WEA-w0dLK_0DrTd3QAxSnMuflqkuJNcbJFDawFzHujOmWNFAzH6OhIxvudR0-Yrzrbm85DAOnaV_ht00UV-tpWbTpKyAOBt7UiFqhXLtVV8zBAhk3FP_mlTeLA_XDQnRHVyqXrU_6K25C7GNEuH2f_sPV7OZZZiv7DGfn0Ou-2hKIe_OLUaeJ3LgRuD4n29G0nUV9E" },
    { id: "ARC-004", name: "CARBON TREAD", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCdL-Rv3CBOcSJ_wG5XOUD-dMEv0gBZrrzU3kckowbA4epSgYVqR-0NjEl2p3vDdWLtRdIoEILfUH1UIqsyoxhFNT7ruPn7Oguv0hVKzFGa7gmxKrG3M8Wrr0lBIqATNMRaM4MAFMJ8jwMPdZxhZkUtWs1qxV63jAHBAgK8O4a9id92e04Ygi_sHHzPlBDxeNvyEC2aHDZL8uod-8yVk2cOLCHiL5jXpnkbM5yYbhozemdURryryy2nJkTl25Y7kG3JvaB0fmKC1dM" }
  ];

  return (
    <main className="pt-24 pb-32 px-6 max-w-7xl mx-auto">
      <section className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-8">
        <div className="space-y-2">
          <span className="text-primary font-mono font-bold text-xs uppercase tracking-[0.2em] block">
            // CLASSIFIED_RECORDS
          </span>
          <h2 className="text-5xl md:text-7xl font-bold tracking-tighter leading-none">
            [ RESTRICTED ARCHIVE ]
          </h2>
        </div>
        <NeomorphButton variant="recessed" onClick={logout} className="text-[10px]">
          TERMINATE SESSION
        </NeomorphButton>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {archiveItems.map((item) => (
          <div key={item.id} className="neomorph-raised bg-surface rounded-3xl p-6 flex flex-col group">
            <div className="flex justify-between items-center w-full text-secondary text-[10px] font-mono mb-4">
              <span>{`<_> ${item.id}`}</span>
              <span className="text-primary-container group-hover:text-primary transition-colors text-lg leading-none">•</span>
            </div>
            <div className="aspect-video neomorph-recessed bg-surface rounded-2xl overflow-hidden relative grayscale group-hover:grayscale-0 transition-all duration-500">
              <img src={item.image} alt={item.name} className="w-full h-full object-cover mix-blend-multiply opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500" />
              <div className="absolute inset-0 bg-primary-container/20 group-hover:bg-transparent transition-colors duration-500"></div>
            </div>
            <div className="mt-6 flex justify-between items-end px-2">
              <div>
                <span className="text-[10px] text-secondary font-mono font-bold tracking-widest uppercase mb-1 block">
                  [ DECLASSIFIED ]
                </span>
                <h3 className="text-xl font-bold tracking-tight text-on-surface">{item.name}</h3>
              </div>
              <span className="material-symbols-outlined text-primary-container">lock_open</span>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
