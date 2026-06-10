import React, { useState } from 'react';
import { Home, Grid, Scan, BookOpen, Wifi, Battery, AlertCircle, Heart, Award, Sparkles, X, Check } from 'lucide-react';
import { FoodItem, Recipe, ShoppingItem } from './types';
import { Dashboard } from './components/Dashboard';
import { MyCollections } from './components/MyCollections';
import { Recipes } from './components/Recipes';
import { FridgeAnimation } from './components/FridgeAnimation';
import { motion, AnimatePresence } from 'motion/react';

// Simulated default mock inventory matching categories (Vegetables, Fruits, Drinks, Fish, Meat)
const INITIAL_INVENTORY: FoodItem[] = [
  {
    id: 'food_1',
    name: '有机西兰花',
    category: 'vegetables',
    quantityValue: 1,
    quantityUnit: '个',
    addedDate: '2026-06-05',
    expiryDate: '2026-06-15', // 7 days left -> fresh
    status: 'fresh',
  },
  {
    id: 'food_2',
    name: '清甜白玉苹果',
    category: 'fruits',
    quantityValue: 4,
    quantityUnit: '个',
    addedDate: '2026-06-01',
    expiryDate: '2026-06-20', // fresh
    status: 'fresh',
  },
  {
    id: 'food_3',
    name: '极佳元气苏打水',
    category: 'drinks',
    quantityValue: 2,
    quantityUnit: '瓶',
    addedDate: '2026-06-07',
    expiryDate: '2026-06-30', // fresh
    status: 'fresh',
  },
  {
    id: 'food_4',
    name: '挪威冰鲜三文鱼',
    category: 'fish',
    quantityValue: 1,
    quantityUnit: '条',
    addedDate: '2026-06-03',
    expiryDate: '2026-06-09', // 1 day left -> warning
    status: 'warning',
  },
  {
    id: 'food_5',
    name: '传统烟熏咸培根',
    category: 'meat',
    quantityValue: 1,
    quantityUnit: '包',
    addedDate: '2026-05-20',
    expiryDate: '2026-06-06', // expired 2 days ago -> critical
    status: 'critical',
  },
  {
    id: 'food_6',
    name: '蜜炼柠檬果片',
    category: 'fruits',
    quantityValue: 2,
    quantityUnit: '颗',
    addedDate: '2026-06-05',
    expiryDate: '2026-06-08', // warning (0 days left)
    status: 'warning',
  }
];

// Initial shopping list from "想吃什么" screenshot
const INITIAL_SHOPPING: ShoppingItem[] = [
  { id: 'shop_1', name: '优质食用植物油', category: 'main', checked: false },
  { id: 'shop_2', name: '深海大明虾', category: 'meat', checked: false },
  { id: 'shop_3', name: '香脆鸡翅中', category: 'meat', checked: false },
  { id: 'shop_4', name: '老姜生姜片', category: 'vegetable', checked: false },
  { id: 'shop_5', name: '大花大葱白', category: 'vegetable', checked: false },
  { id: 'shop_6', name: '原酿鲜蚝油', category: 'condiment', checked: false },
  { id: 'shop_7', name: '加碘精制食盐', category: 'condiment', checked: false }
];

export default function App() {
  const [activeTab, setActiveTab] = useState<'home' | 'collections' | 'recipes' | 'scan'>('home');
  const [inventory, setInventory] = useState<FoodItem[]>(INITIAL_INVENTORY);
  const [shoppingList, setShoppingList] = useState<ShoppingItem[]>(INITIAL_SHOPPING);
  const [searchValue, setSearchValue] = useState('');
  
  // Custom toast notifications queue
  const [toast, setToast] = useState<{ id: string; message: string; type: 'success' | 'info' | 'error' } | null>(null);

  const triggerToast = (msg: string, type: 'success' | 'info' | 'error' = 'success') => {
    const id = Date.now().toString();
    setToast({ id, message: msg, type });
    // Auto dismissing
    setTimeout(() => {
      setToast(prev => prev?.id === id ? null : prev);
    }, 4000);
  };

  // Helper date utility
  const getDaysLeft = (expiryStr: string) => {
    const today = new Date('2026-06-08');
    const expDate = new Date(expiryStr);
    const diffTime = expDate.getTime() - today.getTime();
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  };

  // Inventory logic
  const handleAddItem = (newItem: Omit<FoodItem, 'id'>) => {
    const freshDays = getDaysLeft(newItem.expiryDate);
    let status: FoodItem['status'] = 'fresh';
    if (freshDays < 0) {
      status = 'critical';
    } else if (freshDays <= 3) {
      status = 'warning';
    }

    const item: FoodItem = {
      ...newItem,
      id: `food_${Date.now()}`,
      status: status,
    };

    setInventory(prev => [item, ...prev]);
    triggerToast(`🛒 成功存入：[${newItem.name}] x ${newItem.quantityValue}，新鲜追踪开始！`);
  };

  const handleDeleteItem = (id: string) => {
    const targetItem = inventory.find(i => i.id === id);
    if (!targetItem) return;
    setInventory(prev => prev.filter(item => item.id !== id));
    triggerToast(`🗑️ 已从库存清理：[${targetItem.name}]`);
  };

  const handleUpdateQuantity = (id: string, newVal: number) => {
    if (newVal <= 0) {
      handleDeleteItem(id);
      return;
    }
    setInventory(prev =>
      prev.map(item => (item.id === id ? { ...item, quantityValue: newVal } : item))
    );
  };

  // Safe barcode scan append
  const handleAddScannedFood = (name: string, category: FoodItem['category'], unit: string) => {
    // Generate standard expiry based on category suggestions
    const shelfLifeMap = {
      vegetables: 7,
      fruits: 10,
      drinks: 20,
      fish: 3,
      meat: 5,
    };
    const shelfDays = shelfLifeMap[category] || 7;
    const today = new Date('2026-06-08');
    today.setDate(today.getDate() + shelfDays);
    const futureDateStr = today.toISOString().split('T')[0];

    handleAddItem({
      name,
      category,
      quantityValue: 1,
      quantityUnit: unit,
      addedDate: '2026-06-08',
      expiryDate: futureDateStr,
      status: 'fresh'
    });
  };

  // Shopping list actions
  const handleAddShoppingItem = (name: string, category: ShoppingItem['category']) => {
    const isDuplicate = shoppingList.some(item => item.name.toLowerCase() === name.toLowerCase());
    if (isDuplicate) {
      triggerToast(`📝 [${name}] 已处于购物清单采购计划中！`, 'info');
      return;
    }

    const newItem: ShoppingItem = {
      id: `shop_${Date.now()}`,
      name,
      category,
      checked: false
    };
    setShoppingList(prev => [...prev, newItem]);
    triggerToast(`🛍️ 清单追加：[${name}]，可随时按类勾选去超市采购`);
  };

  const handleRemoveShoppingItem = (id: string) => {
    setShoppingList(prev => prev.filter(item => item.id !== id));
  };

  const handleToggleShoppingCheck = (id: string) => {
    setShoppingList(prev =>
      prev.map(item => (item.id === id ? { ...item, checked: !item.checked } : item))
    );
  };

  // "立即烹饪" deduction engine
  const handleCookRecipe = (recipe: Recipe) => {
    // Audit ingredients
    const missingIngredients: string[] = [];
    const updateTasks: { id: string; currentVal: number; cost: number; name: string }[] = [];

    recipe.ingredients.forEach(ingredient => {
      if (ingredient.category === 'other') return; // skip condiments check

      // Search valid matching food
      const matchedFood = inventory.find(
        food => 
          (food.name.toLowerCase().includes(ingredient.name.toLowerCase()) || 
          ingredient.name.toLowerCase().includes(food.name.toLowerCase())) &&
          food.quantityValue > 0
      );

      if (matchedFood) {
        updateTasks.push({
          id: matchedFood.id,
          currentVal: matchedFood.quantityValue,
          cost: 1, // deduct 1 count or portion
          name: matchedFood.name
        });
      } else {
        missingIngredients.push(ingredient.name);
      }
    });

    // Case 1: missing items and cannot cook
    if (missingIngredients.length > 0) {
      triggerToast(`⚠️ 抱歉，库存原料不足以支撑 [${recipe.name}]。已自动补推缺失食材至下方购物清单中！`, 'error');
      
      // Auto-add those missing pieces to the shopping list
      missingIngredients.forEach(ingName => {
        let cat: ShoppingItem['category'] = 'vegetable';
        if (ingName.includes('培根') || ingName.includes('鸡') || ingName.includes('虾')) cat = 'meat';
        handleAddShoppingItem(ingName, cat);
      });
      return;
    }

    // Case 2: successfully cook and execute deductions
    updateTasks.forEach(task => {
      handleUpdateQuantity(task.id, task.currentVal - task.cost);
    });

    triggerToast(`🎉 享用美味！[${recipe.name}] 制作享用大成功，扣减耗材：${updateTasks.map(t => t.name).join(', ')}`, 'success');
  };

  // Nav trigger from dashboard buttons
  const handleManualNavigate = (tab: 'home' | 'collections' | 'recipes' | 'scan') => {
    setActiveTab(tab);
  };

  // Global search input filters
  const filteredInventoryItems = inventory.filter(item =>
    item.name.toLowerCase().includes(searchValue.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-tr from-[#fffbeb] via-[#fef3c7] to-[#fff7ed] font-sans antialiased relative overflow-hidden flex flex-col items-center justify-center sm:py-6 sm:px-4">
      
      {/* Dynamic Background aura details - warm amber orange schemas */}
      <div className="absolute top-[-20%] left-[-25%] w-[680px] h-[680px] rounded-full bg-amber-400/15 filter blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[580px] h-[580px] rounded-full bg-orange-300/15 filter blur-[90px] pointer-events-none"></div>

      {/* CLEAN APP CONTAINER */}
      <div className="relative w-full h-full min-h-screen sm:min-h-[844px] sm:max-w-[412px] sm:h-[844px] sm:rounded-3xl sm:border sm:border-stone-200/50 sm:shadow-2xl overflow-hidden bg-white flex flex-col z-10">

        {/* DYNAMICS APP MICRO-TOAST SYSTEM COMPONENT */}
        <AnimatePresence>
          {toast && (
            <motion.div
              initial={{ opacity: 0, y: -60 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -60 }}
              className="absolute top-4 inset-x-4 z-50"
            >
              <div className={`p-3.5 rounded-2xl border border-stone-200/60 shadow-lg text-[#1c1917] text-xs font-display font-extrabold flex items-center justify-between gap-2 ${
                toast.type === 'error' ? 'bg-rose-100' : toast.type === 'info' ? 'bg-amber-100' : 'bg-[#bef264]'
              }`}>
                <span>{toast.message}</span>
                <button 
                  id="dismiss-toast"
                  onClick={() => setToast(null)} 
                  className="bg-white/80 hover:bg-white text-stone-900 text-[10px] font-bold p-1 rounded-full border border-stone-200 transition-transform hover:scale-105"
                >
                  ✕
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* MAIN VIEWS VIEWPORT AREA WITH SMOOTH LAYOUT WRAPPINGS */}
        <div className="flex-1 overflow-hidden bg-[#fffcf6] relative">
          
          {activeTab === 'home' && (
            <Dashboard 
              items={filteredInventoryItems}
              onSearchChange={setSearchValue}
              searchValue={searchValue}
              onNavigate={handleManualNavigate}
              onDeleteItem={handleDeleteItem}
            />
          )}

          {activeTab === 'collections' && (
            <MyCollections
              items={inventory}
              onAddItem={handleAddItem}
              onDeleteItem={handleDeleteItem}
              onUpdateQuantity={handleUpdateQuantity}
            />
          )}

          {activeTab === 'recipes' && (
            <Recipes
              items={inventory}
              shoppingList={shoppingList}
              onAddShoppingItem={handleAddShoppingItem}
              onRemoveShoppingItem={handleRemoveShoppingItem}
              onCookRecipe={handleCookRecipe}
              onToggleShoppingCheck={handleToggleShoppingCheck}
            />
          )}

          {activeTab === 'scan' && (
            <FridgeAnimation
              onAddScannedFood={handleAddScannedFood}
              onNavigate={handleManualNavigate}
            />
          )}

        </div>

        {/* SMART FLOATING BOTTOM NAVIGATION TAB MENU */}
        <div className="absolute bottom-0 inset-x-0 h-[72px] bg-white/95 backdrop-blur-md border-t border-stone-100 pb-3 flex justify-around items-center px-4 z-30">
          
          {/* TAB 1: 首页 */}
          <button
            id="tab-home"
            onClick={() => setActiveTab('home')}
            className={`flex flex-col items-center justify-center gap-0.5 w-16 transition-all relative ${
              activeTab === 'home' ? 'text-lime-600 scale-102 font-extrabold' : 'text-stone-400 hover:text-stone-700'
            }`}
          >
            <Home className="w-5 h-5 stroke-[2.2]" />
            <span className="text-[9px] font-sans">首页</span>
            {activeTab === 'home' && (
              <motion.span layoutId="activeDot" className="absolute -bottom-1.5 w-1 h-1 rounded-full bg-lime-500" />
            )}
          </button>

          {/* TAB 2: 食材库 */}
          <button
            id="tab-collections"
            onClick={() => setActiveTab('collections')}
            className={`flex flex-col items-center justify-center gap-0.5 w-16 transition-all relative ${
              activeTab === 'collections' ? 'text-lime-600 scale-102 font-extrabold' : 'text-stone-400 hover:text-stone-700'
            }`}
          >
            <Grid className="w-5 h-5 stroke-[2.2]" />
            <span className="text-[9px] font-sans">食材库</span>
            {activeTab === 'collections' && (
              <motion.span layoutId="activeDot" className="absolute -bottom-1.5 w-1 h-1 rounded-full bg-lime-500" />
            )}
          </button>

          {/* TAB 3: 智能扫描 (CENTER SPOTLIGHT BUTTON) */}
          <div className="relative -top-3">
            <div className="absolute inset-0 bg-lime-400/20 rounded-full filter blur-md animate-pulse"></div>
            <button
              id="tab-scan"
              onClick={() => setActiveTab('scan')}
              className={`relative z-10 w-13 h-13 rounded-full flex flex-col items-center justify-center transition-all border border-white/70 backdrop-blur-md ${
                activeTab === 'scan' 
                  ? 'bg-gradient-to-br from-amber-300/85 via-yellow-400/95 to-amber-200/85 text-stone-950 shadow-[inset_0_3px_8px_rgba(255,255,255,0.85),0_8px_20px_rgba(245,158,11,0.35)] scale-105' 
                  : 'bg-gradient-to-br from-emerald-400/85 via-lime-400/90 to-green-300/85 text-stone-950 shadow-[inset_0_3px_8px_rgba(255,255,255,0.85),0_8px_20px_rgba(34,197,94,0.3)] hover:translate-y-[-1px]'
              }`}
            >
              <Scan className="w-5.5 h-5.5 stroke-[2.5]" />
              <span className="text-[8px] font-sans font-extrabold tracking-wide">智能仓</span>
            </button>
          </div>

          {/* TAB 4: 食谱 / 想吃什么 */}
          <button
            id="tab-recipes"
            onClick={() => setActiveTab('recipes')}
            className={`flex flex-col items-center justify-center gap-0.5 w-16 transition-all relative ${
              activeTab === 'recipes' ? 'text-lime-600 scale-102 font-extrabold' : 'text-stone-400 hover:text-stone-700'
            }`}
          >
            <BookOpen className="w-5 h-5 stroke-[2.2]" />
            <span className="text-[9px] font-sans">搭配食谱</span>
            {activeTab === 'recipes' && (
              <motion.span layoutId="activeDot" className="absolute -bottom-1.5 w-1 h-1 rounded-full bg-lime-500" />
            )}
          </button>

        </div>
        
      </div>

      {/* FOOTER DESKTOP BRAND BRANDING ACCENT */}
      <div className="mt-4 text-[10px] text-stone-400 font-sans tracking-widest text-center select-none hidden sm:block">
        FOODTRACK CONTAINER SHELL — PLATFORM READY v1.0.3
      </div>

    </div>
  );
}
