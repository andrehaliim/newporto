// ============================================
// EDIT DI SINI: ganti semua data placeholder
// dengan data kamu yang sebenarnya.
// ============================================

export const profile = {
  name: "Andre Haliim",
  role: "Software Engineer",
  tagline:
    "From idea to production, I build, lead, and ship.",
  location: "Bandung, Indonesia",
  status: "Open to work",
  email: "Email",
  photo: "/photo.svg",
  cvURL: "https://docs.google.com/document/d/1Yhk5RqckFqxK6kJyHU0w1hS2Bb2ffZL2nAXczlpAd3w/export?format=pdf",
  socials: {
    github: "https://github.com/andrehaliim",
    linkedin: "https://linkedin.com/in/andrehaliim",
    instagram: "https://instagram.com/andrehaliim",
    spotify: "https://open.spotify.com/user/andrehaliim",
  },
  description: {
    paragraph1:
      "I’m a Software Engineer with 5+ years of experience building Flutter apps, from first prototype to release. I like turning ideas and business requirements into reliable products that work in the real world, not just in a demo.",
    paragraph2:
      "At Infonet Global Tech I’m the primary mobile developer on three client apps: an offline-first gold trading app used by 100+ field sales agents across Indonesia, a car auction app for a Philippines-based client, and a field inspection app sold to two enterprise clients. I build each one in Flutter and Dart from planning to production, and keep improving it after launch.",
    paragraph3:
      "Outside client work I build my own products. Deenly and Laundryan are on Google Play, and StatefulBar, a Windows taskbar tool for Flutter developers written in C# and .NET, is on the Microsoft Store. They are where I try ideas like offline-first data, background work and home screen widgets without the constraints of a client project.",
    paragraph4:
      "AI coding assistants are part of how I work every day, and they help me ship new apps and fixes faster. I also set up the GitLab CI/CD pipelines that build the Android releases for all three client apps.",
    paragraph5:
      "I first learned Android through Kotlin, in my thesis and in Dicoding courses. Today I write native Kotlin when a Flutter app needs it, for things like home screen widgets. I’m also growing beyond mobile with Python and FastAPI, so I can build products across the stack.",
  },
  // The large pull quote beside the About paragraphs
  aboutHighlight:
    "I turn ideas and business requirements into reliable products that work in the real world, not just in a demo.",
};

export const company = {
  legalName: "PT Andre Haliim Studio",
  city: "Kota Tasikmalaya, Indonesia",
  email: "contact@andrehaliim.com",
};

// Grouped like the resume's Skills section, plus the web and tooling items
// that only the website lists.
export const skills = {
  languages: [
    "Dart",
    "Kotlin",
    "C#",
    "Python",
    "JavaScript",
  ],
  mobile: [
    "Flutter",
    "Android",
    "Provider",
    "Riverpod",
    "Dio",
    "REST APIs",
    "Firebase",
    "Google Maps",
    "WorkManager",
    "Offline-first architecture",
  ],
  webBackend: [
    "FastAPI",
    "Next.js",
  ],
  storage: [
    "PostgreSQL",
    "SQLite",
    "ObjectBox",
  ],
  testing: [
    "Unit testing",
    "Flutter integration tests",
    "GitLab CI/CD",
    "GitHub Actions",
  ],
  tools: [
    "Git",
    "Android Studio",
    "VS Code",
    "Google Play Console",
    "Postman",
    "ADB",
    "Vercel",
  ],
  aiTools: [
    "Claude Code",
    "Antigravity",
  ],
};

// Sections of the projects area, in display order. To add one, put it here and
// give its projects the same category; a section without projects stays hidden.
export const projectCategories = [
  {
    id: "office",
    title: "Office Work",
    description: "Flutter apps built for clients at Infonet Global Tech.",
  },
  {
    id: "mobile",
    title: "Mobile Apps",
    description: "My own apps, published on Google Play.",
  },
  {
    id: "windows",
    title: "Windows Apps & Widgets",
    description: "Desktop tools and Rainmeter skins.",
  },
] as const;

export type ProjectCategoryId = (typeof projectCategories)[number]["id"];

export const projects = [
  {
    id: "proj-1",
    name: "gts",
    category: "office",
    // Accent tone sampled from the app UI, used for icon tiles on the detail page
    tone: "#00b2ea",
    title: "Gold Trading & Sales App",
    description: "An offline-first mobile app for recording gold trading transactions across a nationwide sales network.",
    overview: [
      "Gold trading agents and shops often rely on manual record-keeping or systems that depend entirely on a stable internet connection, even though buying and selling gold demands speed, high accuracy in weight and price calculations, and frequently happens in locations with unreliable connectivity. Multi-stage payments and receivables tracked manually are also prone to human error.",
      "GTS Mobile is an offline-first gold trading application that manages the entire transaction flow, from recording trades and payments to tracking receivables, with reliable data synchronization even when the connection drops. Gold weight and price calculations use decimal-level precision to avoid rounding discrepancies that matter in the precious metals business.",
      "The app speeds up transactions in the field, reduces the risk of human error in payment and receivables recording, keeps operating without internet access, and delivers instant reports and receipt printing via Bluetooth printer, all from a single mobile application."
    ],
    image: "/projects/gts/logo.png",
    // Store-style preview screenshots
    screenshotStyle: "store",
    screenshots: [
      "/projects/gts/store/01_beranda.png",
      "/projects/gts/store/02_penjualan.png",
      "/projects/gts/store/03_pembayaran.png",
      "/projects/gts/store/04_sinkronisasi.png",
      "/projects/gts/store/05_piutang.png",
      "/projects/gts/store/06_persediaan.png",
      "/projects/gts/store/07_qr_pelanggan.png",
      "/projects/gts/store/08_kartu_qr.png",
      "/projects/gts/store/09_laporan.png",
      "/projects/gts/store/10_komisi.png"
    ],
    screenshotDescription: [
      "Your sales at a glance",
      "Record sales in seconds",
      "Take payment in gold or rupiah",
      "Keeps working offline",
      "See what's overdue",
      "Track the stock you carry",
      "Find any customer fast",
      "QR cards for customers",
      "Daily report as PDF",
      "Commission at a glance"
    ],
    descriptionPoints: [
      "Gold Trading Transaction Management — records purchases and sales with high-precision weight and price calculations",
      "Payment & Receivables Module — real-time tracking of staged payments and customer balances",
      "Offline First Mode — keeps every operation running without internet, syncing automatically once back online",
      "Bluetooth Receipt Printing — instant on-site receipt printing via Bluetooth thermal printer",
      "Dashboard & Visual Reports — interactive charts for monitoring transaction performance",
      "Multi Flavor Build Support — Beta, Dev, Staging, and Live environments in a single codebase",
      "Real Time Notifications — push notifications for important transaction updates",
      "PDF Report Export — print and share transaction summaries in PDF format"
    ],
    componentsUsed: [
      {
        name: "ObjectBox",
        type: "Database",
        url: "https://pub.dev/packages/objectbox"
      },
      {
        name: "Dio",
        type: "Networking",
        url: "https://pub.dev/packages/dio"
      },
      {
        name: "Decimal",
        type: "Utility",
        url: "https://pub.dev/packages/decimal"
      },
      {
        name: "Drago Blue Printer",
        type: "Hardware Integration",
        url: "https://pub.dev/packages/drago_blue_printer"
      },
      {
        name: "Firebase Crashlytics",
        type: "Monitoring",
        url: "https://pub.dev/packages/firebase_crashlytics"
      },
      {
        name: "Firebase Messaging",
        type: "Notifications",
        url: "https://pub.dev/packages/firebase_messaging"
      },
      {
        name: "FL Chart",
        type: "Data Visualization",
        url: "https://pub.dev/packages/fl_chart"
      },
      {
        name: "PDFrx",
        type: "Document Rendering",
        url: "https://pub.dev/packages/pdfrx"
      },
      {
        name: "Currency Text Input Formatter",
        type: "UI/Formatting",
        url: "https://pub.dev/packages/currency_text_input_formatter"
      },
      {
        name: "Internet Connection Checker",
        type: "Connectivity",
        url: "https://pub.dev/packages/internet_connection_checker"
      }
    ],
    tech: ["Flutter", "Dart", "ObjectBox", "Firebase", "REST API", "Bluetooth"],
    demoUrl: null,
    repoUrl: null,
    featured: true,
    isPersonal: false
  },
  {
    id: "proj-2",
    name: "afc",
    category: "office",
    // Accent tone sampled from the app UI, used for icon tiles on the detail page
    tone: "#3b5bdb",
    title: "AutoFleet Capital",
    description:
      "A mobile front-end for an international car auction platform sourcing vehicles from Japan and New Zealand.",
    overview: [
      "Users across various regions in Japan who wanted to participate in car auctions often struggled to attend in person, leaving them dependent on local presence or intermediaries to bid on vehicles from auction houses. This gap made it difficult for buyers outside major auction hubs to access listings, track real-time updates, and make timely bidding decisions.",
      "AFC Mobile bridges auction houses and bidders by bringing the entire car auction experience to mobile, with continuously updated vehicle data, accurate pricing calculations, and tools that let users browse listed vehicles in detail from anywhere. The app also includes recommendation features that help users discover and share auction listings with other potential bidders.",
      "By moving the auction process to mobile, AFC removes the need for physical presence, speeds up how quickly users can act on new listings, and improves accuracy in pricing and data through real-time synchronization, making car auctions accessible to buyers regardless of location."
    ],
    image: "/projects/afc/logo.png",
    // Store-style preview screenshots
    screenshotStyle: "store",
    screenshots: [
      "/projects/afc/store/01_home.png",
      "/projects/afc/store/02_auction_list.png",
      "/projects/afc/store/03_car_detail.png",
      "/projects/afc/store/04_send_offer.png",
      "/projects/afc/store/05_offer_list.png",
      "/projects/afc/store/06_upcoming_auction.png"
    ],
    screenshotDescription: [
      "Your auction desk, mobile",
      "Search Japan's auctions",
      "Check every car first",
      "Send offers in minutes",
      "Fresh stock every day",
      "Plan the week's auctions"
    ],
    descriptionPoints: [
      "Real Time Auction Listings — continuously updated vehicle data synced directly from auction houses",
      "Multi Image Vehicle Gallery — browse detailed vehicle photos with full-screen viewing and carousel sliders",
      "Accurate Price Calculation — precise currency formatting and computation for bidding and vehicle values",
      "Vehicle Recommendation & Sharing — recommend listed vehicles to other users to encourage bidding",
      "Advanced Search & Filtering — dropdown-based search to quickly find vehicles matching specific criteria",
      "Image Compression & Optimization — efficient photo uploads even under limited connectivity",
      "Document & File Handling — attach and manage auction-related files and documents",
      "Responsive Cross-Device UI — consistent layout and scaling across different screen sizes"
    ],
    componentsUsed: [
      {
        name: "Dio",
        type: "Networking",
        url: "https://pub.dev/packages/dio"
      },
      {
        name: "Flutter Image Compress",
        type: "Media Optimization",
        url: "https://pub.dev/packages/flutter_image_compress"
      },
      {
        name: "Multi Image Picker View",
        type: "Media Handling",
        url: "https://pub.dev/packages/multi_image_picker_view"
      },
      {
        name: "Image Picker",
        type: "Media Handling",
        url: "https://pub.dev/packages/image_picker"
      },
      {
        name: "Fan Carousel Image Slider",
        type: "UI/Media Display",
        url: "https://pub.dev/packages/fan_carousel_image_slider"
      },
      {
        name: "Currency Text Input Formatter",
        type: "UI/Formatting",
        url: "https://pub.dev/packages/currency_text_input_formatter"
      },
      {
        name: "Flutter ScreenUtil",
        type: "Responsive Design",
        url: "https://pub.dev/packages/flutter_screenutil"
      },
      {
        name: "Dropdown Search",
        type: "UI Component",
        url: "https://pub.dev/packages/dropdown_search"
      },
      {
        name: "File Picker",
        type: "File Handling",
        url: "https://pub.dev/packages/file_picker"
      },
      {
        name: "Provider",
        type: "State Management",
        url: "https://pub.dev/packages/provider"
      }
    ],
    tech: ["Flutter", "Dart", "REST API"],
    demoUrl: null,
    repoUrl: null,
    featured: true,
    isPersonal: false
  },
  {
    id: "proj-3",
    name: "fika",
    category: "office",
    // Accent tone sampled from the app UI, used for icon tiles on the detail page
    tone: "#2f6f6b",
    title: "Field Inspection App",
    description:
      "A customizable field inspection platform with configurable digital questionnaires.",
    overview: [
      "Conventional field inspections often rely on paper-based or manual reporting, making them prone to human error, difficult to monitor in real time, and issues are typically only discovered by admins after the report is completed — not at the moment they occur.",
      "FIKA Mobile was built as a digital solution to this problem. Admins can create inspection questionnaires with multiple question types (multiple choice, numeric input, yes/no), then assign them to field officers. Officers must check in based on their location (via geolocator) before filling out the questionnaire on-site, and any answer falling outside the defined normal range is automatically flagged as an issue and converted into a ticket for the admin. Final validation includes a digital signature and an on-site selfie as proof of attendance.",
      "With this flow, inspections become faster, more accurate, and automatically documented — admins can act on issues as soon as they're found, without waiting for a manual report, while minimizing the risk of invalid or inaccurate field data."
    ],
    image: "/projects/fika/logo.png",
    // Store-style preview screenshots
    screenshotStyle: "store",
    screenshots: [
      "/projects/fika/store/01_home.png",
      "/projects/fika/store/02_schedule.png",
      "/projects/fika/store/03_question.png",
      "/projects/fika/store/04_photo.png",
      "/projects/fika/store/05_issue_report.png",
      "/projects/fika/store/06_checklist.png",
      "/projects/fika/store/07_summary.png",
      "/projects/fika/store/08_issues.png",
      "/projects/fika/store/09_issue_detail.png",
      "/projects/fika/store/10_dark.png"
    ],
    screenshotDescription: [
      "Your day at a glance",
      "Never miss an audit",
      "Answer in a single tap",
      "Photo proof on the spot",
      "Report issues as you go",
      "Nothing left unanswered",
      "Sign off and check out",
      "Track every issue",
      "Follow up until closed",
      "Easy on the eyes"
    ],
    descriptionPoints: [
      "Dynamic Questionnaire Engine — Inspection forms are built dynamically with 3 question types: multiple choice, numeric input, and yes/no, displayed sequentially using PageView.builder.",
      "Location based Check in/Check out — Officers must be physically present at the location (validated in real time via geolocator) before starting a questionnaire, and check out once it's completed.",
      "Automatic Issue Detection — The system automatically flags answers that fall outside the defined normal range for each question, instantly triggering an issue report form.",
      "Issue Ticketing — Issues reported in the field are converted into tickets and sent directly to the admin for follow-up.",
      "Digital Signature & Selfie Verification — Final validation includes a digital signature (Syncfusion Signature Pad) and an on-site selfie as proof of attendance.",
      "Photo Documentation — Field conditions and issues are documented through the image_picker package.",
      "Authentication — Secure login flow with session persistence using SharedPreferences, managed via Provider.",
      "Data Sync (Cache vs Fetch) — Cached issue data is separated from freshly fetched data to maintain performance and consistency.",
      "Smooth UX — Loading animations, snackbar notifications, and smooth page transitions for a better user experience.",
    ],
    componentsUsed: [
      {
        name: "shared_preferences",
        type: "Local Storage",
        url: "https://pub.dev/packages/shared_preferences"
      },
      {
        name: "provider",
        type: "State Management",
        url: "https://pub.dev/packages/provider"
      },
      {
        name: "syncfusion_flutter_signaturepad",
        type: "Digital Signature Pad",
        url: "https://pub.dev/packages/syncfusion_flutter_signaturepad"
      },
      {
        name: "image_picker",
        type: "Image Picker",
        url: "https://pub.dev/packages/image_picker"
      },
      {
        name: "timer_count_down",
        type: "Countdown Timer",
        url: "https://pub.dev/packages/timer_count_down"
      },
      {
        name: "intl",
        type: "Internationalization & Date Formatting",
        url: "https://pub.dev/packages/intl"
      },
      {
        name: "geolocator",
        type: "Location Services",
        url: "https://pub.dev/packages/geolocator"
      },
    ],
    tech: ["Flutter", "Dart", "Geolocation"],
    demoUrl: null,
    repoUrl: null,
    featured: false,
    isPersonal: false
  },
  {
    id: "proj-4",
    name: "deenly",
    category: "mobile",
    // Accent tone sampled from the app UI, used for icon tiles on the detail page
    tone: "#0f5c4a",
    title: "Deenly — Islamic Companion App",
    description:
      "An all-in-one Islamic app for prayer times and tracking, the Quran with audio, Qibla, dhikr, Hijri calendar and zakat.",
    overview: [
      "Deenly began with the everyday frustrations of using Muslim apps. Prayer times, the Quran and dhikr usually live in separate apps. Many of the popular ones show so many ads that it is hard to worship in peace, and some ask for an account or track how you use them. Deenly brings everything together in one calm app. It has no ads and no accounts, and it does not track you.",
      "The app is built around the daily prayers. Deenly shows accurate times for your location or any city you choose, plays the adhan, and lets you tick off each prayer and look back at your history. Around that sit the Quran with translation and verse by verse audio, a Qibla compass with a list of nearby mosques, morning and evening dhikr, daily duas and a digital tasbih. It also covers what comes up less often: a Hijri calendar with holidays and sunnah fasting days, and zakat calculators that use today's gold and silver prices.",
      "I built Deenly on my own and I still maintain it, so every bug report and suggestion reaches me directly. It is on Google Play for Android. Give it a try, and if something is missing, tell me through the contact form on this site."
    ],
    image: "/projects/deenly/logo.png",
    // Store-style preview screenshots
    screenshotStyle: "store",
    screenshots: [
      "/projects/deenly/store/01_home.png",
      "/projects/deenly/store/02_quran.png",
      "/projects/deenly/store/03_prayers.png",
      "/projects/deenly/store/04_qibla.png",
      "/projects/deenly/store/05_dzikir.png",
      "/projects/deenly/store/06_calendar.png",
      "/projects/deenly/store/07_zakat.png",
      "/projects/deenly/store/08_tasbih.png",
      "/projects/deenly/store/09_doa.png",
      "/projects/deenly/store/10_mosque.png",
      "/projects/deenly/store/11_home_dark.png",
      "/projects/deenly/store/12_widget.png"
    ],
    screenshotDescription: [
      "Your worship companion",
      "Read the Quran your way",
      "Track your daily prayers",
      "Find the Qibla anywhere",
      "Morning & evening dhikr",
      "Complete Hijri calendar",
      "Calculate zakat with ease",
      "Digital tasbih",
      "Daily duas",
      "Find nearby mosques",
      "Easy on the eyes",
      "Prayer times at a glance"
    ],
    descriptionPoints: [
      "Location Aware Prayer Times — Accurate prayer times for where you are or for any city you choose, and they still work without internet.",
      "Prayer Tracker — Tick off each prayer once it is done, right from the schedule or the reminder, and see your history.",
      "Adhan & Reminders — Hear the adhan at prayer time, with an optional heads-up 10 minutes before.",
      "Quran with Audio — Read all 114 surahs with English or Indonesian translation, listen verse by verse, and pick up where you left off.",
      "Qibla Compass & Mosque Finder — A compass that points to the Qibla, plus a list of mosques and prayer rooms near you.",
      "Daily Worship — Morning and evening dhikr, daily duas, the 99 names of Allah, a digital tasbih and a daily hadith.",
      "Hijri Calendar — See Islamic holidays and sunnah fasting days, with a reminder the night before.",
      "Zakat Calculators — Work out zakat on income, savings, gold, trade, fitrah and fidyah using today's gold and silver prices.",
      "Home Screen Widget — See the next prayer time on your home screen without opening the app.",
      "Multi Language & Dark Mode — Available in English and Indonesian, with a dark mode that is easy on the eyes at night."
    ],
    componentsUsed: [
      {
        name: "home_widget",
        type: "Home Screen Widget",
        url: "https://pub.dev/packages/home_widget"
      },
      {
        name: "workmanager",
        type: "Background Task Scheduler",
        url: "https://pub.dev/packages/workmanager"
      },
      {
        name: "flutter_local_notifications",
        type: "Push Notifications",
        url: "https://pub.dev/packages/flutter_local_notifications"
      },
      {
        name: "sqflite",
        type: "Local Database",
        url: "https://pub.dev/packages/sqflite"
      },
      {
        name: "provider",
        type: "State Management",
        url: "https://pub.dev/packages/provider"
      },
      {
        name: "just_audio",
        type: "Quran Audio Playback",
        url: "https://pub.dev/packages/just_audio"
      },
      {
        name: "geolocator",
        type: "GPS Location Services",
        url: "https://pub.dev/packages/geolocator"
      },
      {
        name: "flutter_compass",
        type: "Device Compass Sensor (Qibla Direction)",
        url: "https://pub.dev/packages/flutter_compass"
      },
      {
        name: "Al Adhan API",
        type: "Prayer Times Calculations",
        url: "https://aladhan.com/prayer-times-api"
      },
      {
        name: "Gold API",
        type: "Live Gold & Silver Prices",
        url: "https://gold-api.com/"
      }
    ],
    tech: ["Flutter", "Dart", "SQLite", "REST API", "Android"],
    demoUrl: null,
    repoUrl: null,
    storeUrl: "https://play.google.com/store/apps/details?id=com.andrehaliim.deenly",
    privacyUrl: "/projects/deenly/privacy",
    featured: false,
    isPersonal: true
  },
  {
    id: "proj-5",
    name: "laundryan",
    category: "mobile",
    // Accent tone sampled from the app UI, used for icon tiles on the detail page
    tone: "#2b8ac0",
    title: "Laundryan — Laundry Tracker App",
    description:
      "A personal laundry tracker that catalogs your clothes and checks every item in and out, so nothing goes missing.",
    overview: [
      "Laundryan began with the small frustrations of using a laundry service. A shirt goes missing and you only notice days later, or someone else's socks come back in your bag. The receipt usually shows only the weight, so nobody can say which pieces went in. The app records every item you drop off and checks each one back in when you pick it up.",
      "It keeps a wardrobe catalog, saves each drop-off as a session and checks every piece back in at pickup as returned, lost or swapped. All of it lives in a local SQLite database, so the app always knows what is at home, in the wash or missing, and it works offline. If something is missing, it writes the WhatsApp message to the laundry for you, and reminders follow the device's timezone so they arrive before the laundry is ready.",
      "This is my own project, and I keep it updated myself. If you have ever lost a sock to the laundry, download it from Google Play and try it on your next load."
    ],
    image: "/projects/laundryan/logo.png",
    screenshotStyle: "store",
    screenshots: [
      "/projects/laundryan/store/01_sessions.png",
      "/projects/laundryan/store/02_checklist.png",
      "/projects/laundryan/store/03_summary_whatsapp.png",
      "/projects/laundryan/store/04_session_detail.png",
      "/projects/laundryan/store/05_report_missing.png",
      "/projects/laundryan/store/06_wardrobe.png",
      "/projects/laundryan/store/07_add_item.png",
      "/projects/laundryan/store/08_add_session.png",
      "/projects/laundryan/store/09_categories.png",
      "/projects/laundryan/store/10_sessions_dark.png"
    ],
    screenshotDescription: [
      "Never lose laundry again",
      "Check items at pickup",
      "Missing items? One tap",
      "Know when it's ready",
      "Flag lost or swapped",
      "Your closet, cataloged",
      "Add clothes in seconds",
      "Never miss pickup time",
      "Categories your way",
      "Easy on the eyes at night"
    ],
    descriptionPoints: [
      "Wardrobe Catalog — Add clothes with a photo (camera or gallery), category, quantity and notes, then search and filter them by name or category.",
      "Laundry Sessions — Each drop-off becomes a session with the laundry’s name, address, WhatsApp number, drop-off date and estimated ready time. A live status moves on its own from Dropped → Washing → Ready for Pickup → Verified.",
      "Pickup Verification Checklist — Check items back in one by one, enter partial quantities, and mark pieces as Returned, Lost or Swapped. The wardrobe updates its available stock automatically.",
      "Lost Item Tracking — Unresolved items stay flagged in history until you mark them Found or Permanently lost, so your wardrobe count stays accurate.",
      "WhatsApp & Call Shortcuts — One tap opens WhatsApp with a pre-written message listing the missing items, or calls the laundry directly.",
      "Ready Reminders — An optional notification fires 2 hours before the estimated ready time, scheduled against the device’s local timezone. If notifications are blocked, the app says so and links to system settings.",
      "Custom Categories — Built-in categories (T-shirt, Shirt, Outerwear, Pants, Socks and more), plus your own categories with custom icons.",
      "Multi Language Support — Full EN/ID localization using Flutter’s ARB-based system, with plural-aware strings.",
      "Dark Mode — A soft, theme-aware UI with a matching native splash screen for both light and dark themes."
    ],
    componentsUsed: [
      {
        name: "drift",
        type: "Reactive SQLite Database (Type-safe ORM)",
        url: "https://pub.dev/packages/drift"
      },
      {
        name: "provider",
        type: "State Management",
        url: "https://pub.dev/packages/provider"
      },
      {
        name: "flutter_local_notifications",
        type: "Scheduled Reminder Notifications",
        url: "https://pub.dev/packages/flutter_local_notifications"
      },
      {
        name: "timezone",
        type: "Timezone-aware Scheduling",
        url: "https://pub.dev/packages/timezone"
      },
      {
        name: "flutter_timezone",
        type: "Device Timezone Detection",
        url: "https://pub.dev/packages/flutter_timezone"
      },
      {
        name: "image_picker",
        type: "Camera & Gallery Photo Capture",
        url: "https://pub.dev/packages/image_picker"
      },
      {
        name: "path_provider",
        type: "Local Photo Storage",
        url: "https://pub.dev/packages/path_provider"
      },
      {
        name: "url_launcher",
        type: "WhatsApp & Phone Call Integration",
        url: "https://pub.dev/packages/url_launcher"
      },
      {
        name: "shared_preferences",
        type: "Persistent User Settings",
        url: "https://pub.dev/packages/shared_preferences"
      },
      {
        name: "hugeicons",
        type: "Icon Library",
        url: "https://pub.dev/packages/hugeicons"
      }
    ],
    tech: ["Flutter", "Dart", "SQLite", "Android"],
    demoUrl: null,
    repoUrl: null,
    storeUrl: "https://play.google.com/store/apps/details?id=com.andrehaliim.laundryan",
    privacyUrl: "/projects/laundryan/privacy",
    featured: false,
    isPersonal: true
  },
  {
    id: "proj-6",
    name: "statefulbar",
    category: "windows",
    // Accent tone sampled from the screenshot frames, used for icon tiles on the detail page
    tone: "#103a63",
    title: "StatefulBar — Flutter Taskbar Widget for Windows",
    description:
      "A Windows taskbar widget that replaces Android Studio's run toolbar for Flutter: pick a device, run, hot reload and stop without opening the IDE.",
    overview: [
      "Running and debugging a Flutter app usually means keeping a full IDE open, and on a Windows PC with little RAM that alone can make everything else slow. StatefulBar moves Run, Hot reload and Stop into a small taskbar widget that uses about 30 to 40 MB of memory when idle. With the IDE closed, the code can live in any lighter editor and the PC keeps that memory for everything else. It works with any Flutter project.",
      "Most of the work went into living inside the taskbar. The widget docks next to the tray on any monitor and follows the Windows theme, and when the taskbar fills up it switches to a smaller size. Behind the buttons it runs flutter run in machine mode and reads the app's logs from the Dart VM service, so it can tell when a reload failed and point to the error. A small command line tool, sbar, talks to the widget over a named pipe. Terminals and AI agents such as Claude Code use it to hot reload and read errors without starting a second copy of the app.",
      "StatefulBar is a solo project written in C# with WPF on .NET. It is open source under the MIT license, collects no data, and is available on the Microsoft Store, with a Windows installer also on GitHub Releases."
    ],
    image: "/projects/statefulbar/logo.png",
    screenshotStyle: "store",
    // Desktop screenshots are 16:9, so the gallery shows them wide instead of as phone frames
    screenshotOrientation: "landscape",
    screenshots: [
      "/projects/statefulbar/store/01_widget.png",
      "/projects/statefulbar/store/02_cli.png",
      "/projects/statefulbar/store/03_log.png",
      "/projects/statefulbar/store/04_devices.png",
      "/projects/statefulbar/store/05_git.png",
      "/projects/statefulbar/store/06_tools.png",
      "/projects/statefulbar/store/07_sizes.png",
      "/projects/statefulbar/store/08_menu.png"
    ],
    screenshotDescription: [
      "Flutter in your taskbar",
      "Ready for AI agents",
      "Find the error fast",
      "Every device, one click",
      "Review, commit, push",
      "Flutter tools, one click",
      "Fits any taskbar",
      "Make it yours"
    ],
    descriptionPoints: [
      "Lives in the Taskbar — Docks into the Windows 10 and 11 taskbar next to the clock, on any monitor, and stays out of the way while you code.",
      "Run Controls — Pick the project, git branch, run configuration and device from chips on the widget, then Run, Hot reload, Hot restart and Stop.",
      "Devices & Emulators — Lists connected devices and starts Android emulators straight from the device list.",
      "Imports IDE Configs — Reads run configurations from Android Studio and VS Code, and runs projects through fvm when they use it.",
      "Flutter Tools — Pub get, clean, build_runner and doctor in one click, with the output going to the log.",
      "Git Built In — Fetch, pull, push, commit and switch branches, and review the diff of changed files before committing.",
      "Log Window — Search the log, show errors only, and jump to the next error.",
      "sbar CLI for AI Agents — Terminals and agents like Claude Code, Codex and Cursor can hot reload and read errors with the sbar command.",
      "Sizes & Themes — Full, Compact or Buttons only, with light and dark themes and an adjustable background opacity."
    ],
    componentsUsed: [
      {
        name: ".NET 10 & WPF",
        type: "Desktop UI Framework",
        url: "https://learn.microsoft.com/dotnet/desktop/wpf/"
      },
      {
        name: "Win32 API",
        type: "Taskbar Docking & Multi-monitor Placement",
        url: "https://learn.microsoft.com/windows/win32/api/"
      },
      {
        name: "flutter run --machine",
        type: "Flutter Daemon Protocol (Run & Hot Reload)",
        url: "https://github.com/flutter/flutter/blob/master/packages/flutter_tools/doc/daemon.md"
      },
      {
        name: "Dart VM Service",
        type: "App Log & Error Reading",
        url: "https://github.com/dart-lang/sdk/blob/main/runtime/vm/service/service.md"
      },
      {
        name: "Named Pipes",
        type: "sbar CLI ↔ Widget Communication",
        url: "https://learn.microsoft.com/windows/win32/ipc/named-pipes"
      },
      {
        name: "GitHub Releases API",
        type: "Update Check (GitHub Installer Build)",
        url: "https://docs.github.com/rest/releases/releases"
      },
      {
        name: "Inno Setup",
        type: "Windows Installer",
        url: "https://jrsoftware.org/isinfo.php"
      },
      {
        name: "MSIX",
        type: "Microsoft Store Packaging & Automatic Updates",
        url: "https://learn.microsoft.com/windows/msix/overview"
      },
      {
        name: "xUnit",
        type: "Unit Testing",
        url: "https://xunit.net/"
      }
    ],
    tech: ["C#", ".NET", "WPF", "Windows"],
    // Downloads go through the Microsoft Store; the GitHub installer is only reachable from the repository
    demoUrl: null,
    repoUrl: "https://github.com/andrehaliim/statefulbar",
    storeUrl: "https://apps.microsoft.com/detail/9PK75924K9WT?cid=DevShareMCLPCS",
    privacyUrl: "https://github.com/andrehaliim/statefulbar/blob/main/PRIVACY.md",
    featured: false,
    isPersonal: true
  },
  // Checks every category against projectCategories without widening the inferred types
] satisfies ({ category: ProjectCategoryId } & Record<string, unknown>)[];

interface MiniProject {
  name: string;
  category: ProjectCategoryId;
  title: string;
  description: string;
  /** Backdrop behind the screenshot */
  tone: string;
  image: { src: string; width: number; height: number };
  tech: string[];
  repoUrl: string;
}

// Small tools shown as compact cards that open GitHub. They have no detail page,
// so they live outside `projects`, which also feeds the routes and the sitemap.
export const miniProjects: MiniProject[] = [
  {
    name: "deenly-rainmeter",
    category: "windows",
    title: "Deenly for Rainmeter",
    description: "Prayer times, a countdown and adhan notifications on the Windows desktop.",
    tone: "#0b3b30",
    image: { src: "/projects/deenly-rainmeter/widget.png", width: 230, height: 406 },
    tech: ["Rainmeter", "Lua"],
    repoUrl: "https://github.com/andrehaliim/deenly-rainmeter",
  },
  {
    name: "drrewnote",
    category: "windows",
    title: "drrewnote",
    description: "Sticky notes that stay on the desktop, out of the taskbar and Alt+Tab.",
    tone: "#5b616b",
    image: { src: "/projects/drrewnote/note.png", width: 280, height: 233 },
    tech: ["Rainmeter", "Lua"],
    repoUrl: "https://github.com/andrehaliim/drrewnote",
  },
];

// Short facts shown under the hero buttons
export const heroHighlights = [
  { value: "5+ years", label: "building mobile apps" },
  { value: `${projects.length + miniProjects.length} projects`, label: "featured below" },
  { value: "Mobile Dev", label: "Infonet Global Tech" },
];

export const experience = [
  {
    id: "exp-1",
    role: "Software Engineer",
    company: "Infonet Global Tech",
    period: "June 2021 — Present",
    // Kept word for word with the resume's Professional Experience bullets.
    // **...** marks a phrase rendered bold by the Experience component.
    description: [
      "Served as the **primary mobile developer** for **three client-facing applications**, building each in Flutter and Dart from planning to production use and handling bug fixes after launch.",
      "Integrated **AI coding assistants** into the daily development workflow, **speeding up delivery** of new apps and bug fixes.",
      "Built client-ready prototypes for live sales demos, helping **sell the field inspection app to two enterprise clients**.",
      "Set up **GitLab CI/CD pipelines** that build Android APKs for **all three apps**."
    ],
  },
];

// Pre-career roles shown as a compact "Earlier" note under the timeline.
// Not counted toward the "5+ years" figure.
export const earlierExperience = [
  {
    id: "early-1",
    role: "Intern",
    detail: "Planning, Engineering and Deployment Unit",
    company: "Telkom Indonesia",
    year: "2019",
  },
  {
    id: "early-2",
    role: "Laboratory Assistant",
    detail: "Digital System & Electronics",
    company: "Padjadjaran University",
    year: "2018",
  },
];
