# প্রিমিয়াম Quality Dress - Landing Page

A pixel-perfect Next.js landing page built with TypeScript and Tailwind CSS.

## Project Structure

```
primium-quality-dress/
├── app/
│   ├── globals.css       # Tailwind imports
│   ├── layout.tsx        # Root layout
│   └── page.tsx          # Main landing page
├── components/
│   ├── sections/         # Section components
│   │   ├── Hero.tsx
│   │   ├── Features.tsx
│   │   ├── ProductCategories.tsx
│   │   ├── CustomerReviews.tsx
│   │   ├── FAQ.tsx
│   │   ├── SizeChart.tsx
│   │   ├── StockCart.tsx
│   │   └── Footer.tsx
│   └── ui/               # Reusable UI components
│       └── Button.tsx
├── public/               # Static assets (images, fonts)
├── tailwind.config.ts    # Tailwind configuration
├── tsconfig.json         # TypeScript configuration
└── package.json          # Dependencies
```

## Getting Started

### Install Dependencies

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Font:** Li_Ador_Noirrit (Bengali)

## Color Palette

- Primary Dark: `#222F28`
- Primary Pink: `#FB0363`
- Primary Cyan: `#3FE5E0`
- Accent Red: `#EE0014`
- Gradient: `#DA2323` → `#F5025C`

## Development Notes

- Desktop-first approach
- Responsive breakpoints will be added after desktop implementation
- All spacing and typography values from Figma design
