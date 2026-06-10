import React, { useState } from 'react';
import { Search, Calendar, RefreshCcw, Bell, ChevronRight, Award, Trash2, ShieldAlert, Clock, ChefHat } from 'lucide-react';
import { FoodItem, Activity } from '../types';
import { CategoryIcon } from './SVGIcons';
import { motion, AnimatePresence } from 'motion/react';
import broccoliNoodlesImg from '../assets/images/broccoli_noodles_1781028539396.png';
import baconRollsImg from '../assets/images/bacon_rolls_1781028555973.png';
import pearTremellaSoupImg from '../assets/images/pear_tremella_soup_1781028572812.png';

interface DashboardProps {
  items: FoodItem[];
  onSearchChange: (val: string) => void;
  searchValue: string;
  onNavigate: (tab: 'home' | 'collections' | 'recipes' | 'scan') => void;
  onDeleteItem: (id: string) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({
  items,
  onSearchChange,
  searchValue,
  onNavigate,
  onDeleteItem,
}) => {
  const [joinedActivity, setJoinedActivity] = useState<string | null>(null);

  // Calculate stats
  const totalItems = items.length;
  
  // Expiration calculation helper
  const getDaysLeft = (expiryStr: string) => {
    const today = new Date('2026-06-08'); // Fixed current mock date as in rules
    const expDate = new Date(expiryStr);
    const diffTime = expDate.getTime() - today.getTime();
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  };

  const expiringItems = items.filter(item => {
    const days = getDaysLeft(item.expiryDate);
    return days >= 0 && days <= 3;
  });

  const expiredItems = items.filter(item => {
    const days = getDaysLeft(item.expiryDate);
    return days < 0;
  });

  // Hot Activities data
  const activities: Activity[] = [
    {
      id: 'act1',
      title: '社区食材绿色置换',
      tag: '交换食材',
      description: '交换你多余的完好食材，解锁邻里美食新滋味！',
      date: '今日进行中',
      points: 150,
      joined: joinedActivity === 'act1',
      imageColor: 'bg-lime-500',
    },
    {
      id: 'act2',
      title: '地球光盘·零熟零剩挑战',
      tag: '环保活动',
      description: '冰箱垃圾桶打卡。记录清空冰箱行为，赢环保种子包。',
      date: '本周火热参与',
      points: 200,
      joined: joinedActivity === 'act2',
      imageColor: 'bg-yellow-400',
    }
  ];

  // Quick recipes suggestions links or cards
  const quickRecipes = [
    { name: '轻食西兰花面', prep: '10分钟', icon: '🥦', image: broccoliNoodlesImg },
    { name: '脆香培根卷', prep: '15分钟', icon: '🥓', image: baconRollsImg },
    { name: '生津雪梨银耳羹', prep: '45分钟', icon: '🍐', image: pearTremellaSoupImg },
  ];

  const handleJoinActivity = (id: string, name: string) => {
    if (joinedActivity === id) {
      setJoinedActivity(null);
    } else {
      setJoinedActivity(id);
    }
  };

  return (
    <div className="flex flex-col h-full overflow-y-auto no-scrollbar pb-24 text-stone-800">
      
      {/* 1. 搜索栏 (Search Bar) */}
      <div className="px-5 pt-4 pb-2 sticky top-0 bg-[#fffcf6]/95 backdrop-blur z-25">
        <div className="relative flex items-center">
          <input
            id="search-input"
            type="text"
            className="w-full bg-white text-stone-800 placeholder-stone-400 text-sm font-sans rounded-2xl pl-11 pr-10 py-3.5 border border-stone-200 focus:outline-none focus:ring-2 focus:ring-lime-500/20 focus:border-lime-500 transition-all shadow-sm"
            placeholder="搜索冰箱里的食材，如：西兰花、培根"
            value={searchValue}
            onChange={(e) => onSearchChange(e.target.value)}
          />
          <Search className="absolute left-4 w-5 h-5 text-stone-500" />
          
          {searchValue && (
            <button 
              id="clear-search-btn"
              onClick={() => onSearchChange('')} 
              className="absolute right-4 text-xs font-bold text-stone-400 hover:text-stone-700 bg-stone-100 rounded-full w-5 h-5 flex items-center justify-center transition-colors"
            >
              ✕
            </button>
          )}
        </div>
      </div>

      {/* DASHBOARD SUMMARY MINI STATS BAR - UPGRADED WITH TECH GRADIENTS */}
      <div className="px-5 mt-4 grid grid-cols-3 gap-3">
        {/* Total stats */}
        <div 
          id="stat-total-items"
          onClick={() => onNavigate('collections')}
          className="cursor-pointer bg-gradient-to-br from-emerald-50 to-white/90 p-3 rounded-2xl border border-stone-200 shadow-sm hover:shadow-md hover:scale-[1.01] transition-all flex flex-col justify-between relative group overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-8 h-8 opacity-[0.06] bg-emerald-600 rounded-bl-full pointer-events-none transition-all group-hover:scale-110"></div>
          <span className="text-[10px] font-sans text-emerald-800 uppercase tracking-widest font-black flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
            总食材
          </span>
          <div className="flex items-baseline mt-2 gap-1 z-10">
            <span className="text-2xl font-sans font-black tracking-tighter text-emerald-955 bg-gradient-to-r from-stone-900 to-emerald-700 bg-clip-text text-transparent">{totalItems}</span>
            <span className="text-[10px] text-emerald-700 font-sans font-bold">件</span>
          </div>
        </div>

        {/* Expiring stats */}
        <div 
          id="stat-expiring-items"
          onClick={() => onNavigate('collections')}
          className={`cursor-pointer p-3 rounded-2xl border border-stone-200 shadow-sm hover:shadow-md hover:scale-[1.01] transition-all flex flex-col justify-between relative overflow-hidden ${
            expiringItems.length > 0 ? 'bg-gradient-to-br from-amber-50 to-white' : 'bg-white'
          }`}
        >
          <span className="text-[10px] font-sans text-amber-800 uppercase tracking-widest font-black flex items-center gap-1">
            <span className={`w-1.5 h-1.5 rounded-full bg-amber-500 ${expiringItems.length > 0 ? 'animate-ping' : ''}`}></span>
            临期提醒
          </span>
          <div className="flex items-baseline mt-2 gap-1">
            <span className={`text-2xl font-sans font-black tracking-tighter ${expiringItems.length > 0 ? 'text-amber-600 bg-gradient-to-r from-amber-600 to-yellow-600 bg-clip-text text-transparent' : 'text-stone-900'}`}>{expiringItems.length}</span>
            <span className="text-[10px] text-stone-500 font-sans font-bold">件</span>
          </div>
        </div>

        {/* Expired items */}
        <div 
          id="stat-expired-items"
          onClick={() => onNavigate('collections')}
          className={`cursor-pointer p-3 rounded-2xl border border-stone-200 shadow-sm hover:shadow-md hover:scale-[1.01] transition-all flex flex-col justify-between relative overflow-hidden ${
            expiredItems.length > 0 ? 'bg-gradient-to-br from-rose-50 to-white' : 'bg-white'
          }`}
        >
          <span className="text-[10px] font-sans text-rose-800 uppercase tracking-widest font-black flex items-center gap-1">
            <span className={`w-1.5 h-1.5 rounded-full bg-rose-500 ${expiredItems.length > 0 ? 'animate-pulse' : ''}`}></span>
            已过期
          </span>
          <div className="flex items-baseline mt-2 gap-1 font-semibold">
            <span className={`text-2xl font-sans font-black tracking-tighter ${expiredItems.length > 0 ? 'text-rose-600 bg-gradient-to-r from-rose-600 to-red-500 bg-clip-text text-transparent' : 'text-stone-900'}`}>{expiredItems.length}</span>
            <span className="text-[10px] text-stone-500 font-sans">件</span>
          </div>
        </div>
      </div>

      {/* 2. 热门活动区域 (Activities Subsection) */}
      <div className="px-5 mt-6">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-lg font-display font-bold tracking-tight text-stone-900 flex items-center gap-1.5">
            <Award className="w-5 h-5 text-lime-600" />
            热门社区活动
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4">
          {activities.map((act) => {
            const isExchangeActivity = act.id === 'act1';
            const isEcoActivity = act.id === 'act2';
            return (
              <div 
                id={`activity-card-${act.id}`}
                key={act.id} 
                className={`rounded-2xl border border-stone-200 shadow-sm hover:shadow-md transition-shadow overflow-hidden flex flex-col relative ${
                  isExchangeActivity 
                    ? 'bg-emerald-50/90' 
                    : isEcoActivity
                    ? 'bg-amber-50/85'
                    : 'bg-white'
                }`}
              >
                {/* Custom Vector Poster Background (Image 6: 交换市场 其用物尽 / Food & Stuff Exchange) */}
                {isExchangeActivity && (
                  <div className="absolute inset-0 pointer-events-none opacity-[0.55] flex select-none z-0 justify-end items-center">
                    <svg viewBox="0 0 160 100" fill="none" className="w-40 h-full text-emerald-600">
                      {/* Modern organic soft blob group */}
                      <path d="M100,5 C135,-5 165,22 155,58 C145,95 105,102 85,78 C70,58 75,18 100,5 Z" fill="#ecfdf5 animate-pulse" className="opacity-95" />
                      <path d="M115,20 C138,10 158,30 150,55 C142,80 115,88 98,72 C85,55 95,28 115,20 Z" fill="#d1fae5" />
                      
                      {/* Woven Wooden Crate / Produce Box */}
                      <g transform="translate(90, 48) scale(1.1)">
                        {/* crate back shadow */}
                        <path d="M 5,22 L 50,22 L 45,38 L 10,38 Z" fill="#d97706" opacity="0.15" />
                        
                        {/* Cool Hipster Tomato inside the box */}
                        <g transform="translate(14, 2) scale(0.85)">
                          {/* Tomato Body */}
                          <circle cx="12" cy="14" r="11" fill="url(#tomatoGrad)" stroke="#b91c1c" strokeWidth="1.2" />
                          {/* Leafy Green hair */}
                          <path d="M 12,3 C 10,0 8,3 8,3 C 8,3 9,5 12,3" fill="#16a34a" stroke="#14532d" strokeWidth="0.8" />
                          <path d="M 12,3 C 14,-1 16,2 16,2 C 16,2 15,4 12,3" fill="#15803d" stroke="#14532d" strokeWidth="0.8" />
                          <path d="M 12,3 Q 12,0 12,3" stroke="#15803d" strokeWidth="1.2" strokeLinecap="round" />
                          {/* Cool Black Sunglasses */}
                          <path d="M 4,11 Q 8,11 11,11 M 13,11 Q 16,11 20,11" stroke="#1e293b" strokeWidth="2.5" strokeLinecap="round" />
                          <path d="M 4,11 C 3,14 7,16 9,14 C 9,11 4,11 4,11 Z" fill="#1e293b" />
                          <path d="M 15,11 C 14,14 18,16 20,14 C 20,11 15,11 15,11 Z" fill="#1e293b" />
                          {/* Cute kitty mouth */}
                          <path d="M 10,17 Q 11,18 12,17 Q 13,18 14,17" stroke="#1e293b" strokeWidth="1" fill="none" strokeLinecap="round" />
                          {/* Blushing cheeks */}
                          <circle cx="4.5" cy="15" r="1.5" fill="#f43f5e" opacity="0.7" />
                          <circle cx="19.5" cy="15" r="1.5" fill="#f43f5e" opacity="0.7" />
                        </g>

                        {/* Adorable Baby Green Pea / Onion beside Tomato */}
                        <g transform="translate(32, 6) scale(0.8)">
                          <circle cx="10" cy="11" r="8" fill="url(#limeGrad)" stroke="#3f6212" strokeWidth="1.2" />
                          {/* Sprout head */}
                          <path d="M 10,3 Q 10,-3 14,0" stroke="#4d7c0f" strokeWidth="1.2" strokeLinecap="round" fill="none" />
                          {/* Starry Shiny eyes */}
                          <circle cx="7" cy="10" r="1.2" fill="#1e293b" />
                          <circle cx="13" cy="10" r="1.2" fill="#1e293b" />
                          {/* Little tongue mouth */}
                          <path d="M 9,12 Q 10,14 11,12" stroke="#1e293b" strokeWidth="1" fill="#f43f5e" strokeLinecap="round" />
                          <circle cx="6" cy="11.5" r="1" fill="#ec4899" opacity="0.6" />
                          <circle cx="14" cy="11.5" r="1" fill="#ec4899" opacity="0.6" />
                        </g>

                        {/* Wooden crate main barrier slats */}
                        <path d="M 4,20 L 51,20 C 53,20 54,21 54,23 L 52,38 C 52,39 51,40 49,40 L 6,40 C 4,40 3,39 3,38 L 1,23 C 1,21 2,20 4,20 Z" fill="#f59e0b" stroke="#78350f" strokeWidth="1.5" strokeLinejoin="round" />
                        <line x1="2" y1="26" x2="53" y2="26" stroke="#b45309" strokeWidth="1.2" />
                        <line x1="3" y1="33" x2="52" y2="33" stroke="#b45309" strokeWidth="1.2" />
                        {/* Cute wood texture rings */}
                        <path d="M 8,28 Q 11,30 14,28" stroke="#d97706" strokeWidth="0.8" fill="none" opacity="0.8" />
                        <path d="M 42,35 Q 45,34 47,36" stroke="#d97706" strokeWidth="0.8" fill="none" opacity="0.8" />
                        {/* Accent bolt rivets */}
                        <circle cx="5" cy="23" r="1" fill="#475569" />
                        <circle cx="50" cy="23" r="1" fill="#475569" />
                        <circle cx="7" cy="37" r="1" fill="#475569" />
                        <circle cx="48" cy="37" r="1" fill="#475569" />

                        {/* Speech Bubble "SWAP!" */}
                        <g transform="translate(10, -18)">
                          <rect x="0" y="0" width="31" height="13" rx="4" fill="#ffffff" stroke="#047857" strokeWidth="1.2" />
                          <path d="M 12,13 L 15,17 L 18,13 Z" fill="#ffffff" stroke="#047857" strokeWidth="1.2" />
                          <path d="M 12,12.5 L 18,12.5 Z" stroke="#ffffff" strokeWidth="1.5" />
                          <text x="15.5" y="9.5" textAnchor="middle" fill="#047857" fontSize="7" fontWeight="900" fontFamily="sans-serif" letterSpacing="0.3">SWAP</text>
                        </g>
                      </g>

                      {/* Sparkles and dots decoration */}
                      <g transform="translate(78, 18) scale(0.48)">
                        <path d="M 10 0 L 13 7 L 20 10 L 13 13 L 10 20 L 7 13 L 0 10 L 7 7 Z" fill="#fbbf24" stroke="#d97706" strokeWidth="0.5" />
                      </g>
                      <g transform="translate(142, 38) scale(0.38)">
                        <path d="M 10 0 L 13 7 L 20 10 L 13 13 L 10 20 L 7 13 L 0 10 L 7 7 Z" fill="#34d399" />
                      </g>
                      <circle cx="82" cy="40" r="1.5" fill="#fbbf24" />
                      <circle cx="145" cy="20" r="2.2" fill="#a7f3d0" />

                      {/* Gradients declaration inside SVG */}
                      <defs>
                        <radialGradient id="tomatoGrad" cx="30%" cy="30%" r="70%">
                          <stop offset="0%" stopColor="#fca5a5" />
                          <stop offset="40%" stopColor="#ef4444" />
                          <stop offset="100%" stopColor="#b91c1c" />
                        </radialGradient>
                        <linearGradient id="limeGrad" x1="0" y1="0" x2="1" y2="1">
                          <stop offset="0%" stopColor="#bef264" />
                          <stop offset="100%" stopColor="#65a30d" />
                        </linearGradient>
                      </defs>
                    </svg>
                  </div>
                )}

                {/* Eco Challenge Activity Poster Background */}
                {isEcoActivity && (
                  <div className="absolute inset-0 pointer-events-none opacity-[0.55] flex select-none z-0 justify-end items-center">
                    <svg viewBox="0 0 160 100" fill="none" className="w-40 h-full text-amber-700">
                      {/* Modern organic soft warm yellow background blob */}
                      <path d="M102,12 C132,-2 165,18 158,52 C151,86 118,94 98,78 C78,62 82,26 102,12 Z" fill="#fffbeb animate-pulse" className="opacity-95" />
                      <path d="M115,18 C140,8 158,30 150,58 C142,86 112,86 98,72 C84,58 90,28 115,18 Z" fill="#fef3c7" />

                      {/* Cute Anime-Style Planet Earth */}
                      <g transform="translate(112, 48) scale(1.05)">
                        {/* Soft background shadow for outer sphere */}
                        <circle cx="12" cy="12" r="21" fill="#fde047" opacity="0.25" />
                        {/* Main Earth circle base */}
                        <circle cx="12" cy="12" r="21" fill="url(#earthSea)" stroke="#0284c7" strokeWidth="1.5" />
                        
                        {/* Landmasses inside Earth */}
                        <g clipPath="url(#earthClip)">
                          <path d="M-5,5 Q 5,-4 12,4 Q 18,12 10,18 Q 2,24 -5,5 Z" fill="#4ade80" />
                          <path d="M 16,0 Q 25,2 24,12 Q 22,18 14,14 Q 10,8 16,0 Z" fill="#22c55e" />
                          <path d="M 0,22 Q 10,26 14,20 Q 18,14 10,18" fill="#4ade80" />
                          <path d="M 22,22 Q 28,16 32,24 L 18,28 Z" fill="#22c55e" />
                        </g>

                        {/* Chef Hat on Earth */}
                        <g transform="translate(7, -19) scale(0.9)">
                          <path d="M 2,12 C 0,8 4,2 8,4 C 10,2 14,2 16,5 C 20,4 22,8 20,12 Z" fill="#ffffff" stroke="#1e293b" strokeWidth="1.5" strokeLinejoin="round" />
                          <rect x="3" y="10" width="16" height="5" rx="1.5" fill="#ffffff" stroke="#1e293b" strokeWidth="1.5" />
                          <line x1="8" y1="11" x2="8" y2="14" stroke="#e2e8f0" strokeWidth="1.2" />
                          <line x1="12" y1="11" x2="12" y2="14" stroke="#e2e8f0" strokeWidth="1.2" />
                          <line x1="16" y1="11" x2="16" y2="14" stroke="#e2e8f0" strokeWidth="1.2" />
                        </g>

                        {/* Super glossy starry anime eyes */}
                        <g transform="translate(1, 4)">
                          {/* Left Eye */}
                          <circle cx="6" cy="7" r="3.2" fill="#1e293b" />
                          <circle cx="5" cy="5.8" r="1.1" fill="#ffffff" />
                          <circle cx="7.2" cy="8.2" r="0.6" fill="#ffffff" />
                          {/* Right Eye */}
                          <circle cx="18" cy="7" r="3.2" fill="#1e293b" />
                          <circle cx="17" cy="5.8" r="1.1" fill="#ffffff" />
                          <circle cx="19.2" cy="8.2" r="0.6" fill="#ffffff" />
                          
                          {/* Happy blushing cheeks */}
                          <ellipse cx="2" cy="10" rx="2.5" ry="1.5" fill="#f43f5e" opacity="0.65" />
                          <ellipse cx="22" cy="10" rx="2.5" ry="1.5" fill="#f43f5e" opacity="0.65" />
                          {/* Smiling open mouth with beautiful tongue */}
                          <path d="M 10,9.5 C 10,9.5 12,13.5 14,9.5 Z" fill="#e11d48" stroke="#1e293b" strokeWidth="1.2" strokeLinejoin="round" />
                        </g>

                        {/* Small green sprout on top left */}
                        <g transform="translate(-1, -7) scale(0.85)">
                          <path d="M 0,5 Q -4,-2 0,-5 Q 4,-2 0,5" fill="#4ade80" stroke="#166534" strokeWidth="0.8" />
                          <path d="M -2,2 Q 2,2 5,-1" stroke="#166534" strokeWidth="0.8" fill="none" />
                        </g>
                      </g>

                      {/* Mini Cute happy spoon & fork on the sides */}
                      {/* Fork */}
                      <g transform="translate(80, 48) rotate(-18) scale(0.72)">
                        <path d="M 0 0 L 0 18 M -3 0 L -3 8 M 3 0 L 3 8 M -3 8 C -3 12, 3 12, 3 8 M 0 12 L 0 25" stroke="#f59e0b" strokeWidth="1.8" strokeLinecap="round" />
                        <path d="M -3 3 L 3 3" stroke="#f59e0b" strokeWidth="1" />
                        {/* Little smiling eyes for the fork */}
                        <circle cx="-1" cy="15" r="0.6" fill="#d97706" />
                        <circle cx="1" cy="15" r="0.6" fill="#d97706" />
                      </g>
                      
                      {/* Spoon */}
                      <g transform="translate(144, 32) rotate(22) scale(0.78)">
                        <rect x="-3.5" y="0" width="7" height="11" rx="3.5" fill="#ffffff" stroke="#f59e0b" strokeWidth="1.6" />
                        <path d="M 0 11 L 0 24" stroke="#f59e0b" strokeWidth="1.8" strokeLinecap="round" />
                        {/* Cute content */}
                        <circle cx="-1" cy="5" r="0.6" fill="#d97706" />
                        <circle cx="1.6" cy="5" r="0.6" fill="#d97706" />
                        <path d="M -1,7 Q 0,8 1,7" stroke="#d97706" strokeWidth="0.6" fill="none" />
                      </g>

                      {/* Floating magical sparkles */}
                      <g transform="translate(98, 14) scale(0.4)">
                        <path d="M 10 0 L 13 7 L 20 10 L 13 13 L 10 20 L 7 13 L 0 10 L 7 7 Z" fill="#eab308" />
                      </g>
                      <g transform="translate(138, 64) scale(0.3)">
                        <path d="M 10 0 L 13 7 L 20 10 L 13 13 L 10 20 L 7 13 L 0 10 L 7 7 Z" fill="#ca8a04" />
                      </g>
                      <circle cx="94" cy="30" r="1.5" fill="#ca8a04" />

                      {/* Definitions/Clips for Earth */}
                      <defs>
                        <clipPath id="earthClip">
                          <circle cx="12" cy="12" r="20" />
                        </clipPath>
                        <linearGradient id="earthSea" x1="0" y1="0" x2="1" y2="1">
                          <stop offset="0%" stopColor="#38bdf8" />
                          <stop offset="100%" stopColor="#0284c7" />
                        </linearGradient>
                      </defs>
                    </svg>
                  </div>
                )}

                <div className="p-4 flex flex-col flex-1 relative z-10">
                  {/* Header Tag and Points */}
                  <div className="flex items-center justify-between">
                    <span className={`text-xs font-display font-bold px-2.5 py-1 rounded-full border border-stone-200 shadow-sm ${act.imageColor} text-stone-900`}>
                      #{act.tag}
                    </span>
                    <div className="flex items-center gap-2">
                      {isExchangeActivity && (
                        <span className="text-[10px] font-sans text-emerald-700 bg-white border border-emerald-300 shadow-sm font-bold px-2.5 py-0.5 rounded-lg leading-none">
                          其用物尽 ♻️
                        </span>
                      )}
                      <div className="flex items-center gap-1 bg-white/80 backdrop-blur-sm px-2 py-0.5 rounded-lg border border-stone-200">
                        <span className="text-[10px] text-stone-500 font-sans font-bold">贡献分</span>
                        <span className="text-xs text-stone-800 font-sans font-bold">+{act.points}</span>
                      </div>
                    </div>
                  </div>

                  {/* Title and Description */}
                  <h3 className="text-sm font-display font-black mt-2.5 text-stone-900 flex items-center justify-between">
                    <span>{act.title}</span>
                  </h3>
                  <p className="text-xs text-stone-600 font-sans mt-1 leading-relaxed font-semibold">
                    {act.description}
                  </p>
                  
                  {/* Status Date footer */}
                  <div className="flex items-center justify-between mt-3 text-[10px] text-stone-600 font-sans">
                    <span className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-stone-500 stroke-[2.2]" />
                      <span>{act.date}</span>
                    </span>
                    <span className="text-emerald-700 font-bold">Food Exchange Poster Theme</span>
                  </div>
                </div>

                {/* Action Trigger Button */}
                <button 
                  id={`activity-join-btn-${act.id}`}
                  onClick={() => handleJoinActivity(act.id, act.title)}
                  className={`w-full py-2.5 text-xs font-display font-bold border-t border-stone-100 transition-all relative z-10 ${
                    act.joined 
                      ? 'bg-stone-100 text-stone-500 hover:bg-stone-200' 
                      : 'bg-gradient-to-r from-emerald-400/85 via-lime-400/90 to-green-400/85 border-t border-white/60 text-emerald-950 shadow-[inset_0_2px_5px_rgba(255,255,255,0.7),0_4px_12px_rgba(34,197,94,0.2)] font-sans font-bold active:scale-[0.98]'
                  }`}
                >
                  {act.joined ? '✓ 恭喜，已加入打卡活动' : '点击立即参加活动'}
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* 3. 过期提醒区域 (Expiry Reminders Section) */}
      <div className="px-5 mt-6">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-lg font-display font-bold tracking-tight text-stone-900 flex items-center gap-1.5">
            <Bell className="w-5 h-5 text-yellow-500 animate-bounce" />
            保质期严选提醒
          </h2>
          <button 
            id="view-all-collections-btn"
            onClick={() => onNavigate('collections')}
            className="text-xs text-stone-500 hover:text-stone-900 flex items-center gap-0.5 font-sans font-medium"
          >
            查看所有食材 <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="bg-white rounded-2xl border border-stone-200 shadow-sm overflow-hidden p-4">
          <div className="space-y-3">
            
            {/* Displaying critical or warning items */}
            {expiringItems.length === 0 && expiredItems.length === 0 ? (
              <div className="py-4 text-center">
                <div className="inline-flex p-3 bg-lime-50 rounded-full border border-lime-100 mb-2">
                  <span className="text-xl">🥦</span>
                </div>
                <p className="text-xs font-sans text-stone-500 font-medium">太棒了！冰箱内食材状态十分健康，没有即将过期或已过期的物品。</p>
              </div>
            ) : (
              <div className="divide-y divide-stone-100">
                {/* Expired List */}
                {expiredItems.map((item) => {
                  const days = getDaysLeft(item.expiryDate);
                  return (
                    <div id={`expiry-row-${item.id}`} key={item.id} className="py-2.5 flex items-center justify-between first:pt-0 last:pb-0 group">
                      <div className="flex items-center gap-3">
                        {/* Traffic light icon container */}
                        <div className="p-1 px-1.5 bg-red-50 border border-red-200 rounded-lg flex items-center justify-center relative">
                          <span className="absolute top-0 right-0 w-2 h-2 rounded-full bg-red-500 ring-2 ring-white"></span>
                          <CategoryIcon name={item.name.includes('苹果') ? 'apple' : item.name.includes('柠檬') ? 'lemon' : item.category} className="w-7 h-7" />
                        </div>
                        
                        <div>
                          <div className="text-xs font-display font-bold text-stone-900 flex items-center gap-1.5">
                            {item.name}
                            <span className="bg-red-100 text-red-700 text-[9px] font-bold px-1.5 rounded">
                              已过期
                            </span>
                          </div>
                          <div className="text-[10px] text-stone-400 font-sans mt-0.5">
                            保质期至：{item.expiryDate} (超期 {Math.abs(days)} 天)
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="text-xs font-sans font-bold text-red-500">
                          {item.quantityValue}{item.quantityUnit}
                        </span>
                        <button 
                          id={`delete-expired-btn-${item.id}`}
                          onClick={() => onDeleteItem(item.id)}
                          className="text-stone-400 hover:text-red-500 p-1 rounded-lg transition-colors"
                          title="清理食材"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  );
                })}

                {/* Expiring Soon List */}
                {expiringItems.map((item) => {
                  const days = getDaysLeft(item.expiryDate);
                  return (
                    <div id={`expiry-row-${item.id}`} key={item.id} className="py-2.5 flex items-center justify-between first:pt-0 last:pb-0 group">
                      <div className="flex items-center gap-3">
                        <div className="p-1 px-1.5 bg-yellow-50 border border-yellow-200 rounded-lg flex items-center justify-center relative">
                          <span className="absolute top-0 right-0 w-2 h-2 rounded-full bg-yellow-500 ring-2 ring-white"></span>
                          <CategoryIcon name={item.name.includes('苹果') ? 'apple' : item.name.includes('柠檬') ? 'lemon' : item.category} className="w-7 h-7" />
                        </div>
                        
                        <div>
                          <div className="text-xs font-display font-bold text-stone-900 flex items-center gap-1.5">
                            {item.name}
                            <span className="bg-yellow-100 text-yellow-700 text-[9px] font-bold px-1.5 rounded">
                              临期
                            </span>
                          </div>
                          <div className="text-[10px] text-stone-400 font-sans mt-0.5">
                            剩 {days === 0 ? '今天' : `${days}天`} 过期 (保质至 {item.expiryDate})
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="text-xs font-sans font-bold text-yellow-600">
                          {item.quantityValue}{item.quantityUnit}
                        </span>
                        <button 
                          id={`delete-expiring-btn-${item.id}`}
                          onClick={() => onDeleteItem(item.id)}
                          className="text-stone-400 hover:text-red-500 p-1 rounded-lg transition-colors"
                          title="清理食材"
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
        </div>
      </div>

      {/* QUICK RECIPES RECOMMENDATIONS */}
      <div className="px-5 mt-6">
        <h2 className="text-base font-display font-bold tracking-tight text-stone-900 mb-2 flex items-center gap-1.5">
          <ChefHat className="w-5 h-5 text-lime-600 stroke-[2.2]" />
          <span>快速搭配食谱</span>
        </h2>
        <div className="grid grid-cols-3 gap-2">
          {quickRecipes.map((q, index) => (
            <div 
              id={`quick-recipe-${index}`}
              key={index}
              onClick={() => onNavigate('recipes')}
              className="group cursor-pointer relative rounded-xl overflow-hidden border border-stone-200/60 hover:border-amber-400 transition-all h-24 flex flex-col justify-end shadow-sm hover:shadow-md"
            >
              {/* Background image */}
              <img 
                src={q.image} 
                alt={q.name} 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              {/* Overlay with subtle warm gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/45 to-black/10 transition-colors group-hover:from-black/85"></div>
              
              {/* Content overlaid on image */}
              <div className="relative z-10 p-2 text-left flex flex-col justify-end h-full">
                <div className="text-[10px] font-display font-medium leading-tight text-white tracking-tight font-sans text-shadow-sm">
                  {q.name}
                </div>
                <div className="text-[8.5px] text-white/75 font-sans font-normal mt-0.5 tracking-wide">
                  {q.prep}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 4. App 品牌标语 (App Slogan Section) */}
      <div className="px-6 mt-8 py-4 bg-gradient-to-r from-lime-500/10 to-yellow-500/10 rounded-2xl border border-dashed border-lime-300 text-center mx-5">
        <p className="text-stone-800 font-display font-bold tracking-wider text-xs leading-5">
          “ 留住每一份新鲜，致敬绿色永续食光 ”
        </p>
        <span className="text-[9px] text-lime-700 font-sans uppercase block mt-1 tracking-widest font-semibold">
          — 智能极简食品健康追踪体系 —
        </span>
      </div>

    </div>
  );
};
