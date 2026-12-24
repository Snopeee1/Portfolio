export const profile = {
  name: "Junry Jumawan Gallego",
  shortName: "Junry Jumawan Gallego",
  profession: "Full-Stack Software Developer | Admin & Server-Side Systems | Shopify Ecommerce Developer",
  email: "junry.jumawan4@gmail.com",
  phone: "+63 965 861 4859",
  phoneHref: "tel:+639658614859",
  whatsapp: "https://wa.me/639658614859",
  socialLinks: [
    { platform: "LinkedIn", label: "LinkedIn", href: "https://www.linkedin.com/in/junry-jumawan-0187b2278" },
    { platform: "GitHub", label: "Snopeee1", href: "https://github.com/Snopeee1" },
    { platform: "GitHub", label: "Snopeeee", href: "https://github.com/Snopeeee" },
  ],
  resume: "https://drive.google.com/file/d/1yhbb2fapt0b2Q_4wq80DgaeXCGZyoof0/view?usp=sharing",
  location: "Iligan City, Philippines",
};

export const categories = ["All work", "Full-stack systems", "Shopify & ecommerce", "Mobile apps & UI/UX", "API & integrations"] as const;
export type Category = (typeof categories)[number];
export type Project = {
  slug: string;
  name: string;
  subtitle: string;
  category: Exclude<Category, "All work">;
  year: string;
  status: string;
  role: string;
  summary: string;
  challenge: string;
  approach: string;
  capabilities: { title: string; text: string }[];
  stack: string[];
  visual: "recovery" | "petmate" | "coastal" | "commerce" | "icybreeze" | "rayo" | "bia" | "integration" | "geminos";
  image?: string;
  color: string;
  note: string;
  links?: { label: string; href: string }[];
  related: string[];
};

export const projects: Project[] = [
  {
    slug: "revive-recovery-australia", name: "Revive Recovery", subtitle: "Member recovery, arrears tracking, and CRM.", category: "Full-stack systems", year: "2024–present", status: "Ongoing system development", role: "Full-stack development & administration",
    summary: "A member recovery and CRM system for Anytime Fitness gym groups in Australia. It keeps arrears, payment status, follow-ups and reports in one place instead of spread across spreadsheets.",
    challenge: "Recovery work depends on records from ClubWise, DebitSuccess and internal reports. When those live in separate spreadsheets, it's hard to see where a member stands, decide who to follow up first, and keep a clean history.",
    approach: "I work across the whole system: the admin screens, the server-side rules and the database. That includes recovery workflows, import validation, reports, and keeping the production server running.",
    capabilities: [
      { title: "Member and recovery workflows", text: "Member profiles, recovery cases, arrears stages, payment visibility, notes, and follow-up tasks in a role-aware admin experience." },
      { title: "Data reconciliation", text: "ClubWise and DebitSuccess import validation, status checks, record cleanup, and migration support for consistent operational reporting." },
      { title: "Day 75+ tracking", text: "Backend logic, dashboard visibility, member tracking, and an upload workflow for longer-running arrears cases." },
      { title: "Operations and infrastructure", text: "Dashboards, exports, audit history, database checks, and production support with AWS EC2, PM2, and Nginx." },
    ], stack: ["Next.js", "React", "TypeScript", "Express", "PostgreSQL", "Supabase Auth", "AWS EC2", "Nginx"], visual: "recovery", color: "#e9e4f5",
    note: "This is a private business system. The portfolio preview is an illustrative interface and contains no customer or member records.", related: ["revive-recovery-uk", "icybreeze"],
  },
  {
    slug: "petmate", name: "PetMate", subtitle: "Veterinary app design and mobile prototype.", category: "Mobile apps & UI/UX", year: "2026", status: "Figma & mobile prototype", role: "Product flows, Mobile apps & UI/UX prototyping",
    summary: "A Figma design and React Native prototype for a vet clinic: appointments, pet records, vaccination reminders and payment screens, for both pet owners and clinic staff.",
    challenge: "Pet owners need to book, check their pet's history, keep up with vaccinations and understand invoices. Clinic staff need their own side of the same flows. Every screen needs an obvious next step.",
    approach: "I mapped the owner and clinic-admin journeys first, designed the screens in Figma and linked the flows. Then I built an Expo / React Native prototype to test navigation and the main interactions on a real phone.",
    capabilities: [
      { title: "33 mobile screens", text: "An expanded set of pet-owner and clinic-admin screens, organized by module with dedicated overview boards for both journeys." },
      { title: "Connected care journeys", text: "Appointment selection, pet profiles, medical history, vaccination reminders, invoices, receipts, and reports with explicit next steps." },
      { title: "Figma flow documentation", text: "Editable screen layouts, numbered modules, and directional connections that communicate how users move through the product." },
      { title: "Interactive mobile prototype", text: "Expo and React Native implementation with local sample data for booking, filters, navigation, notifications, and payment feedback." },
    ], stack: ["Figma", "UI/UX", "React Native", "Expo", "TypeScript"], visual: "petmate", color: "#e6eee6",
    note: "The mobile application is an interactive prototype using sample data. Payments, reports, and notifications demonstrate intended behavior; a production backend is not connected.",
    links: [{ label: "Explore the Figma file", href: "https://www.figma.com/design/Nvj28zSRwLvX2DSe1syGSi/PetMate-Veterinary-Clinic?node-id=0-1" }, { label: "Pet owner flow", href: "https://www.figma.com/design/Nvj28zSRwLvX2DSe1syGSi/PetMate?node-id=104-2483" }, { label: "Clinic admin flow", href: "https://www.figma.com/design/Nvj28zSRwLvX2DSe1syGSi/PetMate?node-id=104-3818" }], related: ["iligan-bay", "icybreeze"],
  },
  {
    slug: "iligan-bay", name: "Iligan Bay", subtitle: "Coastal waste reporting and cleanup coordination.", category: "Mobile apps & UI/UX", year: "2026", status: "Mobile app & backend in development", role: "System architecture & mobile development",
    summary: "A system for reporting coastal waste and coordinating cleanups: location-based reports with photo evidence, separate mobile flows for each role, and cleanup tracking.",
    challenge: "A report is only useful if it has a reliable location, someone checks it, someone owns the cleanup, and there's proof the cleanup happened.",
    approach: "I designed the full flow from report to cleanup and built the mobile app for field reporters, solo cleanup personnel and team leaders. Login, private photo storage, status updates and real-time messages run on Supabase.",
    capabilities: [
      { title: "Location and evidence", text: "GPS and photo submission workflows, an interactive map, report history, and status tracking for coastal incidents." },
      { title: "Role-aware mobile journeys", text: "Separate capabilities for field reporters, solo cleanup personnel, and team leaders, including assignments and office messages." },
      { title: "Backend foundations", text: "Supabase Auth, PostgreSQL workflows, private storage for evidence, access rules, and real-time notifications and messaging." },
      { title: "Architecture and delivery planning", text: "Requirements, domain workflows, data architecture, API contracts, deployment planning, and a defined roadmap for the administration portal." },
    ], stack: ["React Native", "Expo", "TypeScript", "Supabase", "PostgreSQL", "GIS", "Realtime"], visual: "coastal", color: "#deedf0",
    note: "The mobile application and backend foundation are implemented. The web administration and analytics portal is a subsequent delivery phase. The visual here is a workflow illustration.", related: ["petmate", "revive-recovery-australia"],
  },
  {
    slug: "dodo-chocolates", name: "The Dodo Chocolates", subtitle: "Shopify homepage, built section by section.", category: "Shopify & ecommerce", year: "2026", status: "Ongoing store development", role: "Shopify homepage development",
    summary: "The Shopify store of The Dodo Chocolates, a brand selling Dubai-style chocolate bars, mini pouches and gift boxes. I'm building the homepage section by section with custom Liquid.",
    challenge: "The store sells bars, mini pouches, bundles and gift boxes. The homepage has to show that range clearly and still get someone on a phone to the right product quickly.",
    approach: "I write each homepage section as Custom Liquid inside the Shopify theme editor. It's quicker than a separate theme build, and every section can be checked in the real store before moving to the next one.",
    capabilities: [
      { title: "Custom Liquid sections", text: "Homepage sections written in Liquid, HTML and CSS and placed in the existing theme." },
      { title: "Work in the theme editor", text: "Sections are added and adjusted directly in the editor, so changes can be reviewed one at a time." },
    ], stack: ["Shopify", "Liquid", "CSS", "Responsive UI"], visual: "commerce", color: "#e9dcc3",
    note: "Ongoing work on the homepage. The rest of the store, its products and photos belong to the brand.", links: [{ label: "Visit The Dodo Chocolates", href: "https://dodochocolates.com/" }], related: ["nipnu", "cencal-motorsport"],
  },
  {
    slug: "iligan-cheesecake-house", name: "Iligan Cheesecake House", subtitle: "Website for a local café in Iligan City.", category: "Full-stack systems", year: "2026", status: "In development · client preview", role: "Website design & development",
    summary: "A website for Iligan Cheesecake House, a café in Pala-o that has been open since 2016. It covers the menu, cake orders, VIP room reservations and the café's story.",
    challenge: "People look up a café on their phone to check the menu, the opening hours and how to order or reserve. Those answers have to come first, without losing the feel of the place.",
    approach: "I'm building it in Next.js around the café's own photos and colours. The client reviews a preview version and I adjust it from their feedback.",
    capabilities: [
      { title: "Menu and cake orders", text: "Signature cheesecakes with photos and prices, plus a separate page for ordering a cake." },
      { title: "Reservations and members", text: "Pages for VIP rooms and events, and for the café's Black Card." },
      { title: "The café's story", text: "Real photos of the storefront and rooms, opening hours and location." },
    ], stack: ["Next.js", "React", "Vercel", "Responsive UI"], visual: "commerce", color: "#efe2c6",
    note: "Still in development. This is the preview version the client is reviewing, so details can change before launch.", related: ["rayo-electric", "icybreeze"],
  },
  {
    slug: "nipnu", name: "NipNu", subtitle: "Shopify homepage design and development.", category: "Shopify & ecommerce", year: "2026", status: "Ongoing storefront work", role: "Shopify homepage design & development",
    summary: "The Shopify store of NipNu, a brand selling reusable nipple covers. I'm working on the design and build of the homepage.",
    challenge: "Shoppers need to work out which cover suits which outfit, and which size to pick, before they feel ready to add one to the cart.",
    approach: "I'm working on the homepage so it leads with the outfit, then shows the covers with price, size and add to cart in the same place, on phone and desktop.",
    capabilities: [
      { title: "Homepage design", text: "Layout, type and colour for the homepage sections, based on the brand's own look." },
      { title: "Product sections", text: "Product cards with colour and size options, price and add to cart on the homepage." },
    ], stack: ["Shopify", "Liquid", "CSS", "Responsive UI"], visual: "commerce", color: "#ecd3cf",
    note: "Ongoing work on the homepage. Products, photos and videos belong to the brand.", links: [{ label: "Visit NipNu", href: "https://nipnucover.com/" }], related: ["dodo-chocolates", "bia-skin"],
  },
  {
    slug: "salted-seas", name: "Salted Seas", subtitle: "Shopify pages and storefront development.", category: "Shopify & ecommerce", year: "2025", status: "Team contract project", role: "Shopify development & page building",
    summary: "A team project on a skincare Shopify store. I built and revised pages, product information and responsive sections based on design feedback and analytics.",
    challenge: "The store has to explain the product clearly and keep the path from landing page to purchase simple, especially on mobile.",
    approach: "I worked with the designers and copywriters to build the page structure, turned their content into responsive sections, and used analytics and Clarity recordings to decide what to fix next.",
    capabilities: [{ title: "Brand and page structure", text: "Build product education and landing sections with a consistent content hierarchy and clear shopping actions." }, { title: "Cross-functional delivery", text: "Coordinate page revisions with designers, copywriters, editors, and project stakeholders." }, { title: "Responsive refinement", text: "Adjust mobile section order, CTA placement, spacing, and the flow between landing pages and shopping destinations." }, { title: "Fixes based on data", text: "Use analytics and Clarity recordings to find where visitors get stuck and fix those parts first." }],
    stack: ["Shopify", "Replo", "Webflow", "Microsoft Clarity", "Responsive UI"], visual: "commerce", image: "/brand-assets/salted-seas-hero.jpg", color: "#eee5d7", note: "A team-based project. The linked store may evolve beyond the pages and revisions I contributed.", links: [{ label: "Visit brand website", href: "https://saltedseas.com/" }], related: ["bia-skin", "marcozo"],
  },
  {
    slug: "revive-recovery-uk", name: "Revive Recovery UK", subtitle: "Member recovery workflows for UK operations.", category: "Full-stack systems", year: "2026", status: "UK platform development", role: "Full-stack development & workflow adaptation",
    summary: "A separate member recovery system for UK gym operations, with admin dashboards, branch records, recovery cases, imports and audit history built around UK billing rules.",
    challenge: "The UK has its own billing calendar, arrears rules and membership handling. Those needed their own system, not changes mixed into the Australian one.",
    approach: "I'm building it as its own app and database, with shared typed contracts between the web app and the API, and adapting the recovery workflows and access rules to how UK operations work.",
    capabilities: [{ title: "UK recovery workflows", text: "Member and case management aligned with UK billing cut-offs, pending payment states, and membership lifecycle rules." }, { title: "Branch-level operations", text: "Branch gym records, administration tools, member views, and an operational dashboard." }, { title: "Structured imports and audit", text: "Import workflows, activity history, and typed domain contracts to keep changes traceable." }, { title: "Separate system foundation", text: "A dedicated Next.js and Express workspace with Supabase authentication and PostgreSQL persistence." }], stack: ["Next.js", "TypeScript", "Express", "Supabase Auth", "PostgreSQL", "pnpm"], visual: "recovery", color: "#e4e7f3", note: "Private business software. The portfolio uses an illustrative preview without operational records or account access.", related: ["revive-recovery-australia", "motovan-shopify"],
  },
  {
    slug: "icybreeze", name: "IcyBreeze", subtitle: "Service booking and administration in Laravel.", category: "Full-stack systems", year: "2026", status: "Local system implementation", role: "Full-stack Laravel development",
    summary: "A website and admin system for an air-conditioning service business: a four-step booking flow, care plans, scheduling, customer records and payment records.",
    challenge: "Customers need an easy way to book. The business needs one reliable view of appointments, prices, schedules and who has paid. Both sides have to use the same records.",
    approach: "Laravel and MySQL hold everything for both the public site and the admin. I connected per-unit pricing, schedule conflict checks, private booking links and marking cash payments after the service is done.",
    capabilities: [{ title: "Four-step booking", text: "Service and unit selection, exact pricing, schedule conflict protection, and customer booking details." }, { title: "Care plans and self-service", text: "Quarterly and biannual care-plan requests, private booking management, and cancellation rules." }, { title: "Admin operations", text: "Appointments, customers, services, subscriptions, dashboard graphs, and reporting in one admin area." }, { title: "Payment records", text: "Unpaid records created with bookings and admin reconciliation after cash collection. Online payment processing is outside the current implementation." }], stack: ["Laravel", "PHP", "MySQL", "Blade", "Vite", "Docker"], visual: "icybreeze", color: "#e3eff6", note: "Implemented and tested locally. The active scope is the customer website and admin dashboard. The preview is an interface illustration.", related: ["rayo-electric", "revive-recovery-australia"],
  },
  {
    slug: "rayo-electric", name: "Rayo Electric", subtitle: "WordPress website and appointment requests.", category: "Full-stack systems", year: "2026", status: "WordPress theme ready for hosting", role: "Custom WordPress & PHP development",
    summary: "A custom WordPress site for an electrician, with editable service pages, an appointment request form, a private inbox for requests, and tracking of where each request came from.",
    challenge: "The site has to explain the services and turn an inquiry into a request the business can actually follow up, and staff need to know where that request came from.",
    approach: "I built a custom PHP WordPress theme that handles both the public pages and the appointment requests, so the business can edit its services and manage requests inside WordPress.",
    capabilities: [{ title: "Custom service website", text: "Responsive marketing pages, editable Services content, business settings, and structured business information." }, { title: "Appointment requests", text: "Preferred date and time window, server-side validation, spam controls, and an admin notification workflow." }, { title: "Admin inbox", text: "Private requests with New, Contacted, Confirmed, Completed, and Cancelled statuses." }, { title: "Attribution capture", text: "UTM parameters, GCLID, landing page, and referrer captured with the request to support marketing follow-up." }], stack: ["WordPress", "PHP", "JavaScript", "CSS", "Marketing attribution"], visual: "rayo", color: "#f3e7ce", note: "The theme is implemented; production hosting and email-delivery configuration remain launch steps. Appointment requests require staff confirmation.", related: ["icybreeze", "motovan-shopify"],
  },
  {
    slug: "bia-skin", name: "BIA Skin", subtitle: "Shopify Broadcast theme customization.", category: "Shopify & ecommerce", year: "2026", status: "Ongoing storefront refinement", role: "Shopify theme development & UI refinement",
    summary: "Ongoing redesign and custom section work on BIA Skin's Shopify store (Broadcast theme), making the homepage, collection and product pages consistent on desktop and mobile.",
    challenge: "Product cards, images, fonts and buttons need to look like one brand, and every customisation has to keep working across different products and screen sizes.",
    approach: "I turn the brand's design direction into theme changes, adjust product and collection interactions, and fix Liquid and CSS issues one by one as they come up.",
    capabilities: [{ title: "Broadcast theme refinement", text: "Homepage, collection, and product page changes to typography, spacing, colors, and responsive layouts." }, { title: "Product-card interactions", text: "Image hover behavior, sold-out states, badges, CTA buttons, review presentation, swatches, and mobile styling." }, { title: "Custom content sections", text: "Collection, story, newsletter, promotional, image, and video sections aligned with the brand direction." }, { title: "Theme maintenance", text: "Liquid and CSS fixes and responsive checks to keep custom elements consistent across the storefront." }], stack: ["Shopify", "Liquid", "Broadcast theme", "JavaScript", "CSS", "Responsive QA"], visual: "commerce", image: "/projects/bia-banner.jpg", color: "#f0e3df", note: "An ongoing contribution to an existing brand storefront. The preview uses the brand’s actual homepage banner. The live storefront may include later changes by the team.", links: [{ label: "Visit BIA Skin", href: "https://www.biaskin.com/" }], related: ["salted-seas", "cencal-motorsport"],
  },
  {
    slug: "cencal-motorsport", name: "CenCal Motorsport", subtitle: "Storewide Shopify development and ongoing improvements.", category: "Shopify & ecommerce", year: "2026–present", status: "Ongoing storewide development", role: "Shopify development across the whole store",
    summary: "Ongoing work across CenCal Motorsport's whole Shopify store, not just one page. They sell automotive parts and accessories organised by vehicle model.",
    challenge: "Customers need to find parts for their vehicle in a large catalogue. Navigation, collections, product pages and the cart have to keep working as the store changes.",
    approach: "I work across the existing store, check how each change affects related pages, and test the path from choosing a vehicle and product through to the cart. Work is ongoing and reviewed as each piece is done.",
    capabilities: [
      { title: "Storewide development", text: "Development work across the Shopify storefront, including its shared theme and page structure." },
      { title: "Catalog and shopping flow", text: "Storewide scope spanning navigation, vehicle-based product discovery, collections, and product pages." },
      { title: "Cart and page consistency", text: "Review how storefront updates connect to shopping actions and the cart across desktop and mobile browsers." },
      { title: "Ongoing refinement", text: "Continued implementation, review, and fixes as store requirements change." },
    ], stack: ["Shopify", "Liquid", "JavaScript", "CSS"], visual: "commerce", image: "/projects/cencal-banner.jpg", color: "#e9e5db",
    note: "Ongoing storewide contribution. This preview uses actual imagery from the public storefront; it does not imply sole authorship of every asset, product, or feature.", links: [{ label: "Visit CenCal Motorsport", href: "https://cencalmotorsport.com/" }], related: ["bia-skin", "geminos"],
  },
  {
    slug: "marcozo", name: "Marcozo", subtitle: "Shopify store setup and custom Liquid sections.", category: "Shopify & ecommerce", year: "2024", status: "Contract build", role: "Shopify storefront development",
    summary: "A contract build of a jewellery Shopify store: store setup, reusable Liquid sections, product layouts, collections and mobile fixes.",
    challenge: "Jewellery sells on clear product photos and details, easy navigation, and a consistent look across the catalogue.",
    approach: "I set up the store around reusable theme sections and product content, using metafields where products needed their own specific information.",
    capabilities: [{ title: "Store structure", text: "Shopify setup, collection organization, navigation, and theme structure." }, { title: "Reusable sections", text: "Custom Liquid sections and metafields supporting flexible brand and product content." }, { title: "Product pages", text: "Product-page layouts that put the photos, details and price where shoppers look for them." }, { title: "Launch revisions", text: "Responsive refinement, mobile QA, and practical launch adjustments." }], stack: ["Shopify", "Liquid", "Metafields", "CSS", "Mobile QA"], visual: "commerce", image: "/brand-assets/marcozo-hero.webp", color: "#e7e2d9", note: "A contract storefront contribution. Brand imagery is from the existing portfolio; the linked website may have changed since delivery.", links: [{ label: "Visit brand website", href: "https://www.marcozo.com/" }], related: ["salted-seas", "pagulayan-cues"],
  },
  {
    slug: "flowpouch", name: "Flowpouch", subtitle: "Storefront, landing page, and funnel support.", category: "Shopify & ecommerce", year: "2024", status: "Team ecommerce project", role: "Shopify development & funnel support",
    summary: "A team project on a wellness brand's store: responsive sections, product information, offer structure and help with email flows.",
    challenge: "Visitors need to understand the product, see the benefits and proof, and get through the offer without getting lost on a small screen.",
    approach: "I built and refined reusable sections, organised the benefits and proof, and worked with the team on how the landing page, product page and follow-up emails connect.",
    capabilities: [{ title: "Responsive sections", text: "Shopify and GemPages page work with clear content order across screen sizes." }, { title: "Offer structure", text: "Benefit hierarchy, product education, proof, FAQs, and practical buying actions." }, { title: "Offer flow", text: "Planning how visitors move from the landing page to checkout, using Funnelish-style offer pages." }, { title: "Email support", text: "Klaviyo and related follow-up support as part of the broader ecommerce journey." }], stack: ["Shopify", "GemPages", "Klaviyo", "Funnelish", "CRO"], visual: "commerce", image: "/brand-assets/flowpouch-hero.webp", color: "#e3e9d9", note: "A collaborative ecommerce project. No conversion uplift is claimed without measured evidence.", links: [{ label: "Visit brand website", href: "https://flowpouch.com/" }], related: ["bia-skin", "salted-seas"],
  },
  {
    slug: "pagulayan-cues", name: "Pagulayan Cues", subtitle: "Theme development and ecommerce integrations.", category: "Shopify & ecommerce", year: "2023", status: "Team ecommerce project", role: "Shopify development & integration support",
    summary: "A team project on a billiard cue store: theme edits, product and collection organisation, mobile navigation, and help setting up analytics and email tools.",
    challenge: "Shoppers compare cues on technical details, so the catalogue has to show those details clearly while keeping browsing simple.",
    approach: "I reorganised products and collections, made responsive theme changes, and helped set up the tools the store uses to track visitors and email customers.",
    capabilities: [{ title: "Catalog organization", text: "Product and collection structure designed for specialist retail browsing." }, { title: "Theme and page work", text: "Shopify theme edits, GemPages support, navigation refinement, and responsive layouts." }, { title: "Analytics support", text: "GA4, Microsoft Clarity, and Merchant Center integration support." }, { title: "Customer communication", text: "Klaviyo integration support alongside the storefront experience." }], stack: ["Shopify", "GemPages", "GA4", "Merchant Center", "Klaviyo"], visual: "commerce", image: "/brand-assets/pagulayan-hero.webp", color: "#e9e1cb", note: "A team-based contribution; current brand content may differ from the delivered work.", links: [{ label: "Visit brand website", href: "https://pagulayancues.com/" }], related: ["marcozo", "motovan-shopify"],
  },
  {
    slug: "two-brothers-grooming", name: "Two Brothers Grooming", subtitle: "Ecommerce content and storefront support.", category: "Shopify & ecommerce", year: "Project work", status: "Storefront project", role: "Ecommerce storefront support",
    summary: "Storefront support for a grooming brand: product content, reusable page sections and shopping layouts for desktop and mobile.",
    challenge: "Grooming products need to show what they do and how to use them, while keeping the store quick to understand.",
    approach: "I helped keep the brand consistent with clear product content, reusable sections and easy-to-find buttons on mobile.",
    capabilities: [{ title: "Product content", text: "Product information that explains what each product does and how to use it." }, { title: "Reusable page sections", text: "Brand-aligned sections for consistent storefront updates." }, { title: "Mobile shopping", text: "Responsive layouts and visible shopping actions." }, { title: "Supporting information", text: "Extra details and layout fixes so shoppers find answers without leaving the page." }], stack: ["Shopify", "Liquid", "Responsive UI", "CRO"], visual: "commerce", image: "/brand-assets/two-brothers-hero.webp", color: "#dfe5db", note: "Storefront support contribution. The brand website is an external reference and may evolve independently.", links: [{ label: "Visit brand website", href: "https://twobrothersgrooming.com/" }], related: ["flowpouch", "marcozo"],
  },
  {
    slug: "sudorcure", name: "SudorCure", subtitle: "Product information and storefront development.", category: "Shopify & ecommerce", year: "Project work", status: "Ecommerce project", role: "Shopify ecommerce development",
    summary: "Shopify work for a store selling a specialist device: navigation, product and treatment information, and mobile-friendly pages.",
    challenge: "A specialist device needs more explanation than an everyday product. Visitors need the information organised and an easy way to explore before deciding.",
    approach: "I helped organise the information, improve navigation between it and the product pages, and adjust the layouts for mobile.",
    capabilities: [{ title: "Product education", text: "Organized product and treatment information presented in understandable sections." }, { title: "Discovery and navigation", text: "Clearer routes between supporting information and product pages." }, { title: "Responsive experience", text: "Shopping journeys and product content refined for smaller screens." }, { title: "Clear next steps", text: "Supporting content and obvious buttons so visitors can find what they need." }], stack: ["Shopify", "Product education", "UX", "Mobile QA"], visual: "commerce", image: "/brand-assets/sudorcure-hero.webp", color: "#e0eaf0", note: "This case study describes ecommerce development work, not medical claims about the product.", links: [{ label: "Visit brand website", href: "https://www.sudorcure.com/" }], related: ["salted-seas", "bia-skin"],
  },
  {
    slug: "motovan-shopify", name: "Motovan → Shopify", subtitle: "Supplier product data integration with Shopify.", category: "API & integrations", year: "2024", status: "B2B integration project", role: "API integration & data validation support",
    summary: "A REST and JSON workflow to sync a B2B supplier's product data into Shopify: product details, SKUs, prices and stock.",
    challenge: "Supplier data and Shopify don't use the same structure. Mismatched fields and wrong stock values need to be caught before they show up in the store.",
    approach: "I mapped the supplier's fields to Shopify's product structure, investigated API mismatches, and checked imported products against the source data in Shopify Admin.",
    capabilities: [{ title: "Field mapping", text: "Translate SKUs, product details, pricing, and inventory into Shopify-ready structures." }, { title: "REST and JSON handling", text: "Work with API responses and structured product data for the synchronization workflow." }, { title: "Catalog validation", text: "Check imported product listings and inventory values in Shopify Admin." }, { title: "Mismatch investigation", text: "Trace API and mapping inconsistencies to support a more reliable catalog." }], stack: ["REST APIs", "JSON", "Shopify Admin", "Product data", "Data validation"], visual: "integration", color: "#e8e9df", note: "The supplier website is a reference only. Integration access and private product synchronization tools are not exposed in this portfolio.", links: [{ label: "Visit supplier website", href: "https://motovan.com/" }], related: ["revive-recovery-uk", "pagulayan-cues"],
  },
  {
    slug: "geminos", name: "Geminos", subtitle: "Shopify store setup and launch preparation.", category: "Shopify & ecommerce", year: "Freelance project", status: "Public store · setup & launch contribution", role: "Shopify store setup",
    summary: "A freelance Shopify setup: storefront configuration, content structure and handover before launch.",
    challenge: "A new store needs its storefront, content and shopping setup in place before anyone can properly review it for launch.",
    approach: "I helped set up the store and prepare it for launch, focusing on a consistent look and what the owner needed at handover.",
    capabilities: [{ title: "Store setup", text: "Support the initial Shopify storefront configuration and presentation." }, { title: "Launch preparation", text: "Help bring the customer-facing store into a reviewable state for launch." }], stack: ["Shopify", "Store setup", "Launch support"], visual: "commerce", image: "/projects/geminos-banner.png", color: "#e8eef9", note: "The preview uses imagery from the current public storefront. My contribution covers store setup and launch preparation; current content may include later changes.", links: [{ label: "Visit Geminos", href: "https://geminos.store/" }], related: ["marcozo", "cencal-motorsport"],
  },
];

export const featuredProjects = projects.slice(0, 4);

export const expertise = [
  { number: "01", title: "Full-stack web development", text: "Web apps with a frontend, backend and database. I build new ones and work on existing codebases.", items: ["Responsive web applications", "Authentication & role-based access", "Dashboards & reporting"], category: "Full-stack systems", icon: "code" },
  { number: "02", title: "Admin & server-side systems", text: "Admin dashboards, member and customer records, data imports, reports, and the server work behind them. Most of my current work is here.", items: ["APIs & business logic", "Data imports & reconciliation", "Server deployment & maintenance"], category: "Full-stack systems", icon: "server" },
  { number: "03", title: "Shopify ecommerce", text: "Shopify theme setup and edits, custom Liquid sections, product and collection pages, app and analytics integrations, and mobile fixes.", items: ["Custom Liquid & theme development", "Product, collection & landing pages", "Integrations & mobile refinement"], category: "Shopify & ecommerce", icon: "shop" },
  { number: "04", title: "Mobile app development", text: "React Native and Expo apps: screens, navigation, backend connections, and device features like camera and location. PetMate is a prototype; the Iligan Bay app and backend are in development.", items: ["App screens, navigation & user flows", "Authentication & API connections", "Camera, location & device testing"], category: "Mobile apps & UI/UX", icon: "mobile" },
];

export const faqs = [
  { question: "What can you build for me?", answer: "Web apps, admin dashboards, API integrations, Shopify stores, custom WordPress sites, React Native apps and Figma prototypes. I can start something new or work on what you already have. Each project page says whether it's live, ongoing, a prototype or still in development." },
  { question: "Can you join an existing team or codebase?", answer: "Yes. Most of my Shopify work has been with teams of designers, copywriters and store owners, and I maintain systems I didn't start. I read through what's already there before I change anything." },
  { question: "Can I see one of your private systems?", answer: "Not with real data. Revive Recovery and similar systems hold member and billing records, so this portfolio only shows illustrations. If you need more, I can walk you through it with non-sensitive examples." },
  { question: "Where are you based?", answer: "Iligan City, Philippines (GMT+8). I work remotely, and I already work with clients in Australia, the US and the UK, so working across time zones is normal for me." },
  { question: "How do we start?", answer: "Message me with what you need, the platform you're on and your deadline. I'll ask questions until the scope is clear, then tell you what I can do and how long it will take." },
];
