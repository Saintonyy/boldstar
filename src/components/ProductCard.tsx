import { Link } from 'react-router-dom';

export interface ProductCardProps {
  key?: string | number;
  id: string;
  name: string;
  price: string;
  image: string;
  alt: string;
  offset?: boolean;
  to?: string;
}

export default function ProductCard({
  id,
  name,
  price,
  image,
  alt,
  offset = false,
  to = '/product'
}: ProductCardProps) {
  return (
    <Link to={to} className={`group cursor-pointer block ${offset ? 'lg:mt-16' : ''}`}>
      <div className="aspect-[3/4] neomorph-raised bg-surface rounded-2xl overflow-hidden flex flex-col p-6 transition-all duration-500 group-hover:scale-[1.03] group-hover:opacity-95">
        {/* Frame superior con nodo o código */}
        <div className="flex justify-between items-center w-full text-secondary text-[10px] font-mono mb-4 z-10">
          <span>{`<_> SYS.${id.split('-')[1]}`}</span>
          <span className="text-primary-container group-hover:text-primary transition-colors text-lg leading-none">•</span>
        </div>
        
        <div className="flex-1 flex items-center justify-center relative">
          <img 
            className="w-full h-full object-contain mix-blend-multiply opacity-80 group-hover:opacity-100 transition-all duration-500 group-hover:scale-110 group-hover:drop-shadow-2xl" 
            alt={alt} 
            src={image} 
          />
        </div>
      </div>
      <div className="mt-6 flex justify-between items-start px-2">
        <div>
          <span className="text-[10px] text-secondary font-mono font-bold tracking-widest uppercase mb-1 block">
            [ ID: {id} ]
          </span>
          <h3 className="text-lg font-bold tracking-tight text-on-surface">{name}</h3>
        </div>
        <span className="text-md font-mono font-medium text-primary-container">{price}</span>
      </div>
    </Link>
  );
}
