# ⚽ GamePulse

**GamePulse** is a modern football moments platform built with **Next.js 15**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**. It lets fans capture, share, discover, and rank the most exciting moments from football matches through an immersive and responsive interface.

---

## 🚀 Features

### 🎥 Live Match Viewer
- Interactive live match experience
- Capture moments directly from match playback
- Adjustable timeline for selecting the perfect frame

### ⚽ Create Moments
- Create custom football moments
- Add titles and descriptions
- Select up to 4 categories
- Automatic thumbnail support
- Timestamped posts

### 🏆 Community Leaderboard
- Community-ranked moments
- Featured Moment showcase
- Rankings based on:
  - 🔥 Hype
  - 🏆 Epic Claims
  - 👁️ Views

### ❤️ Community Interaction
- Hype moments
- Claim moments as Epic
- View detailed moment information
- View count tracking

### 👤 My Posts
- Personal moments dashboard
- View all your uploaded moments
- Delete moments instantly
- Live stat updates

### 🎨 Modern UI
- Responsive layout
- Smooth Framer Motion animations
- Football-inspired dark theme
- Interactive modals & bottom sheets
- Toast notifications

---

## 🛠 Tech Stack

- **Next.js 15**
- **React**
- **TypeScript**
- **Tailwind CSS**
- **Framer Motion**
- **Lucide React**
- **React Icons**
- **Sonner** (Toast Notifications)

---

## 📁 Project Structure

```text
app/
├── api/                 # API routes
├── dashboard/           # Dashboard pages
└── leaderboard/         #Community rankings

components/
├── dashboard/
│   ├── FeaturedMoment.tsx
│   ├── HeroMoment.tsx
│   ├── LiveMatchCard.tsx
│   ├── MyPosts.tsx
│   ├── PostCard.tsx
│   └── TrendingMoments.tsx
│
├── layout/
│   ├── Navbar.tsx
│   ├── Sidebar.tsx
│   ├── SidebarItem.tsx
│   └── MobileBottomNav.tsx
│
├── modals/
│   ├── CreateMomentSheet.tsx
│   ├── LiveViewer.tsx
│   └── ViewMoment.tsx
│
└── ui/
    ├── button.tsx
    └── IconButton.tsx

data/
└── posts.json

lib/
├── api.ts
└── file-db.ts
```

---


## ⚙️ Installation

Clone the repository

```bash
git clone https://github.com/faisalmolla768/Game-Pulse.git
```

Navigate to the project

```bash
cd Game-Pulse
```

Install dependencies

```bash
npm install
```

Start the development server

```bash
npm run dev
```

Open your browser

```
http://localhost:3000
```

---

## 📌 Future Improvements

- Authentication
- Real database integration
- Video uploads
- User profiles
- Comments system
- Search & filters
- Bookmarks
- Notifications

