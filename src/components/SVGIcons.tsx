import React from 'react';

/**
 * 1. Meat (Bacon Slices) Component - stylized from User Image 1
 */
export const BaconIcon: React.FC<{ className?: string }> = ({ className = "w-24 h-24" }) => (
  <svg 
    viewBox="0 0 100 100" 
    fill="none" 
    xmlns="http://www.w3.org/2000/svg" 
    className={className}
  >
    {/* Body Base Cream Layer */}
    <path d="M18 51L49 76L74 34L43 18L18 51Z" fill="#FDF2E9" />
    <path d="M18 51L24 71L49 76L18 51Z" fill="#F3A059" />
    <path d="M49 76L51 77L74 34L49 76Z" fill="#FF5E2E" />

    {/* Slices of Bacon (Fleshy red-orange stripes) */}
    <path d="M23.5 54.5L34.5 45L40 49L30.5 57.5L23.5 54.5Z" fill="#FF4500" />
    <path d="M28 58L41 47L47 51L34 61.5L28 58Z" fill="#FF4500" />
    <path d="M33 62L46.5 50L51 54L38.5 66L33 62Z" fill="#E63900" />
    
    {/* Right orange block overlay */}
    <path d="M42 55.5L74 34L61 24L31 43L42 55.5Z" fill="#FF5E2E" />
    <path d="M43 18L61 24L74 34L43 18Z" fill="#FF9A62" />
    <path d="M42 55.5L48 51.5L42.5 47L36.5 50.5L42 55.5Z" fill="#FDF2E9" />
    
    {/* Highlight Edge */}
    <path d="M68 31.5L43.5 50.5L42 55.5L74 34L68 31.5Z" fill="#FF3700" />
  </svg>
);

/**
 * 2. Fish Component - stylized from User Image 2
 */
export const FishIcon: React.FC<{ className?: string }> = ({ className = "w-24 h-24" }) => (
  <svg 
    viewBox="0 0 100 100" 
    fill="none" 
    xmlns="http://www.w3.org/2000/svg" 
    className={className}
  >
    {/* Abstract blue fish body */}
    <path 
      d="M14 50C25 36 38 33 58 35C65 37 78 43 86 47L84 39L91 43L89 50L92 57L85 61L86 53C74 53 65 59 58 63C38 65 24 64 14 50Z" 
      fill="#007AFF" 
    />
    
    {/* Fish mouth cut out */}
    <path d="M14 50L20 48L14 55" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
    
    {/* White abstract gill slit cuts */}
    <path d="M35 40C39 46 39 54 35 58" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
    <path d="M48 39C52 45 52 53 48 56" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
    
    {/* Small clean eye */}
    <ellipse cx="25" cy="46" rx="2" ry="2" fill="#1C3D5A" />
  </svg>
);

/**
 * 3. Drink Can Component - stylized from User Image 3
 */
export const DrinkIcon: React.FC<{ className?: string }> = ({ className = "w-24 h-24" }) => (
  <svg 
    viewBox="0 0 100 100" 
    fill="none" 
    xmlns="http://www.w3.org/2000/svg" 
    className={className}
  >
    {/* Orange angled straw */}
    <path 
      d="M59 27L51 27L68.5 13L72 17L59 27Z" 
      fill="#FF6B00" 
    />
    
    {/* Top Rim */}
    <rect x="39" y="27" width="23" height="2" rx="0.5" fill="#FFE500" />
    <rect x="39" y="28.5" width="23" height="1" rx="0.3" fill="#0000FF" />
    
    {/* Can Main Body */}
    <path 
      d="M34 33.5V72.5L39 76.5H62L67 72.5V33.5L62 29.5H39L34 33.5Z" 
      fill="#0000FF" 
    />
    
    {/* Bottom Rim */}
    <rect x="39.5" y="76.5" width="22" height="2" rx="0.5" fill="#FFE500" />
    <rect x="39.5" y="78" width="22" height="1" rx="0.3" fill="#0000FF" />
  </svg>
);

/**
 * 4. Pear Component - stylized from User Image 4
 */
export const PearIcon: React.FC<{ className?: string }> = ({ className = "w-24 h-24" }) => (
  <svg 
    viewBox="0 0 100 100" 
    fill="none" 
    xmlns="http://www.w3.org/2000/svg" 
    className={className}
  >
    {/* Green leaf stem */}
    <path d="M54.5 20.5L48.5 27L52.5 27.5L58 23.5L54.5 20.5Z" fill="#006400" />
    
    {/* Faceted pear yellow body */}
    <path 
      d="M42 26.5H58.5L62 41L75 48.5L70.5 66.5L60.5 74H43.5L35.5 71.5L26.5 48.5L39.5 37.5L42 26.5Z" 
      fill="#FFE600" 
    />
    
    {/* Subtle faceted shadings */}
    <path d="M26.5 48.5L39.5 37.5L42 26.5V74L35.5 71.5L26.5 48.5Z" fill="#FFE100" opacity="0.4" />
    <path d="M58.5 26.5L62 41L75 48.5L70.5 66.5V74L60.5 74L58.5 26.5Z" fill="#FCD34D" opacity="0.3" />
  </svg>
);

/**
 * 5. Broccoli Component - stylized from User Image 5
 */
export const BroccoliIcon: React.FC<{ className?: string }> = ({ className = "w-24 h-24" }) => (
  <svg 
    viewBox="0 0 100 100" 
    fill="none" 
    xmlns="http://www.w3.org/2000/svg" 
    className={className}
  >
    {/* Lime green wood stalk */}
    <path 
      d="M40.5 59.5L43.5 67L46.5 66L40.5 59.5Z" 
      fill="#7FFF00" 
    />
    <path 
      d="M55.5 55L61.5 57.5L54 63L55.5 55Z" 
      fill="#7FFF00" 
    />
    <path 
      d="M40.5 59.5C41.5 70 39.5 83 39.5 89.5L54.5 84C54.5 80 54 68 52 59.5L46.5 66.5L40.5 59.5Z" 
      fill="#76FF03" 
    />
    
    {/* Dark Forest Green circular broccoli crowns */}
    <circle cx="43" cy="45" r="16" fill="#005A00" />
    <circle cx="61" cy="49" r="11" fill="#005200" />
    <circle cx="31.5" cy="60" r="9" fill="#005A00" />
    <circle cx="70.5" cy="57.5" r="6" fill="#005A00" />
  </svg>
);

/**
 * 6. Closed Fridge Sketch Component - super cute, decorative with star, tomato and toast magnets and a potted plant
 */
export const FridgeClosedIcon: React.FC<{ className?: string }> = ({ className = "w-48 h-64" }) => (
  <svg 
    viewBox="0 0 200 240" 
    fill="none" 
    xmlns="http://www.w3.org/2000/svg" 
    className={className}
  >
    {/* Floor shadow */}
    <ellipse cx="100" cy="225" rx="75" ry="10" fill="#E4E4E7" opacity="0.8" />

    {/* Fridge shadow edge */}
    <rect x="36" y="22" width="128" height="194" rx="14" fill="#000000" opacity="0.06" />

    {/* Elegant Pastel Cream Fridge Body with rounded corners */}
    <rect x="34" y="20" width="128" height="192" rx="12" fill="#F4F4F5" stroke="#27272A" strokeWidth="3" />
    
    {/* Inner highlighting on fridge body to make it glossy/3D */}
    <path d="M46 22H146C152 22 158 28 158 34V200C158 200 158 202 156 204" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" opacity="0.6" />

    {/* Horizontal doors partition (Freezer / Fridge split) */}
    <line x1="34" y1="102" x2="162" y2="102" stroke="#27272A" strokeWidth="3" />

    {/* Bottom base footings (Cute little black round legs) */}
    <rect x="48" y="212" width="16" height="8" rx="4" fill="#27272A" />
    <rect x="132" y="212" width="16" height="8" rx="4" fill="#27272A" />

    {/* Stylish Wood-finish door handles with golden accents */}
    {/* Freezer handle */}
    <rect x="42" y="52" width="10" height="34" rx="5" fill="#E2E8F0" stroke="#27272A" strokeWidth="2" />
    <rect x="44" y="56" width="6" height="26" rx="3" fill="#D97706" /> {/* wood inlay */}
    
    {/* Fridge handle */}
    <rect x="42" y="116" width="10" height="50" rx="5" fill="#E2E8F0" stroke="#27272A" strokeWidth="2" />
    <rect x="44" y="121" width="6" height="40" rx="3" fill="#D97706" /> {/* wood inlay */}

    {/* DECORATIONS - CUTE MAGNETS & STICKERS */}
    
    {/* Magnet 1: Cute smiling Yellow Star Magnet on freezer door */}
    <g transform="translate(115, 38)">
      {/* Star outline */}
      <path 
        d="M15 2.5 L18.5 10 L26.5 11 L20.5 16.5 L22.5 24.5 L15 20.5 L7.5 24.5 L9.5 16.5 L3.5 11 L11.5 10 Z" 
        fill="#FBBF24" 
        stroke="#27272A" 
        strokeWidth="2" 
        strokeLinecap="round" 
        strokeLinejoin="round" 
      />
      {/* Star cheeks & eyes */}
      <circle cx="11.5" cy="13.5" r="1.2" fill="#27272A" />
      <circle cx="18.5" cy="13.5" r="1.2" fill="#27272A" />
      <circle cx="9.5" cy="15" r="1.5" fill="#F87171" />
      <circle cx="20.5" cy="15" r="1.5" fill="#F87171" />
      {/* Smiling mouth */}
      <path d="M13.5 16.5 C14 17.5 16 17.5 16.5 16.5" stroke="#27272A" strokeWidth="1.2" strokeLinecap="round" />
    </g>

    {/* Magnet 2: Cute Red Tomato/Strawberry Magnet */}
    <g transform="translate(118, 76)">
      {/* Body */}
      <circle cx="13" cy="14" r="10" fill="#EF4444" stroke="#27272A" strokeWidth="2" />
      {/* Leaf */}
      <path d="M9 5 C9 5 11 1 13 4 C15 1 17 5 17 5" fill="#22C55E" stroke="#27272A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      {/* Sparkle reflection */}
      <ellipse cx="9" cy="10" rx="2" ry="1.2" fill="#FFFFFF" transform="rotate(-30, 9, 10)" />
      {/* Cute face */}
      <circle cx="11" cy="14" r="0.8" fill="#FFFFFF" />
      <circle cx="15" cy="14" r="0.8" fill="#FFFFFF" />
    </g>

    {/* Sticky memo note: "FRESH" with diagonal tilt on lower door */}
    <g transform="translate(100, 120) rotate(-6)">
      {/* Shadow */}
      <rect x="3" y="3" width="40" height="40" rx="4" fill="#000000" opacity="0.05" />
      {/* Note body */}
      <rect x="0" y="0" width="40" height="40" rx="4" fill="#FEF08A" stroke="#27272A" strokeWidth="2" />
      {/* Mini heart sticker pinning it */}
      <path d="M20 -3 C18.5 -5 16.5 -5 15.5 -3.5 C14.5 -2 15.5 0 20 3 C24.5 0 25.5 -2 24.5 -3.5 C23.5 -5 21.5 -5 20 -3 Z" fill="#F43F5E" stroke="#27272A" strokeWidth="1.2" />
      {/* Text "Green" */}
      <text x="20" y="24" textAnchor="middle" fill="#15803D" fontSize="8" fontWeight="bold" fontFamily="sans-serif">EAT GREEN</text>
      {/* Cute line */}
      <line x1="8" y1="31" x2="32" y2="31" stroke="#FBBF24" strokeWidth="2" strokeLinecap="round" />
    </g>

    {/* Magnet 3: Cute Toast/Bread slice on lower door */}
    <g transform="translate(68, 145)">
      {/* Crust */}
      <path d="M4 14 C4 6 7 4 15 4 C23 4 26 6 26 14 C26 21 21 24 15 24 C9 24 4 21 4 14 Z" fill="#D97706" stroke="#27272A" strokeWidth="2" />
      {/* Crumb body */}
      <path d="M6 14 C6 8 8 6 15 6 C22 6 24 8 24 14 C24 19 20 22 15 22 C10 22 6 19 6 14 Z" fill="#FEF3C7" />
      {/* Cheerful face */}
      <circle cx="11" cy="13" r="1.2" fill="#27272A" />
      <circle cx="19" cy="13" r="1.2" fill="#27272A" />
      {/* Blushing cheeks */}
      <circle cx="9" cy="14.5" r="1" fill="#F87171" opacity="0.7" />
      <circle cx="21" cy="14.5" r="1" fill="#F87171" opacity="0.7" />
      {/* Tiny smile */}
      <path d="M14 16 C14.5 17 15.5 17 16 16" stroke="#27272A" strokeWidth="1" strokeLinecap="round" />
    </g>

    {/* Cute plant pot on top of the fridge to make it extra cute! */}
    <g transform="translate(85, -2)">
      {/* Pot */}
      <path d="M8 12 L10 22 L22 22 L24 12 Z" fill="#F4A261" stroke="#27272A" strokeWidth="2" strokeLinejoin="round" />
      <rect x="7" y="9" width="18" height="3" rx="1.5" fill="#E76F51" stroke="#27272A" strokeWidth="1.8" />
      {/* Cute dangling leaves */}
      <path d="M16 9 C16 3 11 3 11 9 Z" fill="#4ADE80" stroke="#27272A" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M16 9 C17 1 23 4 19 9 Z" fill="#22C55E" stroke="#27272A" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M13 14 C8 15 6 19 10 19 Z" fill="#4ADE80" stroke="#27272A" strokeWidth="1.2" />
    </g>
  </svg>
);

/**
 * 7. Open Fridge Sketch Component - beautifully illustrated with soda cans, green apples, lemon cup, strawberries, pocket condiments and vegetable peek
 */
export const FridgeOpenIcon: React.FC<{ className?: string }> = ({ className = "w-48 h-64" }) => (
  <svg 
    viewBox="0 0 200 240" 
    fill="none" 
    xmlns="http://www.w3.org/2000/svg" 
    className={className}
  >
    {/* Floor shadow */}
    <ellipse cx="100" cy="225" rx="75" ry="10" fill="#E4E4E7" opacity="0.8" />

    {/* Fridge shadow edge */}
    <rect x="36" y="22" width="128" height="194" rx="14" fill="#000000" opacity="0.06" />

    {/* Elegant Pastel Cream Fridge Body with rounded corners */}
    <rect x="34" y="20" width="128" height="192" rx="12" fill="#F4F4F5" stroke="#27272A" strokeWidth="3" />
    
    {/* Freezer top door is CLOSED (Y=20 to Y=102) */}
    <path d="M34 20 H162 V102 H34 Z" fill="#F4F4F5" stroke="#27272A" strokeWidth="3" />
    {/* Top closed door handle */}
    <rect x="42" y="52" width="10" height="34" rx="5" fill="#E2E8F0" stroke="#27272A" strokeWidth="2" />
    <rect x="44" y="56" width="6" height="26" rx="3" fill="#D97706" />

    {/* Smiling Yellow Star Magnet on closed freezer door */}
    <g transform="translate(115, 38)">
      <path 
        d="M15 2.5 L18.5 10 L26.5 11 L20.5 16.5 L22.5 24.5 L15 20.5 L7.5 24.5 L9.5 16.5 L3.5 11 L11.5 10 Z" 
        fill="#FBBF24" 
        stroke="#27272A" 
        strokeWidth="2" 
        strokeLinecap="round" 
        strokeLinejoin="round" 
      />
    </g>

    {/* OPEN CAVITY (Y=102 to Y=212) - Filled with warm yellow glow shadow */}
    <rect x="37" y="104" width="122" height="106" fill="#FFFBEB" />

    {/* Inner shelves */}
    {/* Shelf 1 at Y=142 */}
    <line x1="36" y1="142" x2="160" y2="142" stroke="#27272A" strokeWidth="2.5" />
    
    {/* Cute food items on Shelf 1: Green Apple and Orange Soda Can */}
    {/* Green Apple */}
    <g transform="translate(50, 115) scale(0.7)">
      <path d="M15 10C10 9 5 11 3 16C1 23 4 33 13 38C17 40 22 38 23 38C24 38 29 40 33 38C42 33 45 23 43 16C41 11 36 9 31 10 C27 12 24 12 23 12Z" fill="#84CC16" stroke="#27272A" strokeWidth="2" />
      <path d="M23 10 C23 10 24 4 27 2" stroke="#27272A" strokeWidth="2" fill="none" />
      <path d="M26 4 C30 5 33 9 33 9" stroke="#27272A" strokeWidth="1.5" fill="#4ADE80" />
    </g>
    {/* Orange Soda Can */}
    <g transform="translate(110, 110) scale(0.8)">
      <rect x="0" y="4" width="16" height="30" rx="3" fill="#FB923C" stroke="#27272A" strokeWidth="2" />
      {/* White banner */}
      <rect x="0" y="12" width="16" height="10" fill="#FFFFFF" stroke="#27272A" strokeWidth="1.5" />
      <circle cx="8" cy="17" r="2.5" fill="#EF4444" />
      <path d="M10 -1 C8 -3 4 -1 4 -1" stroke="#27272A" strokeWidth="1.5" fill="none" /> {/* straw */}
    </g>

    {/* Shelf 2 at Y=178 */}
    <line x1="36" y1="178" x2="160" y2="178" stroke="#27272A" strokeWidth="2.5" />

    {/* Cute food items on Shelf 2: Cute Strawberry Pot & Glass cup with beverage */}
    {/* Glass Cup with Lemon slice */}
    <g transform="translate(52, 148) scale(0.75)">
      <path d="M4 4 L6 30 C6 32 8 34 10 34 L18 34 C20 34 22 32 22 30 L24 4 Z" fill="#93C5FD" opacity="0.5" stroke="#27272A" strokeWidth="2" />
      {/* Orange beverage inside */}
      <path d="M5.5 12 L7 30 C7 31 8 32 9 32 L19 32 C20 32 21 31 21.5 30 L23 12 Z" fill="#FBBF24" />
      {/* Straw */}
      <line x1="14" y1="-2" x2="10" y2="20" stroke="#EF4444" strokeWidth="2.5" strokeLinecap="round" />
    </g>
    {/* Strawberry pot or plate */}
    <g transform="translate(108, 154) scale(0.75)">
      {/* Plate */}
      <ellipse cx="14" cy="22" rx="14" ry="4" fill="#FFFFFF" stroke="#27272A" strokeWidth="2" />
      {/* Cute strawberry */}
      <path d="M14 6 C9 6 6 12 8 20 C9 22 11 23 14 23 C17 23 19 22 20 20 C22 12 19 6 14 6 Z" fill="#EF4444" stroke="#27272A" strokeWidth="1.5" />
      {/* Tiny seeds */}
      <circle cx="11" cy="12" r="0.5" fill="#FDE047" />
      <circle cx="17" cy="12" r="0.5" fill="#FDE047" />
      <circle cx="14" cy="16" r="0.5" fill="#FDE047" />
      {/* Greep leafy hat */}
      <path d="M10 7 C12 4 16 4 18 7" stroke="#27272A" strokeWidth="1.5" fill="#22C55E" />
    </g>

    {/* Bottom Crisper Drawer (Y=180 to Y=210) */}
    <rect x="42" y="180" width="112" height="28" rx="4" fill="#E0F2FE" opacity="0.6" stroke="#27272A" strokeWidth="1.8" />
    {/* Draw Handle */}
    <rect x="88" y="184" width="20" height="5" rx="2.5" fill="#93C5FD" stroke="#27272A" strokeWidth="1" />
    {/* Cute Broccoli peek inside! */}
    <g transform="translate(54, 182) scale(0.45)">
      <circle cx="20" cy="15" r="10" fill="#15803D" />
      <circle cx="32" cy="20" r="8" fill="#166534" />
    </g>

    {/* OPENED SWUNG DOOR PANEL (Swinging to the right side on warm heavy 3D hinges!) */}
    {/* Base frame coordinates: hinges at H=162 on the right, swings outwards */}
    <g transform="translate(158, 102)">
      {/* Back shading door wall */}
      <path d="M4 1 V104 L52 108 V5 L4 1 Z" fill="#E4E4E7" stroke="#27272A" strokeWidth="2" />
      {/* Inside door pocket/shelf 1 */}
      <path d="M8 32 H44 V46 H8 Z" fill="#F4F4F5" stroke="#27272A" strokeWidth="1.8" />
      {/* Tiny ketchup bottle */}
      <g transform="translate(14, 10) scale(0.65)">
        <rect x="2" y="6" width="12" height="24" rx="2.5" fill="#EF4444" stroke="#27272A" strokeWidth="1.8" />
        <rect x="6" y="0" width="4" height="6" fill="#FBBF24" stroke="#27272A" strokeWidth="1.5" />
      </g>
      {/* Inside door pocket/shelf 2 */}
      <path d="M8 72 H44 V86 H8 Z" fill="#F4F4F5" stroke="#27272A" strokeWidth="1.8" />
      {/* Tiny milk carton */}
      <g transform="translate(24, 48) scale(0.65)">
        <rect x="2" y="8" width="14" height="22" fill="#E0F2FE" stroke="#27272A" strokeWidth="1.8" />
        <path d="M2 8 L9 2 L16 8 Z" fill="#FFFFFF" stroke="#27272A" strokeWidth="1.8" strokeLinejoin="round" />
        <rect x="5" y="14" width="8" height="6" fill="#60A5FA" />
      </g>
    </g>

    {/* Bottom base footings (Cute little black round legs) */}
    <rect x="48" y="212" width="16" height="8" rx="4" fill="#27272A" />
    <rect x="132" y="212" width="16" height="8" rx="4" fill="#27272A" />

    {/* Cute plant pot on top of the fridge */}
    <g transform="translate(85, -2)">
      <path d="M8 12 L10 22 L22 22 L24 12 Z" fill="#F4A261" stroke="#27272A" strokeWidth="2" strokeLinejoin="round" />
      <rect x="7" y="9" width="18" height="3" rx="1.5" fill="#E76F51" stroke="#27272A" strokeWidth="1.8" />
      <path d="M16 9 C16 3 11 3 11 9 Z" fill="#4ADE80" stroke="#27272A" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M16 9 C17 1 23 4 19 9 Z" fill="#22C55E" stroke="#27272A" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M13 14 C8 15 6 19 10 19 Z" fill="#4ADE80" stroke="#27272A" strokeWidth="1.2" />
    </g>
  </svg>
);

/**
 * 8. Apple Component - beautiful stylized red apple
 */
export const AppleIcon: React.FC<{ className?: string }> = ({ className = "w-24 h-24" }) => (
  <svg 
    viewBox="0 0 100 100" 
    fill="none" 
    xmlns="http://www.w3.org/2000/svg" 
    className={className}
  >
    {/* Brown stem and Green leaf */}
    <path d="M50 25C50 25 51 15 54 13C56 12 58 13 58 13C58 13 53 18 51 25H50Z" fill="#8B4513" />
    <path d="M53 16C58 15 65 17 68 22C61 24 55 21 53 16Z" fill="#22C55E" />
    
    {/* Red Apple body */}
    <path 
      d="M50 27C44 26 31 29 27 38C22 51 25 72 38 82C44 87 48 84 50 84C52 84 56 87 62 82C75 72 78 51 73 38C69 29 56 26 50 27Z" 
      fill="#EF4444" 
    />
    
    {/* Left Shaded side */}
    <path 
      d="M50 27C44 26 31 29 27 38C22 51 25 72 38 82C44 87 48 84 50 84V27Z" 
      fill="#DC2626" 
      opacity="0.3" 
    />
    
    {/* Highlight reflection */}
    <path 
      d="M62 34C68 37 70 44 69 49C67 44 61 38 62 34Z" 
      fill="#FFFFFF" 
      opacity="0.6" 
    />
  </svg>
);

/**
 * 9. Lemon Component - beautiful stylized lemon slice
 */
export const LemonIcon: React.FC<{ className?: string }> = ({ className = "w-24 h-24" }) => (
  <svg 
    viewBox="0 0 100 100" 
    fill="none" 
    xmlns="http://www.w3.org/2000/svg" 
    className={className}
  >
    {/* Green leaf */}
    <path d="M43 28C37 25 32 28 32 28C32 28 35 21 42 22C43 22 43 28 43 28Z" fill="#15803D" />
    
    {/* Lemon Slice Circle/Oval shape */}
    <circle cx="50" cy="53" r="28" fill="#FACC15" />
    
    {/* Outter white rim */}
    <circle cx="50" cy="53" r="25" fill="#FEF08A" />
    
    {/* Inner segments */}
    <circle cx="50" cy="53" r="22" fill="#EAB308" />
    
    {/* Lemon wedges dividing lines */}
    <path d="M50 31V75M28 53H72M34.5 37.5L65.5 68.5M34.5 68.5L65.5 37.5" stroke="#FEF08A" strokeWidth="2" />
    
    {/* Center core */}
    <circle cx="50" cy="53" r="4" fill="#FEF08A" />
  </svg>
);

/**
 * 10. Reusable Dynamic Category Icon Helper
 */
export const CategoryIcon: React.FC<{ name: string; className?: string }> = ({ name, className }) => {
  // Check if name is specific item name or specific key
  const nameLower = name.toLowerCase();
  if (nameLower.includes('苹果') || nameLower === 'apple') {
    return <AppleIcon className={className} />;
  }
  if (nameLower.includes('柠檬') || nameLower === 'lemon') {
    return <LemonIcon className={className} />;
  }

  switch (name) {
    case 'vegetables':
    case '蔬菜':
      return <BroccoliIcon className={className} />;
    case 'fruits':
    case '水果':
      return <PearIcon className={className} />;
    case 'drinks':
    case '饮品':
      return <DrinkIcon className={className} />;
    case 'fish':
    case '鱼类':
      return <FishIcon className={className} />;
    case 'meat':
    case '肉类':
      return <BaconIcon className={className} />;
    default:
      return <BroccoliIcon className={className} />;
  }
};
