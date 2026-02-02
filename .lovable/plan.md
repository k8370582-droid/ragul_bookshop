

# 📚 Educational Books Showcase Website

A vibrant, interactive educational platform showcasing famous books across 5 categories, with user accounts and personalization features.

---

## 🎨 Design & Theme

**Bright & Playful Color Palette:**
- Each category gets its own vibrant color (Science: Teal, Literature: Rose, History: Amber, Technology: Violet, Self-Development: Emerald)
- White/light backgrounds with colorful accents
- Dark mode option with rich, muted versions of the same colors
- Rounded corners, soft shadows, and playful typography

---

## 🏠 Homepage Layout

**Header Section:**
- Logo and site name with playful animation
- Navigation links (Home, Categories, Favorites)
- Search bar with live filtering
- Dark mode toggle
- User login/signup button (or profile menu when logged in)

**Hero Banner:**
- Eye-catching animated banner introducing the book showcase
- Quick category navigation pills/buttons
- "Featured Book of the Week" highlight

**Book Categories Grid:**
- 5 colorful category columns displayed horizontally on desktop
- Each column has its own vibrant background color
- Scrollable book cards within each category
- Category icons and animated headers

---

## 📖 Book Card Design

Each book card will display:
- **Book cover image** (with subtle hover zoom animation)
- **Title** and **Author**
- **Reading level badge** (Beginner, Intermediate, Advanced)
- **Short description** (2-3 lines)
- **Heart icon** to save to favorites (requires login)
- **External link button** to Amazon/Goodreads

**Animations:**
- Cards slide up smoothly when page loads
- Hover effects: scale up, shadow glow in category color
- Favorite heart pulses when clicked

---

## 🔍 Search & Filter Features

- **Search bar**: Filter books by title, author, or keywords
- **Category filter**: Quick buttons to show/hide categories
- **Reading level filter**: Toggle Beginner/Intermediate/Advanced
- Clear filters button
- Results count display

---

## 👤 User Authentication

**Login/Signup System:**
- Email and password authentication
- Clean, welcoming login modal
- Password reset functionality
- User profile with display name

---

## ❤️ Favorites System

**For logged-in users:**
- Click heart icon on any book to save to favorites
- Dedicated "My Favorites" page showing saved books
- Remove books from favorites easily
- Favorites persist across devices (stored in database)

---

## 📱 Responsive Design

- **Desktop**: 5-column horizontal layout for categories
- **Tablet**: 2-3 columns with horizontal scrolling
- **Mobile**: Single column with category tabs/accordion
- All animations optimized for performance

---

## 🎬 Animations & Effects

- Page load: Staggered fade-in for book cards
- Hover: Scale, glow, and shadow effects
- Category headers: Subtle bounce animation
- Toggle switches: Smooth transitions
- Loading states: Skeleton loaders with shimmer effect

---

## 📚 Sample Book Categories

1. **🔬 Science** - The Selfish Gene, A Brief History of Time, Cosmos...
2. **📖 Literature** - 1984, Pride and Prejudice, To Kill a Mockingbird...
3. **🏛️ History** - Sapiens, The Silk Roads, Guns Germs and Steel...
4. **💻 Technology** - Clean Code, The Innovators, Steve Jobs...
5. **🌱 Self-Development** - Atomic Habits, Think and Grow Rich, Mindset...

---

## 🔧 Technical Implementation

**Frontend:**
- React with TypeScript
- Tailwind CSS for styling
- Smooth animations using CSS keyframes
- Responsive grid layouts

**Backend (Lovable Cloud):**
- User authentication (email/password)
- Database for user profiles and favorites
- Secure data access policies

