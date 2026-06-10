import React, { useState } from 'react';
import { Plus, Search, Filter, ArrowRight, X, Calendar, MoreVertical, Sparkles, Check, Play, Edit3, Trash2 } from 'lucide-react';
import { FoodItem, FoodCategory } from '../types';
import { CategoryIcon } from './SVGIcons';
import { motion, AnimatePresence } from 'motion/react';

interface MyCollectionsProps {
  items: FoodItem[];
  onAddItem: (item: Omit<FoodItem, 'id'>) => void;
  onDeleteItem: (id: string) => void;
  onUpdateQuantity: (id: string, newVal: number) => void;
}

export const MyCollections: React.FC<MyCollectionsProps> = ({
  items,
  onAddItem,
  onDeleteItem,
  onUpdateQuantity,
}) => {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [filterQuery, setFilterQuery] = useState('');
  
  // Local states for the adding form
  const [newItemName, setNewItemName] = useState('');
  const [newItemCategory, setNewItemCategory] = useState<FoodItem['category']>('vegetables');
  const [newItemQuantity, setNewItemQuantity] = useState(1);
  const [newItemUnit, setNewItemUnit] = useState('个');
  const [newItemDays, setNewItemDays] = useState(7); // default 7 days shelf life

  // 5 main food category configs with bright, vibrant translucent jelly-gradient styles
  const categories: FoodCategory[] = [
    {
      id: 'vegetables',
      name: 'Vegetables',
      chineseName: '蔬菜',
      bgColor: 'bg-gradient-to-br from-emerald-400/50 via-lime-400/55 to-green-300/65 border border-white/70 shadow-[inset_0_4px_10px_rgba(255,255,255,0.85),0_12px_24px_-4px_rgba(34,197,94,0.25)] backdrop-blur-md',
      accentBg: '',
      textColor: 'text-emerald-950 font-black',
      iconName: 'vegetables',
      progress: 88,
    },
    {
      id: 'fruits',
      name: 'Fruits',
      chineseName: '水果',
      bgColor: 'bg-gradient-to-br from-amber-400/50 via-orange-400/55 to-yellow-300/65 border border-white/70 shadow-[inset_0_4px_10px_rgba(255,255,255,0.85),0_12px_24px_-4px_rgba(245,158,11,0.25)] backdrop-blur-md',
      accentBg: '',
      textColor: 'text-amber-950 font-black',
      iconName: 'fruits',
      progress: 95,
    },
    {
      id: 'drinks',
      name: 'Drinks',
      chineseName: '饮品',
      bgColor: 'bg-gradient-to-br from-cyan-400/50 via-sky-400/55 to-blue-300/65 border border-white/70 shadow-[inset_0_4px_10px_rgba(255,255,255,0.85),0_12px_24px_-4px_rgba(14,165,233,0.25)] backdrop-blur-md',
      accentBg: '',
      textColor: 'text-cyan-950 font-black',
      iconName: 'drinks',
      progress: 100,
    },
    {
      id: 'fish',
      name: 'Fish',
      chineseName: '鱼类',
      bgColor: 'bg-gradient-to-br from-rose-400/50 via-pink-400/55 to-indigo-300/65 border border-white/70 shadow-[inset_0_4px_10px_rgba(255,255,255,0.85),0_12px_24px_-4px_rgba(244,63,94,0.25)] backdrop-blur-md',
      accentBg: '',
      textColor: 'text-rose-950 font-black',
      iconName: 'fish',
      progress: 75,
    },
    {
      id: 'meat',
      name: 'Meat',
      chineseName: '肉类',
      bgColor: 'bg-gradient-to-br from-fuchsia-400/50 via-purple-400/55 to-violet-300/65 border border-white/70 shadow-[inset_0_4px_10px_rgba(255,255,255,0.85),0_12px_24px_-4px_rgba(168,85,247,0.25)] backdrop-blur-md',
      accentBg: '',
      textColor: 'text-purple-950 font-black',
      iconName: 'meat',
      progress: 82,
    }
  ];

  // Expiration Days Helper
  const getDaysLeft = (expiryStr: string) => {
    const today = new Date('2026-06-08');
    const expDate = new Date(expiryStr);
    const diffTime = expDate.getTime() - today.getTime();
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  };

  // Group items by category
  const getCategoryItems = (catId: string) => {
    return items.filter(
      (item) => item.category === catId && 
      item.name.toLowerCase().includes(filterQuery.toLowerCase())
    );
  };

  // Helper to calculate dynamic freshness percentage based on actual items
  const calculateFreshnessPercent = (catId: string) => {
    const catItems = items.filter((item) => item.category === catId);
    if (catItems.length === 0) return 100;
    const freshCount = catItems.filter((i) => i.status === 'fresh').length;
    const warningCount = catItems.filter((i) => i.status === 'warning').length;
    // fresh is valued at 100%, warning is valued at 50%, expired is 0%
    return Math.round(((freshCount * 100) + (warningCount * 50)) / catItems.length);
  };

  const handleAddNewItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newItemName.trim()) return;

    // Calculate future expiry date based on shelf life days
    const today = new Date('2026-06-08');
    today.setDate(today.getDate() + newItemDays);
    const expiryStr = today.toISOString().split('T')[0];
    const addedStr = '2026-06-08';

    // Status assignment
    let status: FoodItem['status'] = 'fresh';
    if (newItemDays <= 0) {
      status = 'critical';
    } else if (newItemDays <= 3) {
      status = 'warning';
    }

    onAddItem({
      name: newItemName,
      category: newItemCategory,
      quantityValue: newItemQuantity,
      quantityUnit: newItemUnit,
      addedDate: addedStr,
      expiryDate: expiryStr,
      status: status,
    });

    // Reset fields
    setNewItemName('');
    setNewItemQuantity(1);
    setNewItemUnit('个');
    setNewItemDays(7);
    setShowAddForm(false);
  };

  return (
    <div className="flex flex-col h-full overflow-y-auto no-scrollbar pb-24 text-stone-900 px-5">
      
      {/* HEADER SECTION - Mirrors My Collections */}
      <div className="flex items-center justify-between pt-6 pb-2">
        <h1 className="text-2xl font-display font-black tracking-tight uppercase text-stone-900 flex items-center gap-1">
          我的食材库
        </h1>
        
        {/* Rounded Pill Plus Button on top-right */}
        <button 
          id="add-direct-btn"
          onClick={() => {
            setShowAddForm(true);
            setNewItemCategory('vegetables');
          }}
          className="w-10 h-10 bg-gradient-to-br from-emerald-400/85 via-lime-400/90 to-green-300/85 rounded-full border border-white/70 shadow-[inset_0_2px_5px_rgba(255,255,255,0.8),0_6px_12px_rgba(34,197,94,0.25)] flex items-center justify-center transition-all active:scale-95 backdrop-blur-md"
        >
          <Plus className="w-6 h-6 text-stone-900" />
        </button>
      </div>

      {/* FILTER SEARCH INPUT BAR */}
      <div className="flex items-center gap-2.5 mt-2 mb-6">
        <div className="relative flex-1">
          <input
            id="collection-filter-input"
            type="text"
            className="w-full bg-white text-stone-800 placeholder-stone-400 text-sm font-sans rounded-xl pl-9 pr-4 py-2.5 border border-stone-200 focus:outline-none focus:ring-0 focus:border-lime-500"
            placeholder="搜索当前收藏集..."
            value={filterQuery}
            onChange={(e) => setFilterQuery(e.target.value)}
          />
          <Search className="absolute left-3 top-3.5 w-4.5 h-4.5 text-stone-400" />
        </div>
        <button 
          id="filter-toggle-btn"
          className="p-2.5 bg-white rounded-xl border border-stone-200 text-stone-800 hover:bg-stone-50 transition-colors shadow-sm"
        >
          <Filter className="w-4.5 h-4.5" />
        </button>
      </div>

      {/* 5 CATEGORY CARDS STACK LIST */}
      <div className="space-y-4">
        {categories.map((cat) => {
          const catItems = getCategoryItems(cat.id);
          const totalCatCount = catItems.length;
          const warningCount = catItems.filter(i => i.status === 'warning' || i.status === 'critical').length;
          const freshness = calculateFreshnessPercent(cat.id);
          const expanded = activeCategory === cat.id;

          return (
            <div 
              id={`collection-card-${cat.id}`}
              key={cat.id} 
              className={`rounded-3xl overflow-hidden hover:scale-[1.01] transition-all ${cat.bgColor}`}
            >
              {/* Card Header clickable to expand */}
              <div 
                id={`collection-header-trigger-${cat.id}`}
                onClick={() => setActiveCategory(expanded ? null : cat.id)}
                className="p-5 flex items-center justify-between cursor-pointer select-none gap-4"
              >
                {/* Real-time Category Vector Icons (Image 12345: Bacon, Fish, Soda, Pear, Broccoli) */}
                <div className="w-15 h-15 rounded-2xl bg-white/80 flex items-center justify-center p-1.5 flex-shrink-0 shadow-inner">
                  <CategoryIcon name={cat.id} className="w-11 h-11" />
                </div>

                <div className="flex-1 min-w-0">
                  {/* Title & Dynamic Expiry State */}
                  <div className="flex items-center justify-between">
                    <h3 className={`text-lg font-display font-black tracking-tight ${cat.textColor}`}>
                      {cat.name}
                    </h3>
                    <span className={`text-sm font-sans font-bold ${cat.textColor}`}>
                      {freshness}%
                    </span>
                  </div>

                  {/* TWO PILLS - EXACTLY MATCHING reference layout */}
                  <div className="flex items-center gap-1.5 mt-2 flex-nowrap">
                    <span className="text-[10px] font-display font-bold px-2 py-0.5 bg-white/70 rounded-full border border-stone-800/10 text-stone-900 pointer-events-none whitespace-nowrap">
                      {cat.chineseName}
                    </span>
                    <span className="text-[10px] font-sans font-bold px-2 py-0.5 bg-white/40 rounded-full text-stone-850 pointer-events-none whitespace-nowrap">
                      {totalCatCount}件食材 {warningCount > 0 ? `(${warningCount}临期)` : ''}
                    </span>
                  </div>
                </div>

                {/* Arrow Button on the bottom-right side of the card header */}
                <div className="flex-shrink-0">
                  <motion.div
                    animate={{ rotate: expanded ? 90 : 0 }}
                    transition={{ type: "spring", stiffness: 200, damping: 15 }}
                    className="w-10 h-10 rounded-full bg-stone-900 flex items-center justify-center text-white shadow-sm"
                  >
                    <ArrowRight className="w-5 h-5" />
                  </motion.div>
                </div>
              </div>

              {/* CARD EXPANDED SECTION */}
              <AnimatePresence initial={false}>
                {expanded && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25, ease: "easeInOut" }}
                    className="border-t border-stone-100 bg-white"
                  >
                    <div className="p-4">
                      {/* Subtitle and Add button inside category drawer */}
                      <div className="flex items-center justify-between mb-3 border-b border-stone-100 pb-2">
                        <span className="text-xs font-display font-bold text-stone-400">
                          {cat.chineseName}库存细明
                        </span>
                        
                        <button 
                          id={`drawer-add-btn-${cat.id}`}
                          onClick={(e) => {
                            e.stopPropagation();
                            setNewItemCategory(cat.id);
                            setShowAddForm(true);
                          }}
                          className="text-xs font-display font-bold text-lime-700 hover:text-lime-900 flex items-center gap-0.5"
                        >
                          + 快速添加
                        </button>
                      </div>

                      {/* Items List */}
                      {catItems.length === 0 ? (
                        <div className="py-6 text-center text-stone-400 text-xs">
                          没有在此分类下找到食材。点击右上角“快速添加”来存放！
                        </div>
                      ) : (
                        <div className="space-y-2">
                          {catItems.map((item) => {
                            const days = getDaysLeft(item.expiryDate);
                            
                            // Color mapping for traffic lights
                            // Green: fresh, Yellow: warning, Red: expired
                            const statusThemes = {
                              fresh: {
                                ring: 'ring-emerald-400 bg-emerald-50 text-emerald-700 border-emerald-300',
                                dot: 'bg-emerald-500',
                                textColor: 'text-emerald-700',
                                label: '新鲜良好',
                              },
                              warning: {
                                ring: 'ring-amber-400 bg-amber-50 text-amber-700 border-amber-300',
                                dot: 'bg-amber-500',
                                textColor: 'text-amber-700',
                                label: '临期提醒',
                              },
                              critical: {
                                ring: 'ring-rose-500 bg-rose-50 text-rose-700 border-rose-300',
                                dot: 'bg-rose-600',
                                textColor: 'text-rose-600',
                                label: '需快处理',
                              }
                            };
                            const theme = statusThemes[item.status] || statusThemes.fresh;

                            return (
                              <div 
                                id={`collection-row-${item.id}`}
                                key={item.id} 
                                className="flex items-center justify-between bg-stone-50 rounded-2xl border border-stone-200/80 p-3 shadow-sm hover:border-lime-500/50 transition-colors flex-nowrap gap-2"
                              >
                                {/* Left contents: Category mini icon and Info */}
                                <div className="flex items-center gap-3 min-w-0 flex-1">
                                  {/* Custom miniature dynamic icon */}
                                  <div className="p-1.5 bg-white rounded-xl relative shadow-inner flex-shrink-0">
                                    <span className={`absolute top-0 right-0 w-2.5 h-2.5 rounded-full ${theme.dot} border border-white`}></span>
                                    <CategoryIcon 
                                      name={item.name.includes('苹果') ? 'apple' : item.name.includes('柠檬') ? 'lemon' : item.category} 
                                      className="w-8 h-8" 
                                    />
                                  </div>
                                  
                                  <div className="min-w-0 flex-1">
                                    <div className="text-xs font-display font-bold text-stone-900 flex items-center gap-1.5 flex-nowrap min-w-0">
                                      <span className="truncate">{item.name}</span>
                                      {/* TRAFFIC LIGHT LEVEL BADGE */}
                                      <span className={`text-[8px] font-sans font-bold px-1.5 py-0.5 rounded border ${theme.textColor} ${theme.ring} whitespace-nowrap flex-shrink-0`}>
                                        {theme.label}
                                      </span>
                                    </div>
                                    <div className="text-[10px] text-stone-400 font-sans mt-0.5">
                                      <div className="text-stone-400">保质截止:</div>
                                      <div className="flex items-center gap-1 mt-0.5 whitespace-nowrap">
                                        <span className="text-stone-500 font-medium">{item.expiryDate}</span>
                                        <span>•</span>
                                        <span className={days < 0 ? 'text-red-500 font-bold' : days < 3 ? 'text-amber-500 font-bold' : 'text-stone-400 font-sans'}>
                                          {days < 0 ? `过期 ${Math.abs(days)} 天` : `剩 ${days} 天`}
                                        </span>
                                      </div>
                                    </div>
                                  </div>
                                </div>

                                {/* Right Quantity controllers & actions */}
                                <div className="flex items-center gap-2 flex-shrink-0">
                                  <div className="flex items-center border border-stone-300 rounded-xl bg-white overflow-hidden shadow-sm h-8 flex-nowrap">
                                    <button 
                                      id={`quantity-minus-btn-${item.id}`}
                                      onClick={() => onUpdateQuantity(item.id, Math.max(0, item.quantityValue - 1))}
                                      className="px-2.5 text-stone-500 hover:bg-stone-100 font-extrabold text-sm flex items-center justify-center focus:outline-none"
                                    >
                                      -
                                    </button>
                                    <span className="px-2 text-xs font-sans font-bold text-stone-800 whitespace-nowrap">
                                      {item.quantityValue}{item.quantityUnit}
                                    </span>
                                    <button 
                                      id={`quantity-plus-btn-${item.id}`}
                                      onClick={() => onUpdateQuantity(item.id, item.quantityValue + 1)}
                                      className="px-2.5 text-stone-500 hover:bg-stone-100 font-extrabold text-sm flex items-center justify-center focus:outline-none"
                                    >
                                      +
                                    </button>
                                  </div>

                                  <button 
                                    id={`delete-item-btn-${item.id}`}
                                    onClick={() => onDeleteItem(item.id)}
                                    className="p-1.5 bg-rose-50 hover:bg-rose-100 border border-rose-200 hover:border-rose-400 text-rose-500 rounded-xl transition-colors h-8 w-8 flex items-center justify-center"
                                    title="删除"
                                  >
                                    <Trash2 className="w-4 h-4" />
                                  </button>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>

      {/* STYLISH ADD ITEM POPUP DIALOG FORM */}
      <AnimatePresence>
        {showAddForm && (
          <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 bg-stone-900/40 backdrop-blur-sm">
            {/* Modal Dialog Content */}
            <motion.div
              initial={{ scale: 0.95, y: 50, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.95, y: 50, opacity: 0 }}
              className="bg-white rounded-3xl border border-stone-100 w-full max-w-sm overflow-hidden shadow-2xl text-stone-850"
            >
              <div className="bg-gradient-to-r from-emerald-400/85 to-lime-400/85 p-4 border-b border-emerald-500/20 flex items-center justify-between backdrop-blur-md">
                <span className="text-base font-display font-extrabold text-stone-900 flex items-center gap-1.5">
                  <Sparkles className="w-5 h-5" />
                  新食材入库通知
                </span>
                <button 
                  id="close-add-form-btn"
                  onClick={() => setShowAddForm(false)} 
                  className="p-1 bg-white hover:bg-stone-5 border border-stone-200 rounded-full text-stone-800 transition-transform hover:rotate-90"
                >
                  <X className="w-4.5 h-4.5" />
                </button>
              </div>

              {/* Form container */}
              <form onSubmit={handleAddNewItem} className="p-5 space-y-4">
                
                {/* 1. Item Name */}
                <div>
                  <label className="block text-xs font-display font-bold text-stone-700 mb-1.5">食材名称</label>
                  <input
                    id="add-item-name-input"
                    type="text"
                    required
                    value={newItemName}
                    onChange={(e) => setNewItemName(e.target.value)}
                    className="w-full border border-stone-205 text-stone-800 bg-stone-50 rounded-xl p-2.5 text-sm focus:outline-none focus:border-lime-500"
                    placeholder="如：西兰花、三文鱼、圣女果..."
                  />
                </div>

                {/* 2. Item Category Selection */}
                <div>
                  <label className="block text-xs font-display font-bold text-stone-700 mb-1.5">所属品类</label>
                  <div className="grid grid-cols-5 gap-1.5">
                    {categories.map((c) => (
                      <button
                        id={`category-select-btn-${c.id}`}
                        key={c.id}
                        type="button"
                        onClick={() => setNewItemCategory(c.id as FoodItem['category'])}
                        className={`py-2 rounded-xl border border-stone-200 text-[10px] font-display font-bold transition-all flex flex-col items-center gap-1 ${
                          newItemCategory === c.id 
                            ? `${c.bgColor} text-stone-900 scale-105 shadow-sm` 
                            : 'bg-white text-stone-550'
                        }`}
                      >
                        <CategoryIcon name={c.id} className="w-5 h-5" />
                        <span>{c.chineseName}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* 3. Quantity Input & Unit */}
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-display font-bold text-stone-700 mb-1.5">初始数量</label>
                    <input
                      id="add-item-quantity-input"
                      type="number"
                      required
                      min={1}
                      value={newItemQuantity}
                      onChange={(e) => setNewItemQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                      className="w-full border border-stone-200 text-stone-800 bg-stone-50 rounded-xl p-2.5 text-xs font-sans focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-display font-bold text-stone-700 mb-1.5">计量单位</label>
                    <select
                      id="add-item-unit-select"
                      value={newItemUnit}
                      onChange={(e) => setNewItemUnit(e.target.value)}
                      className="w-full border border-stone-200 text-stone-800 bg-stone-50 rounded-xl p-2.5 text-xs focus:outline-none"
                    >
                      <option value="个">个</option>
                      <option value="g">g</option>
                      <option value="瓶">瓶</option>
                      <option value="条">条</option>
                      <option value="包">包</option>
                      <option value="颗">颗</option>
                    </select>
                  </div>
                </div>

                {/* 4. Fresh Shelf Life days */}
                <div>
                  <label className="block text-xs font-display font-bold text-stone-700 mb-1.5">
                    预估保质天数: <span className="font-sans text-lime-600 font-bold">{newItemDays}</span> 天
                  </label>
                  <input
                    id="add-item-days-range"
                    type="range"
                    min={1}
                    max={30}
                    value={newItemDays}
                    onChange={(e) => setNewItemDays(parseInt(e.target.value))}
                    className="w-full h-2 bg-stone-200 rounded-lg appearance-none cursor-pointer accent-lime-500"
                  />
                  <div className="flex justify-between text-[9px] text-stone-400 font-sans mt-1">
                    <span>1天 (急用)</span>
                    <span>14天 (冷藏)</span>
                    <span>30天 (冰冻)</span>
                  </div>
                </div>

                {/* submit Button */}
                <button
                  id="add-item-submit-btn"
                  type="submit"
                  className="w-full py-3 bg-stone-900 text-white rounded-xl border border-stone-900 font-display font-extrabold text-sm hover:bg-stone-850 active:scale-[0.98] shadow-sm transition-all"
                >
                  放入冰箱并开始保质追踪
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
};
