import { useEffect, useRef } from 'react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  rank: number;
  isSelected: boolean;
  onSelect: () => void;
}

export default function ProductCard({ product, rank, isSelected, onSelect }: ProductCardProps) {
  const cardRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (isSelected && cardRef.current) {
      cardRef.current.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest',
        inline: 'center',
      });
    }
  }, [isSelected]);

  return (
    <button
      ref={cardRef}
      className={`product-card ${isSelected ? 'active' : ''}`}
      onClick={onSelect}
      onMouseEnter={onSelect}
    >
      <span className="rank-badge">#{rank}</span>
      <div className="card-img-wrapper">
        <img src={product.thumbnail} alt={product.title} loading="lazy" />
      </div>
      <div className="card-details">
        <span className="card-brand">{product.brand}</span>
        <p className="card-title">{product.title}</p>
        <span className="card-price">${product.price.toFixed(2)}</span>
      </div>
    </button>
  );
}