// PromoBar.jsx modifications
// Add this to your existing PromoBar component

export default function PromoBar({ isHomePage }) {
  const { theme } = useTheme();

  return (
    <div 
      className={`
        py-2 px-4 text-center text-sm
        ${isHomePage 
          ? 'bg-black/30 backdrop-blur-sm text-white' 
          : theme === 'dark' ? 'bg-gray-900 text-gray-200' : 'bg-gray-100 text-gray-800'
        }
        transition-all duration-300
      `}
    >
      {/* Your existing promo bar content */}
      <p>Free Shipping on Orders Over $50 ✨</p>
    </div>
  );
}
