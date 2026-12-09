import { Product } from '../types';
import ProductCard from './ProductCard';

export type WidgetSize = 'sm' | 'md' | 'lg';

interface CategoryCarouselProps {
  title: string;
  category: 'Makeup' | 'Skincare';
  products: Product[];
  activeColIndex: number;
  selectedId?: number;
  isActiveRow: boolean;
  widgetSize: WidgetSize;
  onSelectIndex: (colIndex: number) => void;
}

export default function CategoryCarousel({
  title,
  category,
  products,
  activeColIndex,
  selectedId,
  isActiveRow,
  widgetSize,
  onSelectIndex,
}: CategoryCarouselProps) {
  const safeIndex = isActiveRow ? activeColIndex : 0;
  const activeProduct = products[safeIndex] || products[0];

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    const prevIdx = (safeIndex - 1 + products.length) % products.length;
    onSelectIndex(prevIdx);
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    const nextIdx = (safeIndex + 1) % products.length;
    onSelectIndex(nextIdx);
  };

  return (
    <section
      className={`widget-box size-${widgetSize} ${isActiveRow ? 'widget-active' : ''}`}
      onClick={() => onSelectIndex(safeIndex)}
    >
      <div className="widget-header">
        <div className="widget-title-group">
          <span className="widget-category-tag">{category}</span>
          <h2 className="carousel-title">{title}</h2>
        </div>

        <div className="widget-controls">
          <button className="mini-nav-btn" onClick={handlePrev} aria-label="Previous product">
            ‹
          </button>
          <span className="top5-pill">
            #{safeIndex + 1}/5
          </span>
          <button className="mini-nav-btn" onClick={handleNext} aria-label="Next product">
            ›
          </button>
        </div>
      </div>

      {widgetSize === 'sm' ? (
        /* Single-Tile Compact Mode (Default 1x1 Widget) */
        <div className="single-tile-stage">
          {activeProduct && (
            <ProductCard
              product={activeProduct}
              rank={safeIndex + 1}
              isSelected={activeProduct.id === selectedId}
              onSelect={() => onSelectIndex(safeIndex)}
            />
          )}
          <div className="tile-dots">
            {products.map((item, idx) => (
              <button
                key={item.id}
                className={`tile-dot ${idx === safeIndex ? 'active' : ''}`}
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectIndex(idx);
                }}
                aria-label={`Rank ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      ) : (
        /* Expanded Multi-Tile Carousel Mode (3x1 or 5x1) */
        <div className="carousel-track">
          {products.slice(0, 5).map((item, index) => (
            <ProductCard
              key={item.id}
              product={item}
              rank={index + 1}
              isSelected={item.id === selectedId}
              onSelect={() => onSelectIndex(index)}
            />
          ))}
        </div>
      )}
    </section>
  );
}