# Space Tourism Website — README

A **pixel-perfect replica** of the [Space Tourism Figma design](https://www.frontendmentor.io/challenges/space-tourism-multipage-website-gRWj1URZ3), built with **Next.js (App Router)**, **TypeScript**, and **TailwindCSS**.

---

## ✨ Features
- **Responsive Design** → Mobile, Tablet, Desktop breakpoints exactly as in Figma.
- **Next.js App Router** → File-based routing for Home, Destination, Crew, and Technology pages.
- **Dynamic Backgrounds** → Unique background images per page and breakpoint.
- **Reusable Components** → Header, Navigation, Tabs, Dot Indicators, Numbered Tabs, Page Title, and Background Wrapper.
- **TypeScript Models** → Strongly typed data for Destinations, Crew, and Technology.
- **Accessible Navigation** → Keyboard support, aria-labels, semantic headings, focus states.
- **Animations (Optional)** → Framer Motion support for smooth page/tab transitions.

---

## 🛠 Tech Stack
- [Next.js 14+ (App Router)](https://nextjs.org/)
- [TypeScript](https://www.typescriptlang.org/)
- [TailwindCSS](https://tailwindcss.com/)
- [Framer Motion](https://www.framer.com/motion/) *(optional)*

---

## 📂 Project Structure
```
src/
  app/
    destination/[slug]/page.tsx   # Dynamic Destination pages
    crew/page.tsx                 # Crew page
    technology/page.tsx           # Technology page
    page.tsx                      # Home page
    layout.tsx                    # Root layout
    not-found.tsx                 # 404 fallback
  components/
    header/                       # Header, DesktopNav, MobileNav
    ui/                           # PageTitle, Tabs, Indicators, Background
  data/                           # Static data (destinations, crew, technology)
  types/                          # Shared TypeScript types
  lib/                            # Utilities (clsx + tailwind-merge wrapper)
```

---

## 🚀 Getting Started

### 1. Clone Repo
```bash
git clone https://github.com/yourusername/space-tourism.git
cd space-tourism
```

### 2. Install Dependencies
```bash
pnpm install
```

### 3. Run Development Server
```bash
pnpm dev
```
Visit [http://localhost:3000](http://localhost:3000).

### 4. Build for Production
```bash
pnpm build
pnpm start
```

---

## 🎨 Assets & Data
- Export images from Figma for **backgrounds** (mobile/tablet/desktop), **planets**, **crew portraits**, and **technology illustrations**.
- Place them in `/public` following the naming convention in `data/*.ts`.
- Update copy in `src/data/` to match the Figma text exactly.

---

## 📐 Pixel-Perfect Checklist
- [ ] Correct fonts: Bellefair, Barlow Condensed, Barlow.
- [ ] Background images swap at **768px (tablet)** and **1024px (desktop)**.
- [ ] Nav underline + active state.
- [ ] Destination tabs switch text/images correctly.
- [ ] Crew dots cycle between members.
- [ ] Technology numbered tabs show correct portrait/landscape image.

---

## 🔑 Accessibility
- Semantic headings with one `h1` per page.
- `aria-current`, `aria-label` applied for tabs/dots.
- Sufficient color contrast and visible focus states.

---

## 📦 Deployment
- **Vercel** (recommended) → seamless Next.js hosting.
- Or deploy with **Netlify**, **Render**, or your own Node server.

---

## 🤝 Contributing
1. Fork this repo
2. Create a feature branch → `git checkout -b feature/your-feature`
3. Commit changes → `git commit -m "Add feature"`
4. Push to branch → `git push origin feature/your-feature`
5. Open Pull Request

---

## 📜 License
This project is open source under the [MIT License](LICENSE).

---

## 🙌 Acknowledgments
- [Frontend Mentor](https://www.frontendmentor.io/) for the Space Tourism challenge & Figma design.
- Fonts from [Google Fonts](https://fonts.google.com/).
- Icons & assets from the Figma design export.
