# Full-Screen Hero Video Implementation Guide

## Overview
This guide shows how to make the HeroCarousel videos display full-screen with the header/logo visible on top with a transparent background.

## The Problem
Previously, the Layout rendered the Header before the main content, so the HeroCarousel videos couldn't extend behind it.

## The Solution
We position the header absolutely over the hero carousel on the home page, with a transparent/blurred background.

---

## Step-by-Step Implementation

### 1. Update Layout.jsx

**Key Changes:**
- Detect when user is on home page
- Position header absolutely with `fixed` positioning on home page
- Pass `isHomePage` prop to Header and PromoBar components

**What to update:**
```javascript
const isHomePage = location.pathname === '/' || location.pathname === '/home';

// Wrap header in conditional positioning
{!hideLayout && (
  <div className={isHomePage ? 'fixed top-0 left-0 right-0 z-50' : ''}>
    <PromoBar isHomePage={isHomePage} />
    <Header user={user} isHomePage={isHomePage} />
  </div>
)}
```

### 2. Update Header.jsx

**Key Changes:**
- Accept `isHomePage` prop
- Apply transparent background with backdrop blur on home page
- Ensure text is white/visible

**What to update:**
```javascript
export default function Header({ user, isHomePage }) {
  return (
    <header 
      className={`
        ${isHomePage 
          ? 'bg-transparent backdrop-blur-sm' 
          : theme === 'dark' ? 'bg-black' : 'bg-white'
        }
        border-b ${isHomePage ? 'border-white/10' : '...'}
      `}
    >
      {/* Make sure links/buttons are white on home page */}
    </header>
  );
}
```

### 3. Update PromoBar.jsx

**Key Changes:**
- Accept `isHomePage` prop
- Apply semi-transparent dark background on home page

**What to update:**
```javascript
export default function PromoBar({ isHomePage }) {
  return (
    <div className={`
      ${isHomePage 
        ? 'bg-black/30 backdrop-blur-sm text-white' 
        : '...'
      }
    `}>
      {/* content */}
    </div>
  );
}
```

### 4. Update HeroCarousel.jsx

**Key Changes:**
- Changed from `relative` to `fixed` positioning
- Videos now cover entire viewport (including behind header)
- Added `pt-24` padding to content to avoid header overlap
- Added video indicator dots for better UX

**What changed:**
```javascript
// Main container: relative → fixed
<div className="fixed inset-0 w-full h-screen overflow-hidden">

// Content wrapper: added padding-top
<div className="absolute inset-0 flex items-center justify-center z-30 pt-24">
```

---

## Z-Index Hierarchy

1. **z-50**: Header (fixed, on top)
2. **z-30**: Hero text/CTA buttons
3. **z-20**: Dark overlay on videos
4. **z-10 / z-0**: Videos (alternating)

---

## Result

✅ Videos display full-screen across entire viewport
✅ Header is visible on top with transparent background
✅ Logo and navigation buttons are visible
✅ Videos play behind the header
✅ Smooth transitions between videos
✅ Text content is properly positioned

---

## Testing

1. Navigate to home page
2. Verify videos cover entire screen including header area
3. Check that header is transparent with slight blur
4. Confirm navigation links are visible and clickable
5. Verify video transitions work smoothly
6. Test on mobile devices for responsive behavior

---

## Optional Enhancements

- Add scroll indicator to show there's content below
- Implement parallax effect on scroll
- Add keyboard navigation for video carousel
- Improve accessibility with ARIA labels
- Add video loading states/fallback images
