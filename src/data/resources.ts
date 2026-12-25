export type Resource = {
  id: number;
  title: string;
  desc: string;
  url: string;
  category: string;
  tags: string[];
  trending?: boolean;
  newRelease?: boolean;
  chefsChoice?: boolean;
  chefsOrder?: number;
};

export const categories = [
  "UI Components & Blocks",
  "Animations & 3D",
  "Design & Prototyping",
  "Design Reference & Taste",
  "Frontend Skills for Agents",
  "Typography & Fonts",
  "Colors & Gradients",
  "Icons & Logos",
  "Images & Videos",
  "Testing & QA",
  "Hosting",
  "Forms & Email",
];

export const resourcesData: Resource[] = [
  // --- UI Components & Blocks ---
  { id: 1, title: "shadcn/ui", desc: "Beautifully designed components that you can copy and paste into your apps.", url: "https://ui.shadcn.com", category: "UI Components & Blocks", tags: ["UI", "React", "Tailwind"], trending: true, chefsChoice: true, chefsOrder: 4 },
  { id: 134, title: "OriginKit", desc: "Beautiful, accessible components crafted with Tailwind CSS and Radix UI.", url: "https://www.originkit.dev/", category: "UI Components & Blocks", tags: ["Tailwind", "Radix", "Components"], newRelease: true, chefsChoice: true, chefsOrder: 2 },
  { id: 32, title: "Magic UI", desc: "UI Library for Design Engineers. Animated React components.", url: "https://magicui.design/", category: "UI Components & Blocks", tags: ["UI", "Animation", "React"], trending: true, chefsChoice: true, chefsOrder: 3 },
  { id: 131, title: "React Bits", desc: "An open source collection of animated, interactive & fully customizable React components.", url: "https://www.reactbits.dev/", category: "UI Components & Blocks", tags: ["React", "Animation", "Tailwind"], trending: true, newRelease: true, chefsChoice: true, chefsOrder: 1 },
  { id: 133, title: "Hover.dev", desc: "Animated Tailwind CSS & Framer Motion components ready to copy and paste.", url: "https://www.hover.dev/", category: "UI Components & Blocks", tags: ["Animation", "Tailwind", "Framer Motion"], trending: true, chefsChoice: true, chefsOrder: 14 },
  { id: 135, title: "21st.dev", desc: "The npm for Design Engineers. Discover and share copy-paste UI components.", url: "https://21st.dev/", category: "UI Components & Blocks", tags: ["Marketplace", "React", "Tailwind"], trending: true, newRelease: true, chefsChoice: true, chefsOrder: 5 },
  { id: 132, title: "DaisyUI", desc: "The most popular, free and open-source Tailwind CSS component library.", url: "https://daisyui.com/", category: "UI Components & Blocks", tags: ["Tailwind", "CSS", "Components"] },
  { id: 139, title: "Cult UI", desc: "Curated components and interactive elements for modern design engineers.", url: "https://www.cult-ui.com/", category: "UI Components & Blocks", tags: ["React", "Tailwind", "Motion"] },
  { id: 140, title: "Animate UI", desc: "A collection of animated React components, buttons, and micro-interactions.", url: "https://animate-ui.com/", category: "UI Components & Blocks", tags: ["Animation", "React", "Tailwind"], chefsChoice: true, chefsOrder: 13 },
  { id: 33, title: "Aceternity UI", desc: "Copy paste the most trending components and use them in your websites.", url: "https://ui.aceternity.com/", category: "UI Components & Blocks", tags: ["UI", "Tailwind", "Components"], trending: true },
  { id: 138, title: "Motion Primitives", desc: "Advanced interactive UI components crafted with Framer Motion and Tailwind.", url: "https://motion-primitives.com/", category: "UI Components & Blocks", tags: ["Motion", "React", "Tailwind"], trending: true, newRelease: true },
  { id: 199, title: "Planes", desc: "Animated React components built with Motion and Tailwind CSS, installable via the shadcn CLI.", url: "https://useplanes.com/", category: "UI Components & Blocks", tags: ["React", "Animation", "Tailwind", "Motion"], trending: true, newRelease: true },
  { id: 204, title: "Componentry", desc: "Free, open-source animated React components built with TypeScript, Tailwind CSS, and Motion.", url: "https://componentry.dev/", category: "UI Components & Blocks", tags: ["React", "Animation", "Tailwind", "Motion"], newRelease: true },
  { id: 205, title: "Skiper UI", desc: "Uncommon, animation-heavy React and Next.js components built for shadcn/ui and Tailwind CSS.", url: "https://skiper-ui.com/", category: "UI Components & Blocks", tags: ["UI", "Animation", "React", "Tailwind"], trending: true },

  // --- Animations & 3D ---
  { id: 3, title: "Framer Motion", desc: "Production-ready declarative animations for React.", url: "https://framer.com/motion", category: "Animations & 3D", tags: ["Animation", "React"], chefsChoice: true, chefsOrder: 6 },
  { id: 141, title: "Lenis", desc: "Smooth scroll library built for modern luxury & creative web builds.", url: "https://lenis.darkroom.engineering/", category: "Animations & 3D", tags: ["Scroll", "Smooth Scroll", "Creative"], trending: true, chefsChoice: true, chefsOrder: 7 },
  { id: 145, title: "GSAP", desc: "Professional-grade JavaScript animation engine for high-performance motion.", url: "https://gsap.com/", category: "Animations & 3D", tags: ["GSAP", "Animation", "Performance"], trending: true, chefsChoice: true, chefsOrder: 8 },
  { id: 142, title: "Anime.js", desc: "Lightweight JavaScript animation engine with a simple, powerful API.", url: "https://animejs.com/", category: "Animations & 3D", tags: ["Animation", "JavaScript", "SVG"] },
  { id: 143, title: "Three.js", desc: "The standard JavaScript 3D library for WebGL rendering on the web.", url: "https://threejs.org/", category: "Animations & 3D", tags: ["3D", "WebGL", "JavaScript"], trending: true },
  { id: 146, title: "React Three Fiber", desc: "A React renderer for Three.js to build declarative 3D scenes.", url: "https://docs.pmnd.rs/react-three-fiber", category: "Animations & 3D", tags: ["React", "Three.js", "3D", "WebGL"], trending: true },
  { id: 123, title: "Spline", desc: "3D design tool in the browser with real-time collaboration.", url: "https://spline.design/", category: "Animations & 3D", tags: ["3D", "Design"], trending: true },
  { id: 124, title: "Rive", desc: "Build interactive animations that run anywhere.", url: "https://rive.app/", category: "Animations & 3D", tags: ["Animation", "Interactive"] },
  { id: 125, title: "LottieFiles", desc: "Lightweight, scalable animations for your websites and apps.", url: "https://lottiefiles.com/", category: "Animations & 3D", tags: ["Animation", "JSON"] },
  { id: 144, title: "Sketchfab", desc: "Publish, share, buy, and download interactive 3D models and assets.", url: "https://sketchfab.com/", category: "Animations & 3D", tags: ["3D", "Assets", "Models"], chefsChoice: true, chefsOrder: 9 },
  { id: 147, title: "Poly Pizza", desc: "Free low-poly 3D models for games, creative websites, and interactive apps.", url: "https://poly.pizza/", category: "Animations & 3D", tags: ["3D", "Models", "Low-Poly"] },

  // --- Design & Prototyping ---
  { id: 15, title: "Figma", desc: "The collaborative interface design tool.", url: "https://figma.com", category: "Design & Prototyping", tags: ["Design", "Prototyping"], chefsChoice: true, chefsOrder: 12 },
  { id: 148, title: "Framer", desc: "Design and publish responsive, animated websites visually with zero code.", url: "https://www.framer.com/", category: "Design & Prototyping", tags: ["Design", "Website Builder", "Interactive"], trending: true, chefsChoice: true, chefsOrder: 11 },
  { id: 106, title: "Relume Library", desc: "The world's largest Webflow and Figma component library.", url: "https://library.relume.io/", category: "Design & Prototyping", tags: ["Webflow", "Figma", "Wireframe"] },
  { id: 127, title: "Stitch by Google", desc: "A framework to build rich, connected user experiences across platforms.", url: "https://stitch.withgoogle.com/", category: "Design & Prototyping", tags: ["Design", "UI", "Google"], chefsChoice: true, chefsOrder: 10 },
  { id: 151, title: "Claude Design", desc: "Generative UI design and rapid interactive artifact prototyping with Claude.", url: "https://claude.ai/", category: "Design & Prototyping", tags: ["AI", "Design", "Prototyping"], trending: true, newRelease: true },
  { id: 126, title: "Penpot", desc: "Open Source design and prototyping platform.", url: "https://penpot.app/", category: "Design & Prototyping", tags: ["Open Source", "Design"] },
  { id: 152, title: "OpenDesign", desc: "Open-source developer platform for Figma/sketch file inspection and design data APIs.", url: "https://opendesign.dev/", category: "Design & Prototyping", tags: ["Open Source", "Design", "API"], newRelease: true },
  { id: 182, title: "Shots", desc: "Create amazing mockups for your apps, websites, designs, and screenshots.", url: "https://shots.so/", category: "Design & Prototyping", tags: ["Mockup", "Mockups", "Design", "Screenshots"], trending: true, chefsChoice: true, chefsOrder: 15 },

  // --- Design Reference & Taste ---
  { id: 178, title: "Refero Styles", desc: "Curated real-world design styles, patterns, and visual references from top digital products.", url: "https://styles.refero.design/", category: "Design Reference & Taste", tags: ["Inspiration", "Design", "UI Patterns"], trending: true },
  { id: 186, title: "Social Proof Examples", desc: "Curated real-world social proof and trust-building UI examples grounded in psychology and conversion design.", url: "https://socialproofexamples.com/", category: "Design Reference & Taste", tags: ["Inspiration", "Social Proof", "UI Patterns", "Conversion"], trending: true, chefsChoice: true, chefsOrder: 16 },
  { id: 168, title: "Screenlane", desc: "Curated UI animations, interaction flows, and visual website screen patterns.", url: "https://screenlane.com/", category: "Design Reference & Taste", tags: ["UI", "Inspiration", "Screens"] },
  { id: 190, title: "Land-book", desc: "Curated gallery of the best landing pages, portfolios, and e-commerce sites for clean web inspiration.", url: "https://land-book.com/", category: "Design Reference & Taste", tags: ["Inspiration", "Landing Pages", "Web Design", "Portfolios"], trending: true, chefsChoice: true, chefsOrder: 17 },
  { id: 191, title: "SaaS Landing Page", desc: "Handpicked landing page examples from top SaaS companies to study layout, messaging, and structure.", url: "https://saaslandingpage.com/", category: "Design Reference & Taste", tags: ["Inspiration", "SaaS", "Landing Pages", "UI Patterns"], trending: true },
  { id: 192, title: "SiteInspire", desc: "Showcase of minimal, restrained web layouts and refined typography from standout studios and sites.", url: "https://www.siteinspire.com/", category: "Design Reference & Taste", tags: ["Inspiration", "Minimal", "Typography", "Web Design"], chefsChoice: true, chefsOrder: 18 },
  { id: 193, title: "Footer", desc: "Curated gallery of creative website footers and the standout full websites behind them.", url: "https://www.footer.design/", category: "Design Reference & Taste", tags: ["Inspiration", "Footers", "UI Patterns", "Web Design"], trending: true },
  { id: 194, title: "Mobbin", desc: "Massive searchable library of real-world mobile and web app UX flows, checkout, pricing, and forms.", url: "https://mobbin.com/", category: "Design Reference & Taste", tags: ["UX Flows", "UI Patterns", "Inspiration", "Product Design"], trending: true },
  { id: 195, title: "Behance", desc: "Creative showcase platform for studying full visual case studies, art direction, and presentation.", url: "https://www.behance.net/", category: "Design Reference & Taste", tags: ["Inspiration", "Case Studies", "Portfolios", "Branding"] },
  { id: 196, title: "Dribbble", desc: "Design community for exploring visual craft, UI shots, motion studies, and case-study presentations.", url: "https://dribbble.com/", category: "Design Reference & Taste", tags: ["Inspiration", "UI", "Visual Craft", "Showcase"] },
  { id: 197, title: "CTA Gallery", desc: "Curated gallery of high-converting Call-to-Action sections, buttons, and closing prompts from real sites.", url: "https://www.cta.gallery/", category: "Design Reference & Taste", tags: ["Inspiration", "CTA", "Conversion", "UI Patterns"], trending: true },
  { id: 198, title: "Navbar Gallery", desc: "Curated collection of website headers and navigation menus captured across desktop and mobile.", url: "https://www.navbar.gallery/", category: "Design Reference & Taste", tags: ["Inspiration", "Navbar", "Navigation", "UI Patterns"], trending: true },

  // --- Frontend Skills for Agents ---
  { id: 149, title: "UI/UX Pro Max Skill", desc: "Design intelligence AI skill for agents to generate complete design systems and prevent bad UI.", url: "https://github.com/nextlevelbuilder/ui-ux-pro-max-skill", category: "Frontend Skills for Agents", tags: ["AI Agents", "Design System", "Skills"], trending: true, newRelease: true },
  { id: 150, title: "Impeccable", desc: "Design language, commands, and detector rules giving AI coding agents frontend taste.", url: "https://github.com/pbakaus/impeccable", category: "Frontend Skills for Agents", tags: ["AI Agents", "Frontend", "Skills"], trending: true, newRelease: true },
  { id: 177, title: "Agent Skills by Jakub Krehel", desc: "Curated collection of practical skills and system prompts designed for coding agents.", url: "https://github.com/jakubkrehel/skills", category: "Frontend Skills for Agents", tags: ["AI Agents", "Prompts", "Skills"], trending: true, newRelease: true },
  { id: 184, title: "Benji Taylor", desc: "Agent skills, Stageshow, and UI craft guides teaching coding agents to build realistic product interfaces.", url: "https://benji.org/", category: "Frontend Skills for Agents", tags: ["AI Agents", "Skills", "Design", "UI"], trending: true, newRelease: true },
  { id: 189, title: "Prompt Motion", desc: "Curated library of AI motion graphics prompts, animations, and skills designed for coding agents.", url: "https://prompt-motion.com/", category: "Frontend Skills for Agents", tags: ["AI Agents", "Prompts", "Motion", "Animation"], trending: true, newRelease: true },

  // --- Typography & Fonts ---
  { id: 52, title: "Google Fonts", desc: "The #1 resource for free and easy-to-use webfonts.", url: "https://fonts.google.com/", category: "Typography & Fonts", tags: ["Fonts", "Free"], chefsChoice: true, chefsOrder: 19 },
  { id: 154, title: "UNCUT.wtf", desc: "A curated contemporary catalogue of open-source and free typefaces.", url: "https://uncut.wtf/", category: "Typography & Fonts", tags: ["Fonts", "Typefaces", "Contemporary"], trending: true, newRelease: true },
  { id: 153, title: "Fontpair", desc: "Free font pairings, typography combinations, and design inspiration for creators.", url: "https://www.fontpair.co/", category: "Typography & Fonts", tags: ["Fonts", "Typography", "Pairings"], trending: true },
  { id: 155, title: "Fontshare", desc: "Free quality font service by the Indian Type Foundry featuring modern web typefaces.", url: "https://www.fontshare.com/", category: "Typography & Fonts", tags: ["Fonts", "Typography", "Free"], trending: true, chefsChoice: true, chefsOrder: 20 },
  { id: 156, title: "Velvetyne Type Foundry", desc: "Open-source foundry creating contemporary, brutalist, and experimental typefaces.", url: "https://velvetyne.fr/", category: "Typography & Fonts", tags: ["Open Source", "Experimental", "Fonts"] },
  { id: 157, title: "Open Foundry", desc: "Curated open-source type directory with real-time browser preview controls.", url: "https://open-foundry.com/", category: "Typography & Fonts", tags: ["Open Source", "Directory", "Fonts"] },
  { id: 53, title: "Fontsquirrel", desc: "The best, 100% free fonts for commercial use.", url: "https://www.fontsquirrel.com/", category: "Typography & Fonts", tags: ["Fonts", "Free"] },

  // --- Colors & Gradients ---
  { id: 137, title: "Colors by Robi", desc: "Curated aesthetic color palettes and gradient collections.", url: "https://colors.robi.work/", category: "Colors & Gradients", tags: ["Colors", "Curated", "Palettes"], chefsChoice: true, chefsOrder: 21 },
  { id: 136, title: "Coolors", desc: "The super fast color palettes generator.", url: "https://coolors.co/", category: "Colors & Gradients", tags: ["Colors", "Palettes", "Generator"], trending: true, chefsChoice: true, chefsOrder: 22 },
  { id: 61, title: "Colorhunt", desc: "Curated collection of beautiful color palettes.", url: "https://www.colorhunt.co/", category: "Colors & Gradients", tags: ["Colors", "Palettes"], chefsChoice: true, chefsOrder: 23 },
  { id: 57, title: "Open Color", desc: "An open-source color scheme optimized for UI.", url: "https://yeun.github.io/open-color/", category: "Colors & Gradients", tags: ["Colors", "UI"] },
  { id: 63, title: "UI Gradients", desc: "Collection of beautiful color gradients.", url: "https://uigradients.com/", category: "Colors & Gradients", tags: ["Colors", "Gradients"] },
  { id: 160, title: "Realtime Colors", desc: "Visualize and preview your color palettes on a live website in real time.", url: "https://realtimecolors.com/", category: "Colors & Gradients", tags: ["Colors", "Preview", "Contrast"], trending: true },
  { id: 161, title: "Huemint", desc: "AI-driven color palette generator built specifically for graphic and UI layouts.", url: "https://huemint.com/", category: "Colors & Gradients", tags: ["Colors", "AI", "Palettes"] },
  { id: 162, title: "Mesh Gradient", desc: "Generate smooth, multi-point fluid gradients with direct CSS/SVG exports.", url: "https://meshgradient.in/", category: "Colors & Gradients", tags: ["Gradients", "Mesh", "CSS"], trending: true },
  { id: 163, title: "Happy Hues", desc: "Curated color palettes presented with context on real UI component states.", url: "https://www.happyhues.co/", category: "Colors & Gradients", tags: ["Colors", "UI", "Palettes"] },
  { id: 202, title: "Colors.et", desc: "378 Sanzo Wada color combinations with live website recoloring, free UI sounds, and interactive previews.", url: "https://colors.et/", category: "Colors & Gradients", tags: ["Colors", "Palettes", "Recolor", "Sounds", "Curated"], trending: true, chefsChoice: true, chefsOrder: 24 },

  // --- Icons & Logos ---
  { id: 185, title: "SVG Repo", desc: "500,000+ free SVG vectors and icons for commercial use with customizable styles.", url: "https://www.svgrepo.com/", category: "Icons & Logos", tags: ["Icons", "SVG", "Vectors", "Free"], trending: true, chefsChoice: true, chefsOrder: 26 },
  { id: 201, title: "theSVG", desc: "8,100+ open-source brand SVG icons with npm, React, Vue, Svelte, CLI, CDN, and MCP support.", url: "https://thesvg.org/", category: "Icons & Logos", tags: ["Icons", "SVG", "Brand", "Open Source"], trending: true, newRelease: true, chefsChoice: true, chefsOrder: 25 },
  { id: 112, title: "Lucide Icons", desc: "Beautiful & consistent icon toolkit made by the community.", url: "https://lucide.dev/", category: "Icons & Logos", tags: ["Icons", "SVG"], trending: true },
  { id: 79, title: "Phosphor Icons", desc: "Beautiful, boxy SVG icon set with customizable thickness.", url: "https://phosphoricons.com/", category: "Icons & Logos", tags: ["Icons", "SVG"] },
  { id: 179, title: "LogoGG", desc: "Curated archive of modern startup logos, wordmarks, and visual brands.", url: "https://logogg.com/", category: "Icons & Logos", tags: ["Logo", "Branding", "Inspiration"], trending: true, newRelease: true },
  { id: 180, title: "Brandfetch", desc: "Instant vector logos, brand palettes, and brand assets for millions of companies.", url: "https://brandfetch.com/", category: "Icons & Logos", tags: ["Brand", "Logos", "SVG", "Assets"], trending: true },
  { id: 181, title: "LogoArchive", desc: "A curated digital archive of mid-century minimalist logos and modernist symbols.", url: "https://www.logo-archive.org/", category: "Icons & Logos", tags: ["Logo", "Archive", "Minimalist"], trending: true },
  { id: 78, title: "Heroicons", desc: "A 230-pieces icon set by the makers of Tailwind CSS.", url: "https://heroicons.com/", category: "Icons & Logos", tags: ["Icons", "Tailwind"] },
  { id: 158, title: "Remix Icon", desc: "Open-source neutral style system symbols elaborately crafted for designers and developers.", url: "https://remixicon.com/", category: "Icons & Logos", tags: ["Icons", "SVG", "Open Source"], trending: true },
  { id: 159, title: "Iconoir", desc: "Open-source library with 1600+ unique SVG icons designed on a 24x24 grid.", url: "https://iconoir.com/", category: "Icons & Logos", tags: ["Icons", "SVG", "React"] },
  { id: 183, title: "RealFaviconGenerator", desc: "The ultimate favicon generator for all platforms, browsers, and mobile devices.", url: "https://realfavicongenerator.net/", category: "Icons & Logos", tags: ["Icons", "Favicon", "Generator", "Branding"], trending: true, chefsChoice: true, chefsOrder: 27 },
  { id: 203, title: "Website Favicon Downloader", desc: "Fetch and download all declared website favicons in ICO, PNG, and SVG formats across every size.", url: "https://onlineminitools.com/website-favicon-downloader", category: "Icons & Logos", tags: ["Icons", "Favicon", "Downloader", "Tools"], chefsChoice: true, chefsOrder: 33 },

  // --- Images & Videos ---
  { id: 68, title: "Unsplash", desc: "The internet’s source of freely-usable images.", url: "https://unsplash.com/", category: "Images & Videos", tags: ["Photos", "Free"] },
  { id: 72, title: "unDraw", desc: "Hundreds of free and open-source illustrations.", url: "https://undraw.co/illustrations", category: "Images & Videos", tags: ["Illustrations", "SVG"] },
  { id: 164, title: "Pexels", desc: "Free high-quality stock photos and royalty-free b-roll videos for creative web design.", url: "https://www.pexels.com/", category: "Images & Videos", tags: ["Photos", "Videos", "Free"] },
  { id: 165, title: "Mixkit", desc: "Free video clips, sound effects, and motion assets for website backdrops.", url: "https://mixkit.co/", category: "Images & Videos", tags: ["Video", "Assets", "Free"] },
  { id: 166, title: "DrawKit", desc: "Hand-drawn vector illustrations and modular 2D/3D illustration kits.", url: "https://www.drawkit.com/", category: "Images & Videos", tags: ["Illustrations", "Vector", "Design"] },
  { id: 167, title: "Open Peeps", desc: "Hand-drawn illustration library with customizable poses, hair, and clothing.", url: "https://www.openpeeps.com/", category: "Images & Videos", tags: ["Illustrations", "Modular", "Open Source"] },
  { id: 169, title: "Higgsfield AI", desc: "Next-generation video creation and realistic motion models for creators.", url: "https://higgsfield.ai/", category: "Images & Videos", tags: ["AI", "Video", "Motion"], trending: true, newRelease: true },
  { id: 170, title: "Lummi", desc: "Curated free AI stock photos and digital art crafted by creators.", url: "https://www.lummi.ai/", category: "Images & Videos", tags: ["AI", "Photos", "Curated", "Free"], trending: true, newRelease: true },

  // --- Testing & QA ---
  { id: 102, title: "Storybook", desc: "Frontend workshop for UI component development and testing in isolation.", url: "https://storybook.js.org/", category: "Testing & QA", tags: ["UI", "Sandbox", "Components"], trending: true },
  { id: 103, title: "Playwright", desc: "Fast and reliable cross-browser end-to-end testing for modern web apps.", url: "https://playwright.dev/", category: "Testing & QA", tags: ["Testing", "E2E", "Automation"], trending: true },
  { id: 174, title: "Cypress", desc: "Developer-friendly browser automation tool for end-to-end and component tests.", url: "https://www.cypress.io/", category: "Testing & QA", tags: ["Testing", "E2E", "Browser"] },
  { id: 175, title: "Vitest", desc: "Blazing fast Vite-native unit and integration test framework.", url: "https://vitest.dev/", category: "Testing & QA", tags: ["Testing", "Vite", "Fast"], trending: true },
  { id: 176, title: "Chromatic", desc: "Automated visual regression testing and review tool built for Storybook.", url: "https://www.chromatic.com/", category: "Testing & QA", tags: ["Testing", "Visual QA", "Storybook"], newRelease: true },

  // --- Hosting ---
  { id: 171, title: "Cloudflare Pages", desc: "Fast, secure edge hosting and full-stack platform for frontend developers.", url: "https://pages.cloudflare.com/", category: "Hosting", tags: ["Hosting", "Edge", "Fast"], trending: true, chefsChoice: true, chefsOrder: 28 },
  { id: 173, title: "EthioDeploy", desc: "Push to GitHub, deploy instantly. Built for developers with local Birr billing.", url: "https://ethiodeploy.com/", category: "Hosting", tags: ["Hosting", "Deployment", "Local"], newRelease: true, trending: true, chefsChoice: true, chefsOrder: 29 },
  { id: 8, title: "Vercel", desc: "Develop. Preview. Ship. Optimized deployment platform for modern frontend teams.", url: "https://vercel.com", category: "Hosting", tags: ["Hosting", "Frontend", "Next.js"], trending: true, chefsChoice: true, chefsOrder: 30 },
  { id: 172, title: "Netlify", desc: "Platform to deploy, scale, and automate modern web applications and static sites.", url: "https://www.netlify.com/", category: "Hosting", tags: ["Hosting", "Static", "CI/CD"] },

  // --- Forms & Email ---
  { id: 187, title: "Formspree", desc: "Form backend, API, and email service for HTML & React forms.", url: "https://formspree.io/", category: "Forms & Email", tags: ["Forms", "Backend", "API", "Email"], trending: true, chefsChoice: true, chefsOrder: 31 },
  { id: 188, title: "Resend", desc: "Email for developers. Deliver transactional emails and build templates with React Email.", url: "https://resend.com/", category: "Forms & Email", tags: ["Email", "React Email", "API", "Transactional"], trending: true, chefsChoice: true, chefsOrder: 32 },
];