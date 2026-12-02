export const projects = [
  {
    id: 1,
    slug: 'school-management-system',
    num: '01',
    title: 'School Management System',
    category: 'ims',
    badge: 'IMS · UGANDA',
    client: 'Secondary School',
    location: 'Kampala, Uganda',
    year: '2024',
    duration: '14 Weeks',
    status: 'Live in Production',
    hosting: 'Hosted · Managed Cloud VPS (Ubuntu / Nginx)',
    deployment: {
      where: 'Kampala Campus Admin Block, Staffrooms & Remote Parent Access',
      environment: 'Managed Cloud VPS (Ubuntu · Nginx · SSL) with automated daily MySQL backups',
      access: 'Desktop & tablet web portals over campus fiber / 4G mobile data',
    },
    users: 'School Administrators, Teachers, Bursars & Parents',
    userRoles: [
      {
        num: '01',
        role: 'School Administrators',
        where: 'Admin Office · Desktop',
        how: 'Admit incoming students, assign class streams, configure grading scales, and review final report cards before publishing.',
      },
      {
        num: '02',
        role: 'Teaching Staff',
        where: 'Staffrooms & Classrooms · Laptop / Tablet',
        how: 'Mark daily class attendance and enter continuous assessment and exam scores straight into live subject gradebooks.',
      },
      {
        num: '03',
        role: 'Bursars & Finance Desk',
        where: 'Accounts Office · Desktop',
        how: 'Issue term tuition invoices, log installment receipts, track arrears, and clear financial holds cleanly.',
      },
      {
        num: '04',
        role: 'Parents & Guardians',
        where: 'Off-Campus · Mobile Web',
        how: 'Sign in remotely on mobile devices to check verified term report cards, attendance summaries, and live fee balances.',
      },
    ],
    use: 'Admissions, academic grading, daily attendance tracking, fee billing, and staff records in one unified portal.',
    summary:
      'End-to-end school administration platform replacing paper registers and fragmented spreadsheets with a unified, role-based system.',
    challenge:
      'Admissions files, student grades, daily attendance sheets, and tuition ledgers lived in disconnected Excel spreadsheets and physical binders. Preparing end-of-term report cards took staff nearly two full weeks and regularly introduced manual calculation errors.',
    solution:
      'We engineered a multi-role web platform with strict permission boundaries for administrators, teachers, and bursars. Teachers enter continuous assessment scores directly into structured gradebooks while the backend validates totals, tracks daily attendance trends, and generates printable PDF report cards cleanly.',
    problemSolutions: [
      {
        num: '01',
        problem: 'Disconnected Excel gradebooks and physical registers delayed end-of-term report cards by up to two weeks.',
        solutionTitle: 'Automated Assessment & PDF Reporting',
        solutionDetail: 'Subject teachers enter marks directly into structured web gradebooks while Laravel automatically validates weightings and generates print-ready report cards in minutes.',
      },
      {
        num: '02',
        problem: 'Manual calculation errors and duplicate student IDs caused disputes between academic offices and parents.',
        solutionTitle: 'Single Cumulative Student Ledger',
        solutionDetail: 'Every admission creates one permanent MySQL student record shared cleanly across attendance, exam grading, and promotions without duplicate entry.',
      },
      {
        num: '03',
        problem: 'Tuition balances and daily attendance sat in isolated office binders invisible to leadership and guardians.',
        solutionTitle: 'Role-Scoped Finance & Parent Portals',
        solutionDetail: 'Bursars reconcile payments live against student accounts while verified parents check attendance, fee statements, and published results online.',
      },
    ],
    deliverables: [
      'Student Admissions & Cumulative Academic Database',
      'Automated Grading & Instant PDF Report Card Generator',
      'Role-Based Daily Attendance & Tuition Billing Ledgers',
      'Staff Directory, Timetable & Parent Summary Views',
    ],
    stackBreakdown: [
      { layer: 'Frontend', items: ['React', 'Tailwind CSS', 'React Router'] },
      { layer: 'Backend & API', items: ['Laravel (PHP 8)', 'REST API', 'Sanctum Auth'] },
      { layer: 'Database & Hosting', items: ['MySQL', 'Managed Cloud VPS', 'Daily Offsite Backups'] },
    ],
    tags: ['React', 'Laravel', 'MySQL', 'Tailwind CSS', 'REST API'],
    outcome: 'Reduced administrative workload by 65% during end-of-term reporting.',
    image:
      'https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=1400&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=1200&q=80',
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&q=80',
    ],
  },
  {
    id: 2,
    slug: 'brand-identity-film',
    num: '02',
    title: 'Brand Identity Film',
    category: 'vfx',
    badge: 'VFX · LAGOS',
    client: 'Fintech Startup',
    location: 'Lagos, Nigeria',
    year: '2024',
    duration: '5 Weeks',
    status: 'Completed & Broadcast',
    hosting: 'Delivered · Digital Broadcast, Product Launch & Social Feeds',
    deployment: {
      where: 'Lagos Launch Event, Website Hero & Multi-Channel Paid Social Feeds',
      environment: '4K Master Delivery + Cloud Media Kit (16:9, 9:16, 1:1 Web-Optimized MP4)',
      access: 'Embedded directly into landing pages, investor pitch decks, and social ad managers',
    },
    users: 'Fintech Brand Marketing Team & Public Launch Audience',
    userRoles: [
      {
        num: '01',
        role: 'Growth & Marketing Team',
        where: 'Lagos HQ · Paid Social & Campaigns',
        how: 'Deployed modular 15s and 30s social cutdowns across Instagram, X, and YouTube pre-roll campaigns.',
      },
      {
        num: '02',
        role: 'Leadership & Investor Relations',
        where: 'Pitch Rooms & Launch Keynote · Large Display',
        how: 'Presented the 90-second flagship brand film during partner briefings and product launch events.',
      },
      {
        num: '03',
        role: 'Prospective App Users',
        where: 'Mobile & Desktop · Product Website',
        how: 'Watched clear animated UI sequences explaining wallet transfers and security flows before downloading.',
      },
    ],
    use: 'Flagship launch film, UI product compositing, and multi-aspect social rollout assets.',
    summary:
      'Motion graphics and visual effects launch film translating a complex financial product into clear, confident visual storytelling.',
    challenge:
      'Ahead of its public rollout, the client needed to explain mobile wallet flows, cross-border transfers, and security architecture to first-time users without dry product screencasts or generic stock templates.',
    solution:
      'Our VFX & Media unit built a custom 90-second launch film combining crisp typography animation, clean UI compositing over live footage, pacing-driven sound design, and calibrated cinema color grading — packaged cleanly into 16:9, 9:16, and 1:1 campaign masters.',
    problemSolutions: [
      {
        num: '01',
        problem: 'Static product screenshots failed to communicate speed, trust, and live wallet mechanics to skeptical first-time users.',
        solutionTitle: 'Bespoke UI Motion Compositing',
        solutionDetail: 'Tracked clean mobile interface animations seamlessly onto live handheld footage so every transfer flow feels tactile and immediate.',
      },
      {
        num: '02',
        problem: 'One widescreen hero video could not perform natively across mobile Reels, LinkedIn, and keynote displays.',
        solutionTitle: 'Modular Multi-Aspect Master Delivery',
        solutionDetail: 'Designed typography safe-zones cleanly from the ground up, exporting native 16:9, 9:16, and 1:1 masters with tailored hooks.',
      },
      {
        num: '03',
        problem: 'Tight launch timeline risked disjointed freelancers handling filming, VFX, and final color grading separately.',
        solutionTitle: 'Single-Studio Production Pipeline',
        solutionDetail: 'Directed editing, After Effects VFX, sound mixing, and DaVinci Resolve grading inside one coordinated 5-week schedule.',
      },
    ],
    deliverables: [
      '90-Second Flagship Launch Brand Film (4K Master)',
      'Custom 2D/3D Typography & Brand Logo Reveal',
      'Live-Action Screen Replacement & UI Motion Compositing',
      'Multi-Platform Social Cutdowns & Graded Stills',
    ],
    stackBreakdown: [
      { layer: 'Motion & VFX', items: ['Adobe After Effects', '3D Camera Tracking', 'Custom Rigs'] },
      { layer: 'Edit & Finish', items: ['Premiere Pro', 'DaVinci Resolve', 'Cinema LUT Pipeline'] },
      { layer: 'Brand Assets', items: ['Illustrator', 'SVG Vector Plates', 'Sound Stem Mixing'] },
    ],
    tags: ['After Effects', 'Premiere Pro', 'DaVinci Resolve', 'Motion Graphics'],
    outcome: 'Surpassed 2M+ organic and campaign views across launch channels.',
    image:
      'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=1400&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1536240478700-b869070f9279?w=1200&q=80',
      'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=1200&q=80',
    ],
  },
  {
    id: 3,
    slug: 'ngo-operations-portal',
    num: '03',
    title: 'NGO Operations Portal',
    category: 'software',
    badge: 'SOFTWARE · EAST AFRICA',
    client: 'Regional Non-Profit Organization',
    location: 'East Africa (5 Regional Offices)',
    year: '2023',
    duration: '12 Weeks',
    status: 'Live in Production',
    hosting: 'Hosted · Dedicated Cloud Server with SSL & Automated Snapshots',
    deployment: {
      where: 'Headquarters + Five Field Offices across Uganda, Kenya & Tanzania',
      environment: 'Dedicated Cloud Server (Node.js / PostgreSQL) with TLS & Scheduled Snapshots',
      access: 'Lightweight browser web portal tuned for low-bandwidth regional mobile connections',
    },
    users: 'Program Coordinators, Field Officers & Institutional Donors',
    userRoles: [
      {
        num: '01',
        role: 'Field Officers',
        where: 'Regional Districts · Mobile / Tablet Browser',
        how: 'Submit weekly community outreach logs, beneficiary counts, and geo-tagged activity updates even on 3G networks.',
      },
      {
        num: '02',
        role: 'Regional Coordinators',
        where: 'District Offices · Laptop',
        how: 'Schedule volunteer deployments, verify incoming field submissions, and track district supply allocations.',
      },
      {
        num: '03',
        role: 'HQ Program Directors',
        where: 'Central Office · Desktop',
        how: 'Monitor cross-region progress in real time, audit expense attachments, and flag resource bottlenecks.',
      },
      {
        num: '04',
        role: 'Institutional Donors',
        where: 'External Partner Access · Read-Only Web Portal',
        how: 'Inspect verified grant utilization milestones and download transparent quarterly impact reports.',
      },
    ],
    use: 'Centralized volunteer scheduling, donor allocation tracking, and multi-region field activity reporting.',
    summary:
      'Custom distributed operations portal unifying volunteer rosters, donor disbursements, and field reporting across five regional branches.',
    challenge:
      'Field officers operating across five districts submitted weekly activity updates over chat apps and PDF attachments, leaving headquarters unable to reconcile donor impact metrics or spot urgent regional supply gaps on time.',
    solution:
      'We built a lightweight, low-bandwidth Node.js & React operations hub anchored on PostgreSQL. Regional coordinators log structured field milestones and expense receipts directly, feeding real-time regional summaries and clean audit-ready donor reports.',
    problemSolutions: [
      {
        num: '01',
        problem: 'Field reports arrived via chat messages and mismatched PDFs, delaying HQ visibility by days or weeks.',
        solutionTitle: 'Structured Web Field Submissions',
        solutionDetail: 'Standardized React submission forms capture field milestones, attachments, and location tags straight into PostgreSQL in real time.',
      },
      {
        num: '02',
        problem: 'Heavy enterprise portals stalled on patchy 3G mobile data in rural outreach districts.',
        solutionTitle: 'Low-Bandwidth Payload Architecture',
        solutionDetail: 'Kept bundle sizes lean with compressed API JSON responses so coordinators log updates smoothly on basic mobile browsers.',
      },
      {
        num: '03',
        problem: 'Auditors and donors lacked transparent proof linking grant allocations to completed regional milestones.',
        solutionTitle: 'Audit-Ready Donor Grant Portal',
        solutionDetail: 'Built read-only donor views pairing each regional expenditure directly with verified coordinator approvals and PDF impact exports.',
      },
    ],
    deliverables: [
      'Regional Field Activity Submission & Approval Workflow',
      'Volunteer Roster & Deployment Scheduling Engine',
      'Donor Grant Allocation & Milestone Transparency Portal',
      'Scheduled CSV / PDF Impact Export Suite',
    ],
    stackBreakdown: [
      { layer: 'Frontend', items: ['React', 'Responsive Web App', 'Low-Bandwidth Forms'] },
      { layer: 'Backend & API', items: ['Node.js', 'Express', 'Role-Scoped JWT Auth'] },
      { layer: 'Database & Hosting', items: ['PostgreSQL', 'Dedicated Cloud VPS', 'TLS Encryption'] },
    ],
    tags: ['React', 'Node.js', 'PostgreSQL', 'Express', 'REST API'],
    outcome: 'Unified all 5 regional offices onto one shared real-time operational portal.',
    image:
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1400&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1200&q=80',
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&q=80',
    ],
  },
  {
    id: 4,
    slug: 'inventory-management-system',
    num: '04',
    title: 'Inventory Management System',
    category: 'ims',
    badge: 'IMS · NIGERIA',
    client: 'Multi-Branch Retail Chain',
    location: 'Abuja & Lagos, Nigeria',
    year: '2024',
    duration: '10 Weeks',
    status: 'Live in Production',
    hosting: 'Hosted · Hybrid Cloud Server with Branch Sync',
    deployment: {
      where: 'Central Warehouse + Retail Outlets across Abuja & Lagos',
      environment: 'Hybrid Cloud Server (Laravel / MySQL) with live inter-branch inventory sync',
      access: 'Warehouse barcode terminals, store counter desktops & executive dashboards',
    },
    users: 'Warehouse Managers, Procurement Leads & Retail Branch Cashiers',
    userRoles: [
      {
        num: '01',
        role: 'Warehouse Managers',
        where: 'Central Depot · Barcode Terminal & Desktop',
        how: 'Receive supplier batches, log SKU quantities, and authorize outbound stock transfers to retail outlets.',
      },
      {
        num: '02',
        role: 'Branch Supervisors & Cashiers',
        where: 'Abuja & Lagos Retail Stores · Store Counter',
        how: 'Confirm incoming branch stock, reconcile daily SKU movement, and flag damaged or low-shelf items.',
      },
      {
        num: '03',
        role: 'Procurement & Finance Leads',
        where: 'Head Office · Executive Dashboard',
        how: 'Respond to automated low-stock alerts, compare supplier pricing, and audit cross-branch shrinkage.',
      },
    ],
    use: 'Multi-branch stock tracking, automated low-stock reorder triggers, supplier ledgers, and sales reconciliation.',
    summary:
      'Real-time inventory control platform connecting central warehouses and retail outlets with instant variance tracking.',
    challenge:
      'Independent branch POS logs meant head office only discovered stock shrinkage or shortages weeks later during manual stocktakes, causing frequent lost sales on fast-moving SKUs and over-ordering on slow items.',
    solution:
      'We engineered a centralized Laravel + MySQL inventory ledger tracking every stock receipt, inter-branch transfer, and daily point-of-sale deduction. Automated thresholds alert procurement before shelf-outs happen, while Chart.js dashboards surface shrinkage immediately.',
    problemSolutions: [
      {
        num: '01',
        problem: 'Unconnected branch spreadsheets hid stock shrinkage and expired batches until quarterly physical stocktakes.',
        solutionTitle: 'Immutable Stock Movement Ledger',
        solutionDetail: 'Every warehouse receipt, branch dispatch, and store adjustment logs an audited user trail in MySQL immediately.',
      },
      {
        num: '02',
        problem: 'Best-selling products regularly ran out on store shelves while slow SKUs sat overstocked at the warehouse.',
        solutionTitle: 'Automated Reorder Threshold Triggers',
        solutionDetail: 'Dynamic SKU minimums alert procurement automatically when a branch dips below target stock cover.',
      },
      {
        num: '03',
        problem: 'Inter-branch stock transfers lacked handoff confirmation, creating recurring reconciliation disputes.',
        solutionTitle: 'Two-Step Dispatch & Receipt Sign-Off',
        solutionDetail: 'Sending depots log outbound manifests and receiving supervisors confirm exact counts before store stock increments.',
      },
    ],
    deliverables: [
      'SKU Barcode Ledger & Inter-Branch Stock Transfer Tracking',
      'Automated Minimum-Threshold Reorder Alerts',
      'Supplier Purchase Order & Invoice Matching Module',
      'Executive Stock Variance & Turnover Dashboards',
    ],
    stackBreakdown: [
      { layer: 'Interface & Visuals', items: ['Laravel Blade', 'JavaScript', 'Chart.js Analytics'] },
      { layer: 'Core Engine', items: ['Laravel (PHP 8)', 'Ledger Audit Trail', 'REST API'] },
      { layer: 'Database & Hosting', items: ['MySQL', 'Hybrid Cloud Server', 'Branch Sync Jobs'] },
    ],
    tags: ['Laravel', 'MySQL', 'Chart.js', 'REST API'],
    outcome: 'Cut cross-branch stock discrepancies by 80% within the first quarter.',
    image:
      'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=1400&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1553413077-190dd305871c?w=1200&q=80',
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&q=80',
    ],
  },
  {
    id: 5,
    slug: 'product-launch-campaign',
    num: '05',
    title: 'Product Launch Campaign',
    category: 'vfx',
    badge: 'VFX · NIGERIA',
    client: 'Consumer Brand',
    location: 'Nigeria',
    year: '2023',
    duration: '3 Weeks',
    status: 'Completed & Shipped',
    hosting: 'Delivered · Retail Displays, Paid Ads & Nationwide Social Channels',
    deployment: {
      where: 'Nationwide Retail LED Displays, Broadcast Ads & Digital Feeds',
      environment: 'Graded Broadcast ProRes Masters + Compressed 9:16 / 16:9 Social Packages',
      access: 'Supplied via shared asset repository for agency media buyers and retail partners',
    },
    users: 'Brand Marketing Teams & Nationwide Consumer Audience',
    userRoles: [
      {
        num: '01',
        role: 'Media Buyers & Agency Planners',
        where: 'Paid Social & Digital Ad Managers',
        how: 'Scheduled 12 aspect-ratio calibrated video spots tailored for mobile feeds, stories, and pre-roll placements.',
      },
      {
        num: '02',
        role: 'In-Store Retail Activations',
        where: 'Supermarkets & Flagship Retail Screens',
        how: 'Looped high-contrast packshot commercial cuts on vertical retail displays at point of purchase.',
      },
      {
        num: '03',
        role: 'Retail Shoppers & Viewers',
        where: 'Mobile Feeds & Physical Aisles',
        how: 'Experienced crisp visual product reveals and feature highlights leading directly into launch offers.',
      },
    ],
    use: 'Studio product cinematography, packshot VFX transitions, teaser spots, and animated brand identity rollout.',
    summary:
      'High-speed commercial visual campaign delivering 12 cohesive video and motion assets for nationwide product launch.',
    challenge:
      'The client faced a tight three-week retail launch window requiring uniform cinema-grade video ads, vertical social reels, and animated packaging reveals across retail displays and paid digital channels simultaneously.',
    solution:
      'Our media crew directed a focused studio tabletop shoot followed by parallel editing, clean packshot compositing, and animated lockups — shipping 12 color-matched masters cleanly ahead of retail shelf rollout.',
    problemSolutions: [
      {
        num: '01',
        problem: 'Static product photography blended into crowded social feeds and failed to pause mobile scrollers.',
        solutionTitle: 'High-Contrast Packshot VFX Reveals',
        solutionDetail: 'Shot crisp macro tabletop plates enhanced with precision motion tracking and tactile lighting transitions.',
      },
      {
        num: '02',
        problem: 'Media buyers needed 12 separate aspect ratios and durations inside a strict 21-day launch deadline.',
        solutionTitle: 'Parallel Edit & Master Pipeline',
        solutionDetail: 'Structured a shared timeline template cutting master commercial edits alongside vertical retail screen exports.',
      },
      {
        num: '03',
        problem: 'Color differences across retail LED displays and smartphone screens risked diluting brand packaging tones.',
        solutionTitle: 'Calibrated DaVinci Resolve Grading',
        solutionDetail: 'Balanced broadcast and Rec.709 color passes so packaging tones stayed faithful across physical and digital placements.',
      },
    ],
    deliverables: [
      '30-Second Hero Commercial Spot & 3 Teaser Cuts',
      'Packshot Tracking VFX & Animated Brand Lockup',
      'Vertical & Square Paid Social Ad Suite (12 Assets)',
      'Broadcast Color Grading & Audio Loudness Mastering',
    ],
    stackBreakdown: [
      { layer: 'Production', items: ['Cinema Camera Rig', 'Controlled Studio Lighting', 'Macro Motion'] },
      { layer: 'VFX & Motion', items: ['Adobe After Effects', 'Clean-Plate Compositing', '2D Type'] },
      { layer: 'Post & Finish', items: ['Premiere Pro', 'DaVinci Resolve', 'Broadcast Mastering'] },
    ],
    tags: ['Premiere Pro', 'After Effects', 'DaVinci Resolve'],
    outcome: 'Delivered all 12 launch-ready campaign assets inside 3 weeks.',
    image:
      'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=1400&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=1200&q=80',
      'https://images.unsplash.com/photo-1536240478700-b869070f9279?w=1200&q=80',
    ],
  },
  {
    id: 6,
    slug: 'ecommerce-platform',
    num: '06',
    title: 'E-commerce Platform',
    category: 'software',
    badge: 'SOFTWARE · UGANDA',
    client: 'Growing Retail SME',
    location: 'Kampala, Uganda',
    year: '2025',
    duration: '10 Weeks',
    status: 'Staged for Release',
    hosting: 'Staged · Cloud Staging Environment (Pre-Production)',
    deployment: {
      where: 'Public Online Storefront & Back-Office Dispatch Room in Kampala',
      environment: 'Cloud Staging Server (React SPA + Laravel API + Stripe Webhooks)',
      access: 'Customer mobile web storefront + staff fulfillment dashboard',
    },
    users: 'Online Shoppers, Fulfillment Staff & Store Administrators',
    userRoles: [
      {
        num: '01',
        role: 'Online Shoppers',
        where: 'Mobile & Desktop Web Storefront',
        how: 'Browse categorized product variants, inspect live stock availability, and complete fast Stripe checkout.',
      },
      {
        num: '02',
        role: 'Fulfillment & Dispatch Staff',
        where: 'Packing Room · Tablet / Desktop',
        how: 'View verified incoming orders immediately upon payment confirmation and update courier dispatch status.',
      },
      {
        num: '03',
        role: 'Store Administrators',
        where: 'Back Office · Admin Portal',
        how: 'Manage product pricing, variant stock counts, promotional discounts, and weekly revenue summaries.',
      },
    ],
    use: 'Custom online storefront, variant catalog browsing, integrated Stripe checkout, and order fulfillment portal.',
    summary:
      'Bespoke headless storefront and merchant order engine built to eliminate slow third-party template bottlenecks.',
    challenge:
      'Off-the-shelf templates slowed mobile checkout down across 4G connections and lacked structured inventory synchronization with the merchant’s local fulfillment workflow.',
    solution:
      'We architected a fast React frontend connected directly to a Laravel REST order engine, supporting instant catalog filtering, webhook-verified Stripe checkout flows, real-time stock reservation, and an uncluttered dispatch admin console.',
    problemSolutions: [
      {
        num: '01',
        problem: 'Heavy template themes inflated page load times on 4G connections, hurting mobile cart completion.',
        solutionTitle: 'Lean Headless React Storefront',
        solutionDetail: 'Eliminated bloated plugins cleanly with cached catalog queries and lightweight mobile-first checkout screens.',
      },
      {
        num: '02',
        problem: 'Concurrent shoppers occasionally purchased the final unit of an item during payment confirmation delays.',
        solutionTitle: 'Atomic Stock Reservation Engine',
        solutionDetail: 'Laravel reserves inventory cleanly on checkout intent and commits deductions strictly via verified Stripe webhooks.',
      },
      {
        num: '03',
        problem: 'Dispatch teams relied on manual phone confirmations to track which paid orders were packed and shipped.',
        solutionTitle: 'Live Fulfillment & Dispatch Queue',
        solutionDetail: 'Packing staff work off a clear live order status board updating customer tracking notifications automatically.',
      },
    ],
    deliverables: [
      'Fast Mobile-First Storefront & Product Variant Search',
      'Webhook-Verified Stripe Payment & Order Engine',
      'Customer Order History & Dispatch Notifications',
      'Merchant Catalog, Pricing & Fulfillment Dashboard',
    ],
    stackBreakdown: [
      { layer: 'Storefront', items: ['React', 'Tailwind CSS', 'Optimized Asset Loading'] },
      { layer: 'Order Engine', items: ['Laravel (PHP 8)', 'Stripe Webhooks', 'REST API'] },
      { layer: 'Data & Staging', items: ['MySQL', 'Cloud Staging Server', 'CI Build Pipeline'] },
    ],
    tags: ['React', 'Laravel', 'MySQL', 'Stripe API', 'Tailwind CSS'],
    outcome: 'Benchmarked at 3x faster checkout completion in pre-launch testing.',
    image:
      'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1400&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=1200&q=80',
      'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1200&q=80',
    ],
  },
];

export const projectFilters = [
  { label: 'All', value: 'all' },
  { label: 'Software', value: 'software' },
  { label: 'IMS', value: 'ims' },
  { label: 'VFX', value: 'vfx' },
];
