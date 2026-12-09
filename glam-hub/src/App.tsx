import { useState, useEffect } from 'react';
import { BEAUTY_WIDGETS } from './data/beautyProducts';
import HeroBanner from './components/HeroBanner';
import CategoryCarousel, { WidgetSize } from './components/CategoryCarousel';
import './App.css';

interface FocusPosition {
  row: number;
  col: number;
}

export default function App() {
  const [focus, setFocus] = useState<FocusPosition>({ row: 0, col: 0 });
  const [activeFilter, setActiveFilter] = useState<'All' | 'Makeup' | 'Skincare'>('All');
  const [widgetSize, setWidgetSize] = useState<WidgetSize>('sm');

  const visibleWidgets =
    activeFilter === 'All'
      ? BEAUTY_WIDGETS
      : BEAUTY_WIDGETS.filter((widget) => widget.category === activeFilter);

  useEffect(() => {
    setFocus({ row: 0, col: 0 });
  }, [activeFilter]);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (!['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) {
        return;
      }

      e.preventDefault();

      setFocus((prev) => {
        const currentItems = visibleWidgets[prev.row]?.items || [];

        if (e.key === 'ArrowRight') {
          return { row: prev.row, col: (prev.col + 1) % currentItems.length };
        }
        if (e.key === 'ArrowLeft') {
          return {
            row: prev.row,
            col: (prev.col - 1 + currentItems.length) % currentItems.length,
          };
        }
        if (e.key === 'ArrowDown') {
          const nextRow = (prev.row + 1) % visibleWidgets.length;
          return { row: nextRow, col: prev.col };
        }
        if (e.key === 'ArrowUp') {
          const prevRow = (prev.row - 1 + visibleWidgets.length) % visibleWidgets.length;
          return { row: prevRow, col: prev.col };
        }
        return prev;
      });
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [visibleWidgets]);

  const featuredProduct = visibleWidgets[focus.row]?.items[focus.col] ?? null;

  return (
    <div className="hub-container">
      <header className="hub-header">
        <div className="hub-brand">
          <span className="hub-badge">✨ GLAM HUB</span>

          <nav className="filter-tabs" aria-label="Category filter">
            {(['All', 'Makeup', 'Skincare'] as const).map((tab) => (
              <button
                key={tab}
                className={`filter-tab ${activeFilter === tab ? 'active' : ''}`}
                onClick={() => setActiveFilter(tab)}
              >
                {tab}
              </button>
            ))}
          </nav>
        </div>

        <div className="size-switcher" aria-label="Widget size">
          <span className="size-label">Widget Size:</span>
          {(
            [
              { id: 'sm', label: '1×1 Tile' },
              { id: 'md', label: '3×1 Row' },
              { id: 'lg', label: '5×1 Full' },
            ] as const
          ).map((option) => (
            <button
              key={option.id}
              className={`filter-tab ${widgetSize === option.id ? 'active' : ''}`}
              onClick={() => setWidgetSize(option.id)}
            >
              {option.label}
            </button>
          ))}
        </div>
      </header>

      {featuredProduct && <HeroBanner product={featuredProduct} />}

      <main className={`widgets-grid grid-${widgetSize}`}>
        {visibleWidgets.map((widget, rowIndex) => (
          <CategoryCarousel
            key={widget.id}
            title={widget.title}
            category={widget.category}
            products={widget.items}
            activeColIndex={focus.col}
            selectedId={featuredProduct?.id}
            isActiveRow={rowIndex === focus.row}
            widgetSize={widgetSize}
            onSelectIndex={(colIndex) => setFocus({ row: rowIndex, col: colIndex })}
          />
        ))}
      </main>
    </div>
  );
}