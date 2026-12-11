'use client';

import { useMemo, useState } from 'react';
import { Search, Wine, X } from 'lucide-react';
import { MENU_SECTIONS } from '@/lib/restaurant-data';

export default function MenuView() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = useMemo(
    () => ['All', ...MENU_SECTIONS.map((section) => section.category)],
    []
  );

  const filteredSections = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return MENU_SECTIONS.filter(
      (section) =>
        selectedCategory === 'All' || section.category === selectedCategory
    )
      .map((section) => {
        if (!query) return section;
        const matchedItems = section.items.filter(
          (item) =>
            item.name.toLowerCase().includes(query) ||
            item.desc.toLowerCase().includes(query) ||
            (item.note && item.note.toLowerCase().includes(query)) ||
            section.category.toLowerCase().includes(query)
        );
        return { ...section, items: matchedItems };
      })
      .filter((section) => section.items.length > 0);
  }, [selectedCategory, searchQuery]);

  return (
    <div className="space-y-10">
      <div className="space-y-4 max-w-3xl mx-auto text-center">
        <p className="text-xs font-semibold text-[#1e7f43]">
          Full Menu &amp; Beer / Wine Lists
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#111111] tracking-tight">
          What We Serve!
        </h1>
        <p className="text-sm sm:text-base text-[#555555] leading-relaxed">
          We serve a large variety of pizza, pasta, sandwiches, salads,
          calzones, appetizers, desserts, plus beer and wine!
        </p>

        {/* Search Filter */}
        <div className="max-w-md mx-auto pt-1">
          <div className="relative">
            <Search className="w-4 h-4 text-[#555555] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search menu items, toppings, or wine..."
              aria-label="Search menu items"
              className="w-full pl-10 pr-9 py-2.5 text-sm bg-[#f7f7f5] border border-[#dcdcd6] rounded-lg text-[#111111] placeholder:text-[#555555] focus:outline-none focus:border-[#1e7f43]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#555555] hover:text-[#111111] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          className="flex flex-wrap items-center justify-center gap-1.5 pt-2"
          role="tablist"
          aria-label="Menu categories"
        >
          {categories.map((cat) => {
            const isActive = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'bg-[#1e7f43] text-white'
                    : 'bg-[#f7f7f5] text-[#333333] hover:bg-[#eaeae4] border border-[#e5e5e0]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Menu Sections */}
      {filteredSections.length === 0 ? (
        <div className="bg-[#f7f7f5] border border-[#e5e5e0] rounded-2xl p-8 text-center space-y-3">
          <p className="text-base font-semibold text-[#111111]">
            No menu items matched &ldquo;{searchQuery}&rdquo;.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('All');
            }}
            className="px-4 py-2 text-xs font-semibold bg-[#1e7f43] text-white rounded-lg cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="space-y-12">
          {filteredSections.map((section) => (
            <section key={section.category} className="space-y-5">
              <div className="border-b-2 border-[#1e7f43] pb-3 space-y-2">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#111111]">
                    {section.category}
                  </h2>
                  <span className="text-xs font-medium text-[#555555] tabular-nums">
                    {section.items.length}{' '}
                    {section.items.length === 1 ? 'item' : 'items'}
                  </span>
                </div>
                <p className="text-sm text-[#555555]">{section.tagline}</p>

                {section.category === 'Pizza' && (
                  <div className="pt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#111111]">
                    <span className="font-semibold text-[#1e7f43]">
                      Sizes: 18&quot; · 14&quot; · 10&quot;
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>Each Additional Topping: $0.95</span>
                    <span aria-hidden="true">·</span>
                    <span>
                      Premium Toppings (Meatballs &amp; Chicken): $2.50
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-semibold text-[#b81d24]">
                      All GF pizzas are $1.50 additional charge
                    </span>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
                {section.items.map((item) => (
                  <article
                    key={item.id}
                    className="bg-[#f7f7f5] border border-[#e5e5e0] rounded-xl p-5 flex flex-col justify-between space-y-2"
                  >
                    <div className="space-y-1.5">
                      {item.note && (
                        <p className="text-[11px] font-semibold text-[#1e7f43]">
                          {item.note}
                        </p>
                      )}
                      <div className="flex items-baseline justify-between gap-4">
                        <h3 className="font-bold text-base sm:text-lg text-[#111111]">
                          {item.name}
                        </h3>
                        <span className="font-bold text-sm sm:text-base text-[#b81d24] tabular-nums whitespace-nowrap shrink-0">
                          {item.priceDisplay}
                        </span>
                      </div>
                      {item.desc && (
                        <p className="text-xs sm:text-sm text-[#555555] leading-relaxed">
                          {item.desc}
                        </p>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            </section>
          ))}
        </div>
      )}

      {/* Quick Link to Beer & Wine */}
      {selectedCategory !== 'Beer & Wine' && (
        <div className="text-center pt-2">
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('Beer & Wine');
              setSearchQuery('');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-2 bg-[#111111] hover:bg-[#222222] text-white font-semibold px-6 py-3 rounded-full text-sm transition-colors cursor-pointer"
          >
            <Wine className="w-4 h-4 text-[#6ee7b7]" />
            <span>Click here to see our Beer and Wine Lists!</span>
          </button>
        </div>
      )}
    </div>
  );
}
