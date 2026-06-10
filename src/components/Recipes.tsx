import React, { useState } from 'react';
import { Search, ChevronRight, CheckCircle2, AlertTriangle, Play, Sparkles, Trash2, Check, ShoppingCart, ShoppingBag, Plus, X, ChefHat, Beef, Salad } from 'lucide-react';
import { FoodItem, Recipe, ShoppingItem } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import broccoliSaladImg from '../assets/images/michelin_broccoli_salad_1781028165936.png';
import baconPearRollsImg from '../assets/images/michelin_bacon_pear_1781028188108.png';

interface RecipesProps {
  items: FoodItem[];
  shoppingList: ShoppingItem[];
  onAddShoppingItem: (name: string, cat: ShoppingItem['category']) => void;
  onRemoveShoppingItem: (id: string) => void;
  onCookRecipe: (recipe: Recipe) => void;
  onToggleShoppingCheck: (id: string) => void;
}

export const Recipes: React.FC<RecipesProps> = ({
  items,
  shoppingList,
  onAddShoppingItem,
  onRemoveShoppingItem,
  onCookRecipe,
  onToggleShoppingCheck,
}) => {
  const [selectedRecipeIndex, setSelectedRecipeIndex] = useState(0);
  const [searchOpen, setSearchOpen] = useState(false);
  const [recipeSearchQuery, setRecipeSearchQuery] = useState('');
  
  // States to add new items in the shopping list
  const [newShopName, setNewShopName] = useState('');
  const [newShopCategory, setNewShopCategory] = useState<ShoppingItem['category']>('main');

  // Static list of Recipes
  const recipesList: Recipe[] = [
    {
      id: 'rec1',
      name: '健康轻食西兰花沙拉',
      subtitle: '低卡清脆 膳食纤维天花板 🌱',
      prepTime: '10分钟',
      difficulty: '简单',
      color: 'bg-[#bef264]/10 border-2 border-[#bef264]',
      accentColor: 'bg-[#bef264]',
      matchPercentage: 100,
      image: broccoliSaladImg,
      ingredients: [
        { name: '西兰花', requiredQuantity: '200g', category: 'vegetables', available: false },
        { name: '苹果', requiredQuantity: '1个', category: 'fruits', available: false },
        { name: '食用油', requiredQuantity: '10g', category: 'other', available: true } // Condiment/pantry standard
      ],
      instructions: [
        '洗净西兰花，切成小朵。',
        '烧开一锅热水，加入食盐，将西兰花焯水1-2分钟后捞起，过凉开水锁住清脆色泽。',
        '苹果去皮切小丁，与西兰花混合。',
        '淋入沙拉汁/低盐食用油调味即可享用！'
      ]
    },
    {
      id: 'rec2',
      name: '香脆培根卷鸭梨',
      subtitle: '咸甜交织 酥透风味名菜 🥓',
      prepTime: '15分钟',
      difficulty: '中等',
      color: 'bg-amber-100/30 border-2 border-amber-400',
      accentColor: 'bg-amber-400',
      matchPercentage: 0,
      image: baconPearRollsImg,
      ingredients: [
        { name: '培根', requiredQuantity: '150g', category: 'meat', available: false },
        { name: '鸭梨', requiredQuantity: '1个', category: 'fruits', available: false }
      ],
      instructions: [
        '鸭梨削皮分切成8个长条舟状。',
        '将培根薄片对切，包裹在鸭梨条外面。',
        '平底锅中不放油，中小火慢煎培根卷至两面焦香酥脆。',
        '撒黑胡椒碎拌匀出锅。'
      ]
    },
    {
      id: 'rec3',
      name: '香烤黄金三文鱼',
      subtitle: '深海Omega-3 滋补元气抗氧化 🐟',
      prepTime: '20分钟',
      difficulty: '中等',
      color: 'bg-cyan-50 border-2 border-cyan-400',
      accentColor: 'bg-[#67e8f9]',
      matchPercentage: 0,
      ingredients: [
        { name: '鲜美三文鱼', requiredQuantity: '300g', category: 'fish', available: false },
        { name: '生姜', requiredQuantity: '15g', category: 'other', available: false }
      ],
      instructions: [
        '三文鱼排用厨房纸，吸干水分。表面抹少许盐与生姜。',
        '放入平底锅，鱼皮朝下中火香煎3分钟呈金黄。',
        '翻面继续煎1.5分钟至封釉。',
        '搭配一点新鲜橙汁做饰合盘。'
      ]
    },
    {
      id: 'rec4',
      name: '海岛椰香苏打茶',
      subtitle: '冰凉透心 清脆微甘活力茶饮 🍹',
      prepTime: '5分钟',
      difficulty: '简单',
      color: 'bg-[#c084fc]/10 border-2 border-[#c084fc]',
      accentColor: 'bg-[#c084fc]',
      matchPercentage: 0,
      ingredients: [
        { name: '气泡苏打水', requiredQuantity: '1瓶', category: 'drinks', available: false },
        { name: '鸭梨', requiredQuantity: '1个', category: 'fruits', available: false }
      ],
      instructions: [
        '将鸭梨切块榨泥备用。',
        '杯底倒入新鲜鸭梨蓉与碎冰。',
        '优雅地倒入充满气泡的冰镇苏打水。',
        '搅拌均匀，点缀薄荷叶。'
      ]
    }
  ];

  // Logic to evaluate current matches dynamically depending on real inventory
  const evaluatedRecipes = recipesList.map((recipe) => {
    let matchedCount = 0;
    const updatedIngredients = recipe.ingredients.map((ing) => {
      // Check if a matching item exists in inventory with > 0 quantity
      const inInventory = items.some(
        (food) => 
          (food.name.toLowerCase().includes(ing.name.toLowerCase()) || 
          ing.name.toLowerCase().includes(food.name.toLowerCase())) &&
          food.quantityValue > 0
      );
      
      if (inInventory || ing.category === 'other') {
        matchedCount++;
        return { ...ing, available: true };
      }
      return { ...ing, available: false };
    });

    const percent = Math.round((matchedCount / recipe.ingredients.length) * 100);
    return {
      ...recipe,
      ingredients: updatedIngredients,
      matchPercentage: percent
    };
  });

  // Filter recipes according to query search
  const filteredRecipes = evaluatedRecipes.filter(r => 
    r.name.toLowerCase().includes(recipeSearchQuery.toLowerCase()) ||
    r.subtitle.toLowerCase().includes(recipeSearchQuery.toLowerCase())
  );

  // Shopping list categorization
  const shoppingByGroup = {
    main: shoppingList.filter((i) => i.category === 'main'),
    meat: shoppingList.filter((i) => i.category === 'meat'),
    vegetable: shoppingList.filter((i) => i.category === 'vegetable'),
    condiment: shoppingList.filter((i) => i.category === 'condiment')
  };

  const handleCreateShopping = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newShopName.trim()) return;
    onAddShoppingItem(newShopName, newShopCategory);
    setNewShopName('');
  };

  const currentRecipe = filteredRecipes[selectedRecipeIndex] || filteredRecipes[0] || evaluatedRecipes[0];

  return (
    <div className="flex flex-col h-full overflow-y-auto no-scrollbar pb-24 text-stone-900 px-5">
      
      {/* 1. HEADER TITLE - Image 9 "想吃点什么?" layout */}
      <div className="pt-6 pb-2 flex items-center justify-between">
        <h1 className="text-2xl font-display font-black tracking-tight uppercase text-stone-900">
          想吃点什么？
        </h1>
        
        {/* Toggleable Recipe Search Input */}
        <button 
          id="recipe-search-toggle"
          onClick={() => setSearchOpen(!searchOpen)}
          className={`p-2.5 rounded-xl border border-stone-200 transition-all ${
            searchOpen ? 'bg-amber-300 text-stone-900 shadow-sm' : 'bg-white text-stone-700'
          }`}
        >
          <Search className="w-5 h-5" />
        </button>
      </div>

      {searchOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-4"
        >
          <input
            id="recipe-search-input"
            type="text"
            className="w-full bg-white text-stone-800 placeholder-stone-400 text-xs font-sans rounded-xl p-3 border border-stone-205 focus:outline-none focus:ring-2 focus:ring-amber-400/20"
            placeholder="搜索美味菜谱配方，如：西兰花沙拉..."
            value={recipeSearchQuery}
            onChange={(e) => {
              setRecipeSearchQuery(e.target.value);
              setSelectedRecipeIndex(0); // reset page pointer
            }}
          />
        </motion.div>
      )}

      {/* 2. RECIPE HORIZONTAL SCROLLER */}
      <div className="relative mb-6">
        <div className="flex gap-4 overflow-x-auto no-scrollbar py-2 px-1">
          {filteredRecipes.length === 0 ? (
            <div className="text-center py-6 text-stone-400 text-xs w-full">
              没有搜索到相应食谱，请尝试其他词。
            </div>
          ) : (
            filteredRecipes.map((recipe, index) => {
              const active = index === selectedRecipeIndex;
              
              // Get nice emoji thumbnails or mini graphics
              const emojiThumb = recipe.id === 'rec1' ? '🥗' : recipe.id === 'rec2' ? '🥓' : recipe.id === 'rec3' ? '🐟' : '🍹';

              return (
                <div 
                  id={`recipe-card-carousel-${recipe.id}`}
                  key={recipe.id}
                  onClick={() => setSelectedRecipeIndex(index)}
                  className={`flex-shrink-0 w-52 rounded-2xl border cursor-pointer shadow-sm hover:shadow-md transition-all overflow-hidden bg-white ${
                    active 
                      ? 'scale-[1.015] border-amber-400 ring-2 ring-amber-400/10' 
                      : 'border-stone-200 opacity-85 hover:opacity-100'
                  }`}
                >
                  {/* Recipe Cover Image or Placeholder */}
                  {recipe.image ? (
                    <div className="w-full h-24 overflow-hidden relative border-b border-stone-100 bg-stone-150">
                      <img 
                        src={recipe.image} 
                        alt={recipe.name} 
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute top-2 left-2 text-[9px] bg-white/95 px-2 py-0.5 rounded-full font-bold border border-stone-100 shadow-xs text-stone-850">
                        {recipe.prepTime}
                      </div>
                    </div>
                  ) : (
                    <div className="w-full h-24 bg-amber-50/20 flex items-center justify-between px-4 border-b border-stone-100 relative">
                      <span className="text-[10px] font-sans font-bold bg-white px-2 py-0.5 rounded-full border border-stone-205">
                        {recipe.prepTime}
                      </span>
                    </div>
                  )}

                  <div className="p-3">
                    <h3 className="text-sm font-display font-black text-stone-900 tracking-tight leading-snug line-clamp-1">
                      {recipe.name}
                    </h3>
                    <p className="text-[10px] text-stone-500 mt-0.5 line-clamp-1 font-sans font-medium">
                      {recipe.subtitle}
                    </p>

                    <div className="mt-3 flex items-center justify-between">
                      <span className="text-[9px] font-sans font-bold uppercase tracking-wider text-stone-400">
                        匹配度
                      </span>
                      <span className={`text-[10px] font-sans font-black ${recipe.matchPercentage === 100 ? 'text-lime-600' : 'text-amber-600'}`}>
                        {recipe.matchPercentage}%
                      </span>
                    </div>

                    {/* Progress Line */}
                    <div className="w-full bg-stone-100 h-1.5 rounded-full mt-1.5 overflow-hidden border border-stone-200">
                      <div 
                        className={`h-full ${recipe.matchPercentage === 100 ? 'bg-lime-400' : 'bg-amber-400'}`}
                        style={{ width: `${recipe.matchPercentage}%` }}
                      />
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* ACTIVE RECIPE DETAILS EXPANSION */}
      {currentRecipe && (
        <div id="active-recipe-details" className="bg-white rounded-2xl border border-stone-200 shadow-sm p-5 mb-8">

          <div className="flex items-center justify-between flex-wrap gap-2">
            <div>
              <span className="text-[9px] font-sans font-bold px-2 py-0.5 bg-stone-100 rounded border border-stone-200 text-stone-500 uppercase">
                {currentRecipe.difficulty}难度
              </span>
              <h2 className="text-xl font-display font-extrabold text-stone-900 mt-1">
                {currentRecipe.name}
              </h2>
            </div>
            
            {/* COOK NOW TRIGGER BUTTON */}
            <button 
              id="recipe-cook-btn"
              onClick={() => onCookRecipe(currentRecipe)}
              className="px-4 py-2.5 bg-gradient-to-br from-emerald-400/80 via-lime-400/85 to-green-300/80 border border-white/75 shadow-[inset_0_4px_10px_rgba(255,255,255,0.85),0_8px_16px_-4px_rgba(34,197,94,0.3)] text-emerald-955 font-display font-black text-xs rounded-xl flex items-center gap-1.5 active:scale-[0.97] transition-all focus:outline-none backdrop-blur-md"
            >
              <Play className="w-4 h-4 fill-current" />
              立即烹饪
            </button>
          </div>

          <p className="text-xs text-stone-500 mt-1 font-sans italic border-b border-dashed border-stone-200 pb-3">
            {currentRecipe.subtitle}
          </p>

          {/* Core Matching Ingridients table checklist */}
          <div className="mt-4">
            <h4 className="text-xs font-display font-extrabold text-stone-900 mb-2">
              食材配料对照清单:
            </h4>
            
            <div className="grid grid-cols-2 gap-2">
              {currentRecipe.ingredients.map((ing, i) => (
                <div 
                  id={`recipe-ing-${i}`}
                  key={i} 
                  className={`p-2 rounded-xl border text-[10px] font-sans font-medium flex items-center justify-between ${
                    ing.available 
                      ? 'bg-lime-50/55 border-lime-300 text-stone-800' 
                      : 'bg-rose-50 border-rose-200 text-rose-800'
                  }`}
                >
                  <span className="flex items-center gap-1.5">
                    {ing.available ? (
                      <CheckCircle2 className="w-4 h-4 text-lime-600 fill-lime-100" />
                    ) : (
                      <AlertTriangle className="w-4 h-4 text-rose-500" />
                    )}
                    {ing.name} ({ing.requiredQuantity})
                  </span>
                  {!ing.available && (
                    <button 
                      id={`add-missing-to-shop-${i}`}
                      type="button"
                      onClick={() => onAddShoppingItem(ing.name, ing.category === 'meat' ? 'meat' : ing.category === 'vegetables' ? 'vegetable' : 'condiment')}
                      className="text-[9px] font-semibold text-rose-600 underline font-sans hover:text-rose-800"
                      title="缺货, 点此拉入购物清单"
                    >
                      拉补
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Simple Recipe steps */}
          <div className="mt-4 bg-orange-50/30 rounded-xl p-3 border.5 border-orange-100/50">
            <h4 className="text-xs font-display font-extrabold text-stone-900 mb-2">
              极简烹饪图示:
            </h4>
            <ol className="list-decimal list-inside space-y-1.5 text-[10px] text-stone-600 font-sans leading-relaxed">
              {currentRecipe.instructions.map((step, idx) => (
                <li key={idx}> {step}</li>
              ))}
            </ol>
          </div>
        </div>
      )}

      {/* 3. 购物清单 AREA (CRITICAL REQUIREMENT - editable list grouped from Image 9) */}
      <div className="mt-2 text-stone-820 pb-16">
        <div className="flex items-center justify-between mb-3 border-b border-stone-200 pb-2">
          <h2 className="text-lg font-display font-black text-stone-900 flex items-center gap-1.5">
            <ShoppingBag className="w-5 h-5 text-lime-600" />
            购物清单
          </h2>
          <span className="text-[10px] font-sans text-stone-400 font-semibold uppercase">
            {shoppingList.length} 件计划购买
          </span>
        </div>

        {/* 4 Custom Group columns matching user screenshot */}
        <div className="space-y-4">
          
          {/* Main carbs group (其他主食) */}
          <div id="shopping-group-main" className="bg-amber-50/10 rounded-2xl border border-stone-200 p-3.5 shadow-sm relative overflow-hidden">
            <h3 className="text-xs font-bold text-amber-600 mb-3 flex items-center gap-2 z-10 relative" style={{ fontFamily: "'PingFang SC', -apple-system, sans-serif" }}>
              <div className="p-1 rounded-md bg-amber-500/10 border border-amber-500/20 text-amber-600 flex items-center justify-center">
                <ChefHat className="w-4 h-4 stroke-[2]" />
              </div>
              <span>其他主食</span>
            </h3>
            
            <ChefHat className="absolute -bottom-3 -right-3 w-16 h-16 text-amber-500/8 pointer-events-none stroke-[1] z-0" />
            
            {shoppingByGroup.main.length === 0 ? (
              <span className="text-[10px] text-stone-400 italic font-sans block">无采购计划</span>
            ) : (
              <div className="flex flex-wrap gap-2">
                {shoppingByGroup.main.map((item) => (
                  <div 
                    id={`shopping-chip-${item.id}`}
                    key={item.id}
                    onClick={() => onToggleShoppingCheck(item.id)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-[11px] font-sans font-bold cursor-pointer select-none transition-all ${
                      item.checked
                        ? 'bg-stone-50 border-stone-200 text-stone-500 line-through decoration-stone-400 font-medium'
                        : 'bg-white border-stone-200 text-stone-800 shadow-sm hover:bg-stone-50'
                    }`}
                  >
                    <span>{item.name}</span>
                    <button 
                      id={`remove-shop-chip-btn-${item.id}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        onRemoveShoppingItem(item.id);
                      }}
                      className="ml-0.5 text-[#1200ff] hover:text-red-500 transition-colors w-4 h-4 flex items-center justify-center rounded-full bg-stone-100"
                    >
                      ✕
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Meat group (所需肉类) */}
          <div id="shopping-group-meat" className="bg-amber-50/10 rounded-2xl border border-stone-200 p-3.5 shadow-sm relative overflow-hidden">
            <h3 className="text-xs font-bold text-amber-600 mb-3 flex items-center gap-2 z-10 relative" style={{ fontFamily: "'PingFang SC', -apple-system, sans-serif" }}>
              <div className="p-1 rounded-md bg-amber-500/10 border border-amber-500/20 text-amber-600 flex items-center justify-center">
                <Beef className="w-4 h-4 stroke-[2]" />
              </div>
              <span>所需肉类</span>
            </h3>
            
            <Beef className="absolute -bottom-3 -right-3 w-16 h-16 text-amber-500/8 pointer-events-none stroke-[1] z-0" />
            
            {shoppingByGroup.meat.length === 0 ? (
              <span className="text-[10px] text-stone-400 italic font-sans block">无采购计划</span>
            ) : (
              <div className="flex flex-wrap gap-2">
                {shoppingByGroup.meat.map((item) => (
                  <div 
                    id={`shopping-chip-${item.id}`}
                    key={item.id}
                    onClick={() => onToggleShoppingCheck(item.id)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-[11px] font-sans font-bold cursor-pointer select-none transition-all ${
                      item.checked
                        ? 'bg-stone-50 border-stone-200 text-stone-500 line-through decoration-stone-400 font-medium'
                        : 'bg-white border-stone-200 text-stone-800 shadow-sm hover:bg-stone-50'
                    }`}
                  >
                    <span>{item.name}</span>
                    <button 
                      id={`remove-shop-chip-btn-${item.id}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        onRemoveShoppingItem(item.id);
                      }}
                      className="ml-0.5 text-[#1200ff] hover:text-red-500 transition-colors w-4 h-4 flex items-center justify-center rounded-full bg-stone-100"
                    >
                      ✕
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Vegetable group (所需蔬菜类) */}
          <div id="shopping-group-vegetable" className="bg-amber-50/10 rounded-2xl border border-stone-200 p-3.5 shadow-sm relative overflow-hidden">
            <h3 className="text-xs font-bold text-amber-600 mb-3 flex items-center gap-2 z-10 relative" style={{ fontFamily: "'PingFang SC', -apple-system, sans-serif" }}>
              <div className="p-1 rounded-md bg-amber-500/10 border border-amber-500/20 text-amber-600 flex items-center justify-center">
                <Salad className="w-4 h-4 stroke-[2]" />
              </div>
              <span>所需蔬菜类</span>
            </h3>
            
            <Salad className="absolute -bottom-3 -right-3 w-16 h-16 text-amber-500/8 pointer-events-none stroke-[1] z-0" />
            
            {shoppingByGroup.vegetable.length === 0 ? (
              <span className="text-[10px] text-stone-400 italic font-sans block">无采购计划</span>
            ) : (
              <div className="flex flex-wrap gap-2">
                {shoppingByGroup.vegetable.map((item) => (
                  <div 
                    id={`shopping-chip-${item.id}`}
                    key={item.id}
                    onClick={() => onToggleShoppingCheck(item.id)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-[11px] font-sans font-bold cursor-pointer select-none transition-all ${
                      item.checked
                        ? 'bg-stone-50 border-stone-200 text-stone-500 line-through decoration-stone-400 font-medium'
                        : 'bg-white border-stone-200 text-stone-800 shadow-sm hover:bg-stone-50'
                    }`}
                  >
                    <span>{item.name}</span>
                    <button 
                      id={`remove-shop-chip-btn-${item.id}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        onRemoveShoppingItem(item.id);
                      }}
                      className="ml-0.5 text-[#1200ff] hover:text-red-500 transition-colors w-4 h-4 flex items-center justify-center rounded-full bg-stone-100"
                    >
                      ✕
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Condiments group (所需调味品类) */}
          <div id="shopping-group-condiment" className="bg-amber-50/10 rounded-2xl border border-stone-200 p-3.5 shadow-sm relative overflow-hidden">
            <h3 className="text-xs font-bold text-amber-600 mb-3 flex items-center gap-2 z-10 relative" style={{ fontFamily: "'PingFang SC', -apple-system, sans-serif" }}>
              <div className="p-1 rounded-md bg-amber-500/10 border border-amber-500/20 text-amber-600 flex items-center justify-center">
                <Sparkles className="w-4 h-4 stroke-[2]" />
               </div>
              <span>所需调味品类</span>
            </h3>
            
            <Sparkles className="absolute -bottom-3 -right-3 w-16 h-16 text-amber-500/8 pointer-events-none stroke-[1] z-0" />
            
            {shoppingByGroup.condiment.length === 0 ? (
              <span className="text-[10px] text-stone-400 italic font-sans block">无采购计划</span>
            ) : (
              <div className="flex flex-wrap gap-2">
                {shoppingByGroup.condiment.map((item) => (
                  <div 
                    id={`shopping-chip-${item.id}`}
                    key={item.id}
                    onClick={() => onToggleShoppingCheck(item.id)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-[11px] font-sans font-bold cursor-pointer select-none transition-all ${
                      item.checked
                        ? 'bg-stone-50 border-stone-200 text-stone-500 line-through decoration-stone-400 font-medium'
                        : 'bg-white border-stone-200 text-stone-800 shadow-sm hover:bg-stone-50'
                    }`}
                  >
                    <span>{item.name}</span>
                    <button 
                      id={`remove-shop-chip-btn-${item.id}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        onRemoveShoppingItem(item.id);
                      }}
                      className="ml-0.5 text-[#1200ff] hover:text-red-500 transition-colors w-4 h-4 flex items-center justify-center rounded-full bg-stone-100"
                    >
                      ✕
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>

        {/* INPUT FORM TO APPEND ITEMS */}
        <form onSubmit={handleCreateShopping} className="mt-5 flex gap-2">
          <input
            id="shopping-add-input"
            type="text"
            required
            className="flex-1 bg-white text-stone-800 placeholder-stone-400 text-xs font-sans rounded-xl p-3 border border-stone-205 focus:outline-none focus:ring-1 focus:ring-amber-300"
            placeholder="加入想要采买的物品..."
            value={newShopName}
            onChange={(e) => setNewShopName(e.target.value)}
          />

          <select
            id="shopping-add-cat"
            className="bg-white border border-stone-205 rounded-xl px-2 text-[11px] font-bold focus:outline-none text-stone-700"
            style={{ fontFamily: "'PingFang SC', -apple-system, sans-serif" }}
            value={newShopCategory}
            onChange={(e) => setNewShopCategory(e.target.value as ShoppingItem['category'])}
          >
            <option value="main">主食</option>
            <option value="meat">肉类</option>
            <option value="vegetable">蔬菜</option>
            <option value="condiment">调料</option>
          </select>

          <button
            id="shopping-add-submit-btn"
            type="submit"
            className="px-4 py-3 bg-gradient-to-br from-amber-400/90 via-orange-400/95 to-amber-300/90 border border-white/75 shadow-[inset_0_3px_8px_rgba(255,255,255,0.85),0_8px_16px_-4px_rgba(249,115,22,0.3)] text-amber-950 rounded-xl font-bold text-xs active:scale-[0.96] hover:brightness-105 transition-all flex items-center justify-center outline-none"
          >
            <Plus className="w-4 h-4 text-amber-950 stroke-[2.5]" />
          </button>
        </form>
      </div>

    </div>
  );
};
