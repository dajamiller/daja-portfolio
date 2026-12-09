import { Product } from '../types';

interface HeroBannerProps {
  product: Product;
}

export default function HeroBanner({ product }: HeroBannerProps) {
  return (
    <section className="hero-banner">
      <div className="hero-info">
        <span className="hero-category">{product.brand || 'Featured Pick'}</span>
        <h1>{product.title}</h1>
        <p>{product.description}</p>
        <div className="hero-actions">
          <span className="price-pill">${product.price.toFixed(2)}</span>
          <span className="rating-pill">⭐ {product.rating}</span>
        </div>
      </div>
      <div className="hero-image-box">
        <img src={product.thumbnail} alt={product.title} />
      </div>
    </section>
  );
}