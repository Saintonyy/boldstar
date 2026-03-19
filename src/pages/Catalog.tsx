import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import NeomorphButton from '../components/NeomorphButton';

export default function Catalog() {
  const products = [
    {
      id: "OB-204-TX",
      name: "KINETIC SHELL V1",
      price: "$340",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBqJY0CTeDN2i9MGfxw7dV_zZq3VwTCVZk9SfQtaQbEHNQ0ItOAqoNnbCyUweAy2I2TRNfVrYKWVozEr-wPbgDJE5aLO0EuF48nOFAQ0ZxeVasiZbzXeiNRQLQIH-dDa0oSkBWLLjNRbebaNkxdrrbkWWMgWLUQBL0LiGu79TwIIXEInY5RsnlU-L5TIrvYUTBu_bluAh2PF658Z_iKbtV8yGISLI2KvHrC5RvUv2L9Obh47DCz_S-Zt7izHFQttyIt4eUyka6UHeI",
      alt: "Minimalist technical beige jacket isolated on grey",
      offset: false
    },
    {
      id: "OB-112-HD",
      name: "VOID OVERSIZE HOOD",
      price: "$185",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCXc5YWtrVATsRny-xfCaXGsAcUiBVKIxTcGligNzn_GLj19AybYIhPJwnUWG6qp0ccI8tP7WEA-w0dLK_0DrTd3QAxSnMuflqkuJNcbJFDawFzHujOmWNFAzH6OhIxvudR0-Yrzrbm85DAOnaV_ht00UV-tpWbTpKyAOBt7UiFqhXLtVV8zBAhk3FP_mlTeLA_XDQnRHVyqXrU_6K25C7GNEuH2f_sPV7OZZZiv7DGfn0Ou-2hKIe_OLUaeJ3LgRuD4n29G0nUV9E",
      alt: "Dark gray streetwear hoodie no background",
      offset: true
    },
    {
      id: "OB-551-FW",
      name: "OXIDE RUNNER",
      price: "$210",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCdL-Rv3CBOcSJ_wG5XOUD-dMEv0gBZrrzU3kckowbA4epSgYVqR-0NjEl2p3vDdWLtRdIoEILfUH1UIqsyoxhFNT7ruPn7Oguv0hVKzFGa7gmxKrG3M8Wrr0lBIqATNMRaM4MAFMJ8jwMPdZxhZkUtWs1qxV63jAHBAgK8O4a9id92e04Ygi_sHHzPlBDxeNvyEC2aHDZL8uod-8yVk2cOLCHiL5jXpnkbM5yYbhozemdURryryy2nJkTl25Y7kG3JvaB0fmKC1dM",
      alt: "Technical red and black sneakers industrial style",
      offset: false
    },
    {
      id: "OB-309-TR",
      name: "MODULAR TROUSER",
      price: "$265",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuATrs3-mWXedOl2MZaqI0oaJzE9viNd061VwDx1XgTjs3VEc3I1W0asjc6084zrro9GUx-2bWLKzHxoHaW9wVG6OT8WOlRmqub8odQfVvYoq0pRRmVDfxbodBT8ymYsqGkiUVxXxIDrLw_mY0HJmgZai9r0_3Nvb1t9orBct6UmxKpa1-Z6Bd_3lPIyDI6iZbxFNWpOWUT3qR9BHrfqm1Xkm_OW_Inbg5yVk8rr5Zc5KbqLVyrRpWG_11Rl2Ug2fpn6sFzx4-vhzfc",
      alt: "Modern technical cargo pants gray",
      offset: false
    },
    {
      id: "OB-002-TS",
      name: "CORE GRAPHITE TEE",
      price: "$85",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAbajFr7n4dNQEGYWbOiPiF2lxC7E3W8SisNh9YTkCnCtCXDBZlVLFAJ8umGexHR52Z4CX2Gtk39RcP215zc7mhzJPFNOsuNsGydo8uIs9lxwbIp6oyW-TIfNvpzcCZsMQrE2UwnohxOv7QgJcZxtcw5lHsSVCwjrWHKwwz0wEOVJwiL34cDfn_QG_A3JuPtTxDX0InAmcWSWgGQ2TV0ZjyGwS2pcfHPvHql6m8nE3V11iI6rnUkeVpD91seZkr2DRR4kBdnkv0duU",
      alt: "Black minimalist t-shirt high quality fabric",
      offset: true
    },
    {
      id: "OB-224-LS",
      name: "CEMENT OVERLAYER",
      price: "$130",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAgpvx64bjI9hAfOUPetyGadi5EgnoFYZXEgXzbE7LzDtrdSrbXts5uPMROwGf8VNjgNiRALbUZkNNLucyCepXOkiZ8UWVqumgNuq6P6WjERVyHCLVYzOp6WcwrDSsjL39zwEvV4zAsEdzGtv_2FoB4yDYGUUsQjbYIEWdH-5PutJyqsDQ0HhXpQCGjElctVEEf9tuRlbp5PoqQ6U39SV2IM2FeNjYz4AEV2_YKLptKnpOWilmam-R7jE3TaNmR-CwNj_c3h4yofOU",
      alt: "White premium cotton long sleeve shirt",
      offset: false
    }
  ];

  return (
    <main className="pt-24 pb-32 px-6 max-w-7xl mx-auto">
      {/* Catalog Header & Filter Section */}
      <section className="mb-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="space-y-2">
            <span className="text-secondary font-mono font-bold text-xs uppercase tracking-[0.2em] block">
              // ARCHIVE_INDEX
            </span>
            <h2 className="text-5xl md:text-7xl font-bold tracking-tighter leading-none">
              [ THE ARCHIVE ]
            </h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <NeomorphButton variant="recessed">All Objects</NeomorphButton>
            <NeomorphButton variant="raised">Outerwear</NeomorphButton>
            <NeomorphButton variant="raised">Technical</NeomorphButton>
            <NeomorphButton variant="raised">Footwear</NeomorphButton>
          </div>
        </div>
      </section>

      {/* Product Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {products.map((product) => (
          <ProductCard 
            key={product.id}
            id={product.id}
            name={product.name}
            price={product.price}
            image={product.image}
            alt={product.alt}
            offset={product.offset}
          />
        ))}
      </div>
    </main>
  );
}
