// Header.jsx modifications
// Add this to your existing Header component

// Update the component to accept isHomePage prop:
export default function Header({ user, isHomePage }) {
  // ... your existing state and logic ...

  return (
    <header 
      className={`
        ${isHomePage 
          ? 'bg-transparent backdrop-blur-sm' 
          : theme === 'dark' ? 'bg-black' : 'bg-white'
        }
        border-b ${isHomePage ? 'border-white/10' : theme === 'dark' ? 'border-gray-800' : 'border-gray-200'}
        transition-all duration-300
      `}
    >
      {/* Your existing header content */}
      {/* The text should already be white/visible due to theme classes */}
    </header>
  );
}

// Make sure your header navigation links have appropriate contrast:
// For logo and nav items, you can add conditional classes like:
<Link 
  to="/"
  className={`font-bold text-2xl ${
    isHomePage ? 'text-white' : theme === 'dark' ? 'text-white' : 'text-gray-900'
  }`}
>
  Your Logo
</Link>
