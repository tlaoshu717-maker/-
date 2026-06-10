import React, { useState, useEffect } from 'react';
import { Camera, RefreshCw, Smartphone, CheckCircle, Sparkles, Loader, Eye, ChevronRight, Scan, LogOut, DoorOpen, Award, Bell, AlertCircle } from 'lucide-react';
import { FridgeClosedIcon, FridgeOpenIcon, CategoryIcon } from './SVGIcons';
import { FoodItem } from '../types';
import { motion, AnimatePresence } from 'motion/react';

interface FridgeAnimationProps {
  onAddScannedFood: (name: string, category: FoodItem['category'], unit: string) => void;
  onNavigate: (tab: 'home' | 'collections' | 'recipes' | 'scan') => void;
}

export const FridgeAnimation: React.FC<FridgeAnimationProps> = ({
  onAddScannedFood,
  onNavigate,
}) => {
  const [fridgeState, setFridgeState] = useState<'closed' | 'opening' | 'open' | 'scanning'>('closed');
  const [selectedFoodToScan, setSelectedFoodToScan] = useState<'vegetables' | 'fruits' | 'drinks' | 'fish' | 'meat'>('vegetables');
  const [isScanning, setIsScanning] = useState(false);
  const [scanSuccessMessage, setScanSuccessMessage] = useState<string | null>(null);

  // Auto transition to scan camera once open animation completes
  useEffect(() => {
    if (fridgeState === 'opening') {
      const timer = setTimeout(() => {
        setFridgeState('open');
      }, 1000);
      return () => clearTimeout(timer);
    }
    if (fridgeState === 'open') {
      const timer = setTimeout(() => {
        setFridgeState('scanning');
      }, 1200);
      return () => clearTimeout(timer);
    }
  }, [fridgeState]);

  const handleOpenFridge = () => {
    setFridgeState('opening');
  };

  const handleMockBarcodeScan = () => {
    if (isScanning || scanSuccessMessage) return;
    setIsScanning(true);

    const timer = setTimeout(() => {
      setIsScanning(false);
      
      // Map names and categories
      let foodName = '高原有机西兰花';
      let foodUnit = '个';
      if (selectedFoodToScan === 'fruits') {
        foodName = '清甜水晶鸭梨';
        foodUnit = '个';
      } else if (selectedFoodToScan === 'drinks') {
        foodName = '苏打汽泡特饮';
        foodUnit = '瓶';
      } else if (selectedFoodToScan === 'fish') {
        foodName = '深海捕捞三文鱼';
        foodUnit = '条';
      } else if (selectedFoodToScan === 'meat') {
        foodName = '精装烟熏培根';
        foodUnit = '包';
      }

      onAddScannedFood(foodName, selectedFoodToScan, foodUnit);
      setScanSuccessMessage(`✓ 扫码成功！[${foodName}] 已安全存入冰箱，系统已开始自动进行保质期监控。`);
    }, 2000);
  };

  const handleResetScan = () => {
    setScanSuccessMessage(null);
  };

  const handleCloseFridge = () => {
    setFridgeState('closed');
    setScanSuccessMessage(null);
  };

  // Human descriptive terms
  const foodDetails = {
    vegetables: { name: '西兰花', icon: '🥦', sizeDetails: '约300g / 件' },
    fruits: { name: '雪木梨', icon: '🍐', sizeDetails: '约150g / 个' },
    drinks: { name: '苏打罐', icon: '🍹', sizeDetails: '330ml / 听' },
    fish: { name: '蓝翼鱼', icon: '🐟', sizeDetails: '约500g / 条' },
    meat: { name: '五花肉', icon: '🥓', sizeDetails: '约200g / 包' }
  };

  return (
    <div className="flex flex-col h-full bg-transparent text-stone-900 px-5 pt-4 pb-24 overflow-y-auto no-scrollbar">
      
      {/* HEADER SECTION */}
      <div className="pb-3 mb-4">
        {fridgeState === 'scanning' ? (
          <div className="flex items-start gap-2.5 px-3 py-2.5 bg-rose-50 border border-rose-100 rounded-2xl text-rose-700 shadow-sm">
            <AlertCircle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
            <p className="text-xs font-sans font-extrabold leading-normal">
              蔬菜·水果·肉类·请务必在买来第一天及时录入食材库！
            </p>
          </div>
        ) : (
          <p className="text-xs text-stone-400 font-sans mt-0.5">
            点击开启冰箱门，对准物品条形码/外型即可进行自动保质录入
          </p>
        )}
      </div>

      <AnimatePresence mode="wait">
        
        {/* PHASE 1: FRIDGE CLOSED VIEW */}
        {fridgeState === 'closed' && (
          <motion.div
            key="closed"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="flex-1 flex flex-col items-center justify-center py-6"
          >
            <div className="relative group cursor-pointer" onClick={handleOpenFridge}>
              {/* Pulsing ring indicator */}
              <div className="absolute inset-0 bg-lime-400/20 rounded-full filter blur-xl group-hover:bg-lime-400/30 transition-all duration-700 animate-ping"></div>
              
              <div className="relative border-4 border-transparent hover:border-lime-500 rounded-3xl p-1 transition-all">
                <FridgeClosedIcon className="w-56 h-72 text-stone-800" />
              </div>
            </div>

            <button
              id="open-fridge-trigger"
              onClick={handleOpenFridge}
              className="mt-6 px-6 py-3.5 bg-gradient-to-br from-emerald-400/80 via-lime-400/85 to-green-300/80 border border-white/75 shadow-[inset_0_4px_10px_rgba(255,255,255,0.85),0_12px_24px_-4px_rgba(34,197,94,0.3)] text-emerald-955 font-sans font-extrabold text-sm rounded-2xl active:scale-[0.97] hover:brightness-105 transition-all flex items-center gap-2 focus:outline-none backdrop-blur-md"
            >
              <Award className="w-5 h-5 text-stone-900 stroke-[2.2]" />
              <span>点击拉开冰箱门</span>
            </button>
            
            <p className="text-[10px] text-stone-400 font-sans mt-3 uppercase tracking-wider">
              SKETCHED ARTWORK MATCHED DEPICTION
            </p>
          </motion.div>
        )}

        {/* PHASE 2: DOOR OPENING SEQUENCE */}
        {(fridgeState === 'opening' || fridgeState === 'open') && (
          <motion.div
            key="opening"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex-1 flex flex-col items-center justify-center py-8 text-center"
          >
            <div className="relative">
              {fridgeState === 'opening' ? (
                <motion.div 
                  animate={{ scale: [1, 1.05, 1], rotate: [0, 1, 0] }}
                  transition={{ duration: 0.8 }}
                >
                  <FridgeClosedIcon className="w-56 h-72 text-lime-600 opacity-60 filter blur-[1px]" />
                </motion.div>
              ) : (
                <motion.div 
                  initial={{ scale: 0.9 }}
                  animate={{ scale: 1 }}
                >
                  <FridgeOpenIcon className="w-60 h-76 text-stone-900" />
                </motion.div>
              )}
              
              {/* Dynamic Aura */}
              <div className="absolute top-24 left-16 w-24 h-24 bg-yellow-400/40 rounded-full filter blur-2xl animate-pulse"></div>
            </div>
            
            <div className="mt-8 flex flex-col items-center gap-2">
              <Loader className="w-6 h-6 text-lime-600 animate-spin" />
              <span className="text-sm font-sans font-extrabold text-lime-700">
                {fridgeState === 'opening' ? '冰箱保质仓激活中...' : '已拉开冰箱底门，摄像头对焦开启...'}
              </span>
            </div>
          </motion.div>
        )}

        {/* PHASE 3: SCANNING VIEW (REAL BARCODE CAMERA VIEWPORT WITH HAND DEPICTION & 3D ICON SWAPPING) */}
        {fridgeState === 'scanning' && (
          <motion.div
            key="scanning"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex-1 flex flex-col space-y-4"
          >
            
            {/* REAL-TIME SIMULATED VIEWPORT */}
            <div className="relative bg-stone-950 aspect-[4/5] rounded-3xl border border-stone-850/20 overflow-hidden shadow-xl">
              
              {/* Video background / grid */}
              <div className="absolute inset-0 bg-[radial-gradient(#262626_1px,transparent_1px)] [background-size:16px_16px] opacity-40"></div>
              
              {/* 1. GREEN SCANNER SWEEPING LINE */}
              <div className="absolute top-0 inset-x-0 h-1 bg-lime-400 shadow-[0_0_12px_3px_#a3e635] scanner-line z-10"></div>
              
              {/* Camera Bracket Markers */}
              <div className="absolute top-6 left-6 w-8 h-8 border-t-4 border-l-4 border-lime-400 rounded-tl-lg"></div>
              <div className="absolute top-6 right-6 w-8 h-8 border-t-4 border-r-4 border-lime-400 rounded-tr-lg"></div>
              <div className="absolute bottom-6 left-6 w-8 h-8 border-b-4 border-l-4 border-lime-400 rounded-bl-lg"></div>
              <div className="absolute bottom-6 right-6 w-8 h-8 border-b-4 border-r-4 border-lime-400 rounded-br-lg"></div>

              {/* 2. TARGET POSITIONING ALIGNMENT OUTLINE */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-5 opacity-35">
                <svg viewBox="0 0 100 100" className="w-56 h-56 text-lime-300" fill="none" stroke="currentColor" strokeWidth="1.2" strokeDasharray="4 4">
                  {/* Dotted target circle */}
                  <circle cx="50" cy="50" r="30" />
                  <circle cx="50" cy="50" r="1.5" fill="currentColor" />
                </svg>
              </div>

              {/* DYNAMIC 3D ILLUSTRATION FLOATING ACCORDING TO USER SELECTION */}
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <div className={`p-4 bg-stone-900/60 backdrop-blur-md rounded-full border border-stone-700 relative z-10 ${
                  isScanning ? 'animate-bounce' : 'animate-pulse'
                }`}>
                  <CategoryIcon name={selectedFoodToScan} className="w-24 h-24" />
                </div>
              </div>

              {/* Status info overlays */}
              <div className="absolute bottom-4 inset-x-4 bg-stone-900/80 backdrop-blur-md border border-stone-800 rounded-xl p-2.5 text-center flex items-center justify-between">
                <span className="text-[10px] font-sans text-stone-400 flex items-center gap-1.5">
                  <Bell className="w-3.5 h-3.5 text-amber-500 stroke-[2.2]" />
                  <span>FOCUS: AUTO_LOCK_ON_BARCODE</span>
                </span>
                <span className="text-[10px] text-lime-400 font-sans flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-lime-400 animate-ping"></span>
                  LENS_READY
                </span>
              </div>

              {/* Success Backdrop Overlay */}
              {isScanning && (
                <div className="absolute inset-0 bg-stone-950/80 backdrop-blur-sm z-20 flex flex-col items-center justify-center text-center p-4">
                  <Loader className="w-10 h-10 text-lime-400 animate-spin mb-3" />
                  <span className="text-sm font-sans font-extrabold text-white">正在读取条码数据...</span>
                  <span className="text-[10px] text-stone-400 font-sans mt-1">CROSS_REFERENCE_DATABASE_DECRYPTION</span>
                </div>
              )}
            </div>

            {/* BARCODE SELECTOR LIST - Mimics holding different things */}
            <div>
              <span className="text-[11px] font-sans font-bold text-stone-400 block mb-2">
                对准物品外型/条码即可自动保质期录入:
              </span>
              
              <div className="grid grid-cols-5 gap-1.5">
                {(Object.keys(foodDetails) as Array<keyof typeof foodDetails>).map((catId) => {
                  const details = foodDetails[catId];
                  const chosen = selectedFoodToScan === catId;
                  
                  return (
                    <button
                      id={`simulate-food-select-${catId}`}
                      key={catId}
                      type="button"
                      onClick={() => {
                        setSelectedFoodToScan(catId);
                        setScanSuccessMessage(null);
                      }}
                      className={`p-2 rounded-xl border border-stone-200 transition-all flex flex-col items-center text-center gap-0.5 ${
                        chosen 
                          ? 'bg-amber-300 scale-[1.01] font-bold shadow-sm' 
                          : 'bg-white text-stone-600 hover:bg-stone-50'
                      }`}
                    >
                      <span className="text-base">{details.icon}</span>
                      <span className="text-[9px] font-sans font-extrabold flex-shrink-0">{details.name}</span>
                      <span className="text-[7px] text-stone-400 font-sans leading-none">{details.sizeDetails}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* CONTROL AND OUTCOME MESSAGE DIALOG */}
            <div className="space-y-3">
              {scanSuccessMessage ? (
                <div className="bg-emerald-50 border border-emerald-250 rounded-2xl p-4 flex flex-col">
                  <div className="flex items-start gap-2.5">
                    <CheckCircle className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs font-sans font-bold text-emerald-800">
                        {scanSuccessMessage}
                      </p>
                      <span className="text-[10px] text-emerald-600 font-sans block mt-1">
                        物品健康分类：{foodDetails[selectedFoodToScan].name} (新鲜度: ★★★★★)
                      </span>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-2 mt-3 pt-3 border-t border-emerald-200">
                    <button
                      id="scan-reset-btn"
                      onClick={handleResetScan}
                      className="py-1.5 bg-white text-stone-850 hover:bg-emerald-100/30 border border-emerald-200 text-xs font-sans font-bold rounded-xl"
                    >
                      继续扫描下一个
                    </button>
                    <button
                      id="scan-goto-inventory-btn"
                      onClick={() => onNavigate('collections')}
                      className="py-1.5 bg-emerald-600 text-white hover:bg-emerald-700 text-xs font-sans font-bold rounded-xl flex items-center justify-center gap-0.5"
                    >
                      查看我的收藏集 <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-3">
                  <button
                    id="trigger-scanning-btn"
                    onClick={handleMockBarcodeScan}
                    className="w-full py-3 bg-gradient-to-br from-emerald-400/85 via-lime-400/90 to-green-300/85 border border-white/75 shadow-[inset_0_4px_10px_rgba(255,255,255,0.85),0_12px_24px_-4px_rgba(34,197,94,0.3)] text-emerald-950 rounded-2xl font-sans font-extrabold text-xs active:scale-[0.97] hover:brightness-105 transition-all flex items-center justify-center gap-1.5 focus:outline-none backdrop-blur-md"
                  >
                    <Scan className="w-4 h-4 text-emerald-950 stroke-[2.5]" />
                    <span>扫码录入当前物品</span>
                  </button>
                  <button
                    id="close-fridge-trigger-btn"
                    onClick={handleCloseFridge}
                    className="w-full py-3 bg-gradient-to-br from-rose-400/85 via-pink-400/85 to-rose-300/85 border border-white/70 shadow-[inset_0_4px_10px_rgba(255,255,255,0.85),0_12px_24px_-4px_rgba(244,63,94,0.25)] text-rose-950 rounded-2xl font-sans font-bold text-xs active:scale-[0.97] hover:brightness-105 transition-all flex items-center justify-center gap-1.5 focus:outline-none backdrop-blur-md"
                  >
                    <LogOut className="w-4 h-4 text-rose-950 stroke-[2.2]" />
                    <span>关闭冰箱离开</span>
                  </button>
                </div>
              )}
            </div>

          </motion.div>
        )}
        
      </AnimatePresence>
    </div>
  );
};
