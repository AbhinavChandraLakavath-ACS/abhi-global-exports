'use client';

import React, { useState, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import SamplePurchaseWidget from '@/components/shared/SamplePurchaseWidget';
import TiltProductCard from '@/components/shared/TiltProductCard';
import { categories, type ChilliForm, type ChilliProduct } from '@/data/chillies';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Flame,
  Search,
  SlidersHorizontal,
  ArrowUpDown,
  X,
  Scale,
  ChevronRight,
} from 'lucide-react';

interface ProductCatalogClientProps {
  initialProducts: ChilliProduct[];
  initialCategory?: string;
}

const VALID_CATEGORIES: ChilliForm[] = ['whole', 'stemless', 'powder', 'crushed', 'flakes', 'seeds'];

export default function ProductCatalogClient({
  initialProducts,
  initialCategory = '',
}: ProductCatalogClientProps) {
  const router = useRouter();

  const normalizedInitialCategory = VALID_CATEGORIES.includes(initialCategory as ChilliForm)
    ? (initialCategory as ChilliForm)
    : '';

  const [selectedCategory, setSelectedCategory] = useState<ChilliForm | '' | null>(null);
  const activeCategory = selectedCategory !== null ? selectedCategory : normalizedInitialCategory;
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedHeat, setSelectedHeat] = useState<string[]>([]);
  const [organicFilter, setOrganicFilter] = useState(false);
  const [machineCleanedFilter, setMachineCleanedFilter] = useState(false);
  const [sortBy, setSortBy] = useState<'name' | 'heat-asc' | 'heat-desc'>('name');

  const [comparedProducts, setComparedProducts] = useState<string[]>([]);
  const [isCompareOpen, setIsCompareOpen] = useState(false);

  const handleCategoryChange = (cat: ChilliForm | '') => {
    setSelectedCategory(cat);
    if (cat) {
      router.replace(`/products?category=${cat}`, { scroll: false });
    } else {
      router.replace('/products', { scroll: false });
    }
  };

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedHeat([]);
    setOrganicFilter(false);
    setMachineCleanedFilter(false);
    handleCategoryChange('');
  };

  const handleHeatToggle = (level: string) => {
    setSelectedHeat((prev) => (prev.includes(level) ? prev.filter((h) => h !== level) : [...prev, level]));
  };

  const handleCompareToggle = (id: string) => {
    setComparedProducts((prev) => {
      if (prev.includes(id)) return prev.filter((pId) => pId !== id);
      if (prev.length >= 3) return prev;
      return [...prev, id];
    });
  };

  const filteredProducts = useMemo(() => {
    return initialProducts
      .filter((chilli) => {
        const matchesSearch =
          chilli.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          chilli.origin.toLowerCase().includes(searchQuery.toLowerCase()) ||
          chilli.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
          chilli.advantages.some((a) => a.toLowerCase().includes(searchQuery.toLowerCase()));

        const matchesHeat = selectedHeat.length === 0 || selectedHeat.includes(chilli.heat);
        const matchesOrganic = !organicFilter || chilli.organic;
        const matchesCleaned = !machineCleanedFilter || chilli.machineCleaned;
        const matchesCategory = !activeCategory || chilli.availableForms.includes(activeCategory);

        return matchesSearch && matchesHeat && matchesOrganic && matchesCleaned && matchesCategory;
      })
      .sort((a, b) => {
        if (sortBy === 'name') return a.name.localeCompare(b.name);
        const heatWeights: Record<string, number> = {
          Mild: 1,
          Medium: 2,
          High: 3,
          'Very High': 4,
          'Extremely High': 5,
        };
        const weightA = heatWeights[a.heat] || 0;
        const weightB = heatWeights[b.heat] || 0;
        if (sortBy === 'heat-asc') return weightA - weightB;
        return weightB - weightA;
      });
  }, [initialProducts, searchQuery, selectedHeat, organicFilter, machineCleanedFilter, activeCategory, sortBy]);

  const productsToCompare = useMemo(
    () => initialProducts.filter((c) => comparedProducts.includes(c.id)),
    [initialProducts, comparedProducts]
  );

  return (
    <>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav className="text-xs text-brand-text/55 dark:text-gray-400 mb-4 flex items-center gap-1.5 font-semibold">
          <Link href="/" className="hover:text-brand-primary">
            Home
          </Link>
          <ChevronRight className="h-3 w-3" />
          <span className="text-brand-text dark:text-white">Products Catalog</span>
        </nav>

        <div className="mb-6">
          <h1 className="text-3xl sm:text-4xl font-black display-futuristic text-brand-text dark:text-white">
            Indian Chilli Varieties <span className="text-brand-primary">Catalog</span>
          </h1>
          <p className="text-sm text-brand-text/65 dark:text-gray-400 mt-1.5 max-w-2xl">
            Browse all 11 export-grade Indian red chillies across Whole, Stemless, Powder, Crushed, Flakes, and Seeds formats — with 3D depth cards, SHU/ASTA bars, and zero-payment 1 kg sample bookings.
          </p>
        </div>

        {/* 6 Export Form Filter Pills */}
        <div className="flex flex-wrap gap-2 mb-6">
          <button
            onClick={() => handleCategoryChange('')}
            className={`px-4 py-2 rounded-full text-xs font-extrabold border transition-all ${
              activeCategory === ''
                ? 'bg-brand-primary text-white border-brand-primary shadow-md'
                : 'bg-white dark:bg-brand-surface text-brand-text/80 dark:text-gray-300 border-gray-200 dark:border-white/10 hover:border-brand-primary'
            }`}
          >
            All Forms ({initialProducts.length})
          </button>
          {categories.map((cat) => {
            const count = initialProducts.filter((p) => p.availableForms.includes(cat.id as ChilliForm)).length;
            const isSelected = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => handleCategoryChange(cat.id as ChilliForm)}
                className={`px-4 py-2 rounded-full text-xs font-extrabold border transition-all ${
                  isSelected
                    ? 'bg-brand-primary text-white border-brand-primary shadow-md'
                    : 'bg-white dark:bg-brand-surface text-brand-text/80 dark:text-gray-300 border-gray-200 dark:border-white/10 hover:border-brand-primary'
                }`}
              >
                {cat.name} ({count})
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Soft Surface Sidebar */}
          <aside className="soft-card p-6 space-y-5 self-start lg:sticky lg:top-24">
            <div className="flex justify-between items-center border-b border-gray-100 dark:border-white/10 pb-3">
              <span className="font-extrabold text-sm uppercase tracking-wider text-brand-text dark:text-white flex items-center gap-1.5">
                <SlidersHorizontal className="h-4 w-4 text-brand-primary" /> Filter Options
              </span>
              <button onClick={resetFilters} className="text-xs font-bold text-brand-primary hover:text-brand-secondary">
                Clear All
              </button>
            </div>

            {activeCategory && (
              <div className="bg-brand-primary/10 border border-brand-primary/20 text-brand-primary dark:text-brand-accent text-xs p-2.5 rounded-xl flex justify-between items-center font-bold">
                <span>Form: {activeCategory.toUpperCase()}</span>
                <button onClick={() => handleCategoryChange('')} aria-label="Clear category filter">
                  <X className="h-4 w-4" />
                </button>
              </div>
            )}

            <div>
              <h4 className="font-extrabold text-xs text-brand-text dark:text-white uppercase tracking-wider mb-3">
                Heat Ratings (Pungency)
              </h4>
              <div className="space-y-2">
                {['Mild', 'Medium', 'High', 'Very High', 'Extremely High'].map((level) => (
                  <label
                    key={level}
                    className="flex items-center gap-2 text-xs font-medium text-brand-text/80 dark:text-gray-300 cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={selectedHeat.includes(level)}
                      onChange={() => handleHeatToggle(level)}
                      className="rounded text-brand-primary focus:ring-brand-primary h-4 w-4 border-gray-300"
                    />
                    <span>{level}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="border-t border-gray-100 dark:border-white/10 pt-4 space-y-3">
              <h4 className="font-extrabold text-xs text-brand-text dark:text-white uppercase tracking-wider mb-2">
                Quality Marks
              </h4>
              <label className="flex items-center gap-2 text-xs font-medium text-brand-text/80 dark:text-gray-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={organicFilter}
                  onChange={(e) => setOrganicFilter(e.target.checked)}
                  className="rounded text-brand-primary focus:ring-brand-primary h-4 w-4 border-gray-300"
                />
                <span>Organic Certified</span>
              </label>
              <label className="flex items-center gap-2 text-xs font-medium text-brand-text/80 dark:text-gray-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={machineCleanedFilter}
                  onChange={(e) => setMachineCleanedFilter(e.target.checked)}
                  className="rounded text-brand-primary focus:ring-brand-primary h-4 w-4 border-gray-300"
                />
                <span>Buhler Sortex Machine Cleaned</span>
              </label>
            </div>
          </aside>

          {/* Catalog Grid */}
          <div className="lg:col-span-3 space-y-5">
            <div className="soft-card p-4 flex flex-col sm:flex-row gap-4 items-center justify-between">
              <div className="relative w-full sm:max-w-xs">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search variety, origin, usage..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="soft-input w-full pl-9 pr-4 py-2 rounded-xl text-sm text-brand-text dark:text-white"
                />
              </div>

              <div className="flex gap-4 items-center w-full sm:w-auto justify-end">
                <div className="flex items-center gap-2 text-xs font-bold text-brand-text/70 dark:text-gray-300">
                  <ArrowUpDown className="h-4 w-4 text-brand-primary" /> Sort
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as 'name' | 'heat-asc' | 'heat-desc')}
                    className="soft-input rounded-xl p-2 font-bold text-brand-text dark:text-white"
                  >
                    <option value="name">Alphabetical</option>
                    <option value="heat-desc">Heat (High to Low)</option>
                    <option value="heat-asc">Heat (Low to High)</option>
                  </select>
                </div>
                <span className="text-xs text-brand-text/55 dark:text-gray-400 font-bold tabular-nums">
                  {filteredProducts.length} Results
                </span>
              </div>
            </div>

            {filteredProducts.length === 0 ? (
              <div className="soft-card p-14 text-center">
                <Flame className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                <h3 className="font-extrabold text-lg text-brand-text dark:text-white">No Chilli Varieties Found</h3>
                <p className="text-xs text-brand-text/60 dark:text-gray-400 mt-1 max-w-sm mx-auto">
                  Adjust your search criteria or reset filters to view all 11 export varieties.
                </p>
                <button
                  onClick={resetFilters}
                  className="mt-4 bg-brand-primary hover:bg-brand-secondary text-white text-xs font-bold px-5 py-2.5 rounded-full"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredProducts.map((product) => {
                  const activeSpec = activeCategory ? product.formSpecs[activeCategory] : undefined;
                  return (
                    <TiltProductCard
                      key={product.id}
                      product={product}
                      formQuery={activeCategory}
                      subtitleOverride={activeSpec ? `${activeSpec.label} — ${activeSpec.meshOrSize}` : undefined}
                      moistureLabel={activeSpec ? 'Form Moisture' : 'Min MOQ'}
                      moistureValue={activeSpec ? activeSpec.moisture : product.moq}
                      fcl20Value={activeSpec ? activeSpec.fcl20 : product.containerCapacity.fcl20}
                      showCompare
                      isCompared={comparedProducts.includes(product.id)}
                      onCompareToggle={handleCompareToggle}
                    />
                  );
                })}
              </div>
            )}
          </div>
        </div>

        <SamplePurchaseWidget product={filteredProducts[0] || initialProducts[0]} />
      </div>

      {/* Floating Liquid Glass Compare Drawer */}
      <AnimatePresence>
        {comparedProducts.length > 0 && (
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            className="fixed bottom-4 left-4 right-4 z-40 max-w-5xl mx-auto liquid-glass-dark rounded-full px-5 py-3 shadow-2xl text-white"
          >
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-xs uppercase font-extrabold tracking-widest text-brand-accent flex items-center gap-1.5">
                  <Scale className="h-4 w-4" /> Compare ({comparedProducts.length}/3)
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {productsToCompare.map((p) => (
                    <div
                      key={p.id}
                      className="bg-white/10 px-3 py-1 rounded-full border border-white/15 flex items-center gap-2 text-xs font-bold"
                    >
                      <span>{p.name}</span>
                      <button onClick={() => handleCompareToggle(p.id)} className="text-brand-accent">
                        <X className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => setComparedProducts([])}
                  className="px-4 py-2 border border-white/20 hover:border-white rounded-full text-xs font-bold"
                >
                  Clear
                </button>
                <button
                  onClick={() => setIsCompareOpen(true)}
                  className="bg-brand-primary hover:bg-brand-secondary text-brand-accent px-5 py-2 rounded-full text-xs font-extrabold flex items-center gap-1 shadow-lg"
                >
                  Compare Now <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Comparison Modal */}
      <AnimatePresence>
        {isCompareOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-brand-dark/90 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              className="soft-card p-6 max-w-4xl w-full max-h-[85vh] overflow-y-auto no-scrollbar"
            >
              <div className="flex justify-between items-center border-b border-gray-100 dark:border-white/10 pb-4 mb-6">
                <h3 className="text-xl font-black text-brand-text dark:text-white flex items-center gap-2">
                  <Scale className="h-6 w-6 text-brand-primary" /> Chilli Specifications Comparison
                </h3>
                <button
                  onClick={() => setIsCompareOpen(false)}
                  className="p-1 hover:bg-gray-100 dark:hover:bg-white/10 rounded-full text-brand-text dark:text-white"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>

              <div className="grid grid-cols-4 gap-4 text-xs">
                <div className="space-y-4 font-extrabold text-brand-text/55 dark:text-gray-400 uppercase tracking-widest pt-20">
                  <div className="h-10 border-b border-gray-100 dark:border-white/10 flex items-center">Heat Rating</div>
                  <div className="h-10 border-b border-gray-100 dark:border-white/10 flex items-center">Scoville Pungency</div>
                  <div className="h-10 border-b border-gray-100 dark:border-white/10 flex items-center">ASTA Color</div>
                  <div className="h-10 border-b border-gray-100 dark:border-white/10 flex items-center">Moisture Limit</div>
                  <div className="h-10 border-b border-gray-100 dark:border-white/10 flex items-center">Origin</div>
                  <div className="h-10 border-b border-gray-100 dark:border-white/10 flex items-center">Min MOQ</div>
                  <div className="h-10 border-b border-gray-100 dark:border-white/10 flex items-center">20ft Capacity</div>
                </div>

                {productsToCompare.map((p) => (
                  <div key={p.id} className="text-center border-l border-gray-100 dark:border-white/10 px-2 space-y-4 tabular-nums">
                    <div className="pb-4">
                      <img src={p.images.solo} alt={p.name} className="w-12 h-12 rounded-xl object-cover mx-auto mb-1 border" />
                      <h4 className="font-extrabold text-sm text-brand-text dark:text-white line-clamp-1">{p.name}</h4>
                      <span className="text-[10px] text-gray-500 uppercase font-bold">{p.origin.split(',')[0]}</span>
                    </div>
                    <div className="h-10 border-b border-gray-100 dark:border-white/10 flex items-center justify-center font-bold text-brand-primary dark:text-brand-accent">
                      {p.heat}
                    </div>
                    <div className="h-10 border-b border-gray-100 dark:border-white/10 flex items-center justify-center font-bold">
                      {p.shu} SHU
                    </div>
                    <div className="h-10 border-b border-gray-100 dark:border-white/10 flex items-center justify-center font-bold">
                      {p.asta} ASTA
                    </div>
                    <div className="h-10 border-b border-gray-100 dark:border-white/10 flex items-center justify-center font-bold">
                      {p.moisture}
                    </div>
                    <div className="h-10 border-b border-gray-100 dark:border-white/10 flex items-center justify-center font-bold">
                      {p.origin.split(',')[0]}
                    </div>
                    <div className="h-10 border-b border-gray-100 dark:border-white/10 flex items-center justify-center font-bold text-brand-primary dark:text-brand-accent">
                      {p.moq}
                    </div>
                    <div className="h-10 border-b border-gray-100 dark:border-white/10 flex items-center justify-center font-bold">
                      {p.containerCapacity.fcl20}
                    </div>
                    <div className="pt-2">
                      <Link
                        href={`/products/${p.slug}`}
                        onClick={() => setIsCompareOpen(false)}
                        className="bg-brand-primary hover:bg-brand-secondary text-white text-[11px] font-bold px-4 py-2 rounded-full inline-block"
                      >
                        View Full Specs
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
