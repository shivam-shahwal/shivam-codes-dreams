import codAFestCert from "@/assets/cert-codafest.jpg.asset.json";
import cyberSecurityCert from "@/assets/cert-cybersecurity.jpg.asset.json";
import pythonCoderCert from "@/assets/cert-python-coder.png.asset.json";
import iotForgedResult from "@/assets/iot-detector-forged-result.jpg.asset.json";
import iotGenuineResult from "@/assets/iot-detector-genuine-result.jpg.asset.json";
import iotGuiIdle from "@/assets/iot-gui-idle.png.asset.json";
import iotGuiEnrolling from "@/assets/iot-gui-enrolling.png.asset.json";
import iotGuiEnrollWebcam from "@/assets/iot-gui-enroll-webcam.png.asset.json";
import iotGuiTrained from "@/assets/iot-gui-trained.png.asset.json";
import iotGuiVerifying from "@/assets/iot-gui-verifying.png.asset.json";
import iotGuiGenuine from "@/assets/iot-gui-genuine.png.asset.json";
import iotGuiForged from "@/assets/iot-gui-forged.png.asset.json";
import resumePdf from "@/assets/resume-shivam.pdf.asset.json";
import resumePreview from "@/assets/resume-preview.png.asset.json";
import profilePhoto from "@/assets/shivam-profile.jpg.asset.json";

const ASSET_BASE = "https://shivam-codes-dreams.lovable.app";
const resolveAssetUrl = (url: string) => (url?.startsWith("/__l5e/") ? `${ASSET_BASE}${url}` : url);

export const profile = {
  name: "Shivam Kuamr Shah",
  greeting: "Hi, I'm Shivam 👋",
  title: "Computer Science & Engineering Student | Developer | Technology Enthusiast",
  headline: "Building Digital Experiences That Solve Real Problems.",
  intro:
    "Computer Science & Engineering student with hands-on experience in full-stack web development, IoT, programming, UI/UX, and project development.",
  status: "Open to Opportunities • Projects • Collaboration",
  email: "shivamkumarshah2709@gmail.com",
  phone: "+91-7725006751",
  github: "https://github.com/shivam-shahwal",
  linkedin: "https://www.linkedin.com/in/shivam-singrauli/",
  photo: "/images/shivam-profile.jpg",
  resumeSummary:
    "Computer Science & Engineering student with hands-on experience in full-stack web development, IoT, programming, UI/UX, and project development.",
  resumeUrl: "/resume-shivam.pdf",
  resumePreview: resolveAssetUrl(resumePreview.url),
} as const;

export const navItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "education", label: "Education" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "achievements", label: "Achievements" },
  { id: "certificates", label: "Certificates" },
  { id: "career-goal", label: "Career Goal" },
  { id: "contact", label: "Contact" },
];

export const aboutCards = [
  {
    title: "Developer",
    text: "Building full-stack web applications, REST APIs, and practical software solutions.",
  },
  {
    title: "Problem Solver",
    text: "Regularly practicing programming, core algorithms, and technical problem solving.",
  },
  {
    title: "Prototyper & Builder",
    text: "Turning ideas into functional prototypes across web and IoT embedded systems.",
  },
  {
    title: "Continuous Learner",
    text: "Exploring modern web architectures, AI-powered applications, and emerging technologies.",
  },
];

export const aboutFocus = [
  "Programming",
  "Full-stack web development",
  "IoT",
  "UI/UX",
  "Databases",
  "API integration",
  "Project development",
  "Problem solving",
  "Rapid prototyping",
];

export const stats = [
  { value: 45, suffix: "+", label: "Programming Problems Solved" },
  { value: 25, suffix: " Days", label: "LeetCode Badge" },
  { value: 4, suffix: "", label: "Featured Projects" },
  { value: 5, suffix: "+", label: "UI/UX Interfaces Designed" },
  { value: 20, prefix: "Top ", suffix: " / 50+ Teams", label: "Hackathon Ranking" },
];

export const skillGroups = [
  {
    title: "Programming Languages",
    items: ["Python", "Java", "C", "C++", "TypeScript", "HTML", "CSS"],
  },
  {
    title: "Technologies",
    items: ["DBMS", "Node.js", "React.js", "Tailwind CSS", "Express.js", "Vite", "Arduino", "IoT"],
  },
  {
    title: "Databases / Tools",
    items: ["MySQL", "MongoDB", "Firebase", "Firestore", "Git", "GitHub", "Figma", "Arduino IDE"],
  },
  {
    title: "APIs / Services",
    items: [
      "Google Gemini API",
      "Google Maps API",
      "Weather API",
      "Firebase Authentication",
      "DigiLocker",
    ],
  },
];

export const softSkills = [
  "Problem Solving",
  "Team Collaboration",
  "Rapid Prototyping",
  "Time Management",
  "Adaptability",
];

export const areasOfInterest = [
  "Full-Stack Web Development",
  "IoT & Embedded Systems",
  "AI-powered Applications",
  "UI/UX & Figma",
  "API Integration",
  "Problem Solving",
  "Rapid Prototyping",
];

export const currentlyExploring = [
  "AI-powered applications",
  "Modern full-stack development",
  "IoT systems",
  "UI/UX and prototyping",
  "API integrations",
  "Firebase-based applications",
];

export const careerGoal = {
  statement:
    "My goal is to grow as a software developer by building practical digital solutions, strengthening my full-stack development skills, and continuously exploring technologies across web development, AI, IoT, and modern software systems.",
  supporting:
    "I want to apply my programming, problem-solving, rapid prototyping, and project development skills to real-world challenges while continuously learning and improving.",
};

export const whatIBring = {
  statement:
    "I bring a combination of programming fundamentals, full-stack web development, IoT experience, UI/UX design knowledge, API integration, database experience, rapid prototyping, and hands-on project development.",
  cards: [
    {
      title: "Problem Solving",
      description:
        "Solid foundation in programming logic, algorithms, and analytical problem resolution.",
    },
    {
      title: "Team Collaboration",
      description:
        "Effective teamwork, clear communication, and collaborative ownership in project settings.",
    },
    {
      title: "Rapid Prototyping",
      description:
        "Fast-paced implementation from wireframes to functional web and hardware prototypes.",
    },
    {
      title: "Adaptability",
      description:
        "Quick learning curve across diverse tech stacks, new frameworks, and modern developer tools.",
    },
  ],
};

export type Project = {
  slug: string;
  title: string;
  category: string;
  filters: string[];
  date: string;
  description: string;
  overview: string;
  problem: string;
  objective: string;
  solution: string;
  features: string[];
  technologies: string[];
  architecture: string[];
  contribution: string[];
  challenges: string[];
  learning: string[];
  outcome: string;
  futureImprovements: string[];
  image: string;
  gallery: { src?: string; label: string }[];
  github: string;
  liveDemo: string;
};

export const projects: Project[] = [
  {
    slug: "iot-fake-signature-detector",
    title: "IoT Based Fake Signature Detector",
    category: "IoT / Embedded Systems",
    filters: ["IoT"],
    date: "October 2025 – December 2025",
    description:
      "Developed an IoT-based prototype to detect and identify potentially fake signatures using an ESP32 microcontroller.",
    overview:
      "A low-cost IoT prototype built around an ESP32 microcontroller that reads sensor input and gives real-time feedback about potentially fake signatures through an LCD, LED indicators, and a buzzer.",
    problem:
      "Signature verification in everyday manual settings is subjective, error-prone, and offers no immediate automated feedback.",
    objective:
      "Build an affordable microcontroller prototype that processes sensor data and signals potential mismatches in real time.",
    solution:
      "An ESP32 programmed with Embedded C/C++ in the Arduino IDE, interfaced with sensors for input capture, an LCD for output, LEDs for status, and a buzzer for alerts.",
    features: [
      "Integrated sensors, LCD display, LED indicators, and buzzer for real-time feedback",
      "Programmed ESP32 using Arduino IDE for sensor interfacing, data processing, and output control",
      "Designed the system with clear visual and audio alerts for intuitive interaction",
      "Gained hands-on experience in IoT hardware integration and microcontroller programming",
      "Designed and tested hardware setup to demonstrate a low-cost signature verification system",
      "Real-time system testing and output verification",
    ],
    technologies: ["ESP32", "Arduino IDE", "Embedded C/C++", "Sensors", "LCD", "LED", "Buzzer"],
    architecture: [
      "Sensors capture signing motion and input data",
      "ESP32 processes incoming sensor data in real time",
      "Verification logic calculates detection threshold",
      "LCD displays result while LED indicators and buzzer provide real-time status feedback",
    ],
    contribution: [
      "Developed an IoT-based prototype to detect and identify potentially fake signatures using an ESP32 microcontroller",
      "Integrated sensors, LCD display, LED indicators, and buzzer to provide real-time feedback based on the detection result",
      "Programmed the ESP32 using Arduino IDE for sensor interfacing, data processing, and output control",
      "Designed the system with clear visual and audio alerts, making verification results easy to understand",
      "Conducted hardware testing to demonstrate a practical low-cost verification prototype",
    ],
    challenges: [
      "Interfacing multiple hardware peripherals reliably on a single ESP32 microcontroller",
      "Handling sensor noise and establishing reliable threshold calibration",
      "Keeping the real-time feedback loop responsive and immediate",
    ],
    learning: [
      "Hands-on experience in IoT hardware integration and sensor interfacing",
      "Microcontroller programming with Embedded C/C++ in Arduino IDE",
      "Real-time embedded system testing and debugging",
    ],
    outcome:
      "A functional low-cost signature verification prototype that demonstrated practical IoT hardware integration, sensor interfacing, microcontroller programming, and real-time system testing.",
    futureImprovements: [
      "Wireless IoT telemetry to a cloud monitoring dashboard",
      "Advanced multi-sensor calibration for higher verification fidelity",
      "Custom 3D-printed enclosure for compact portability",
    ],
    image: resolveAssetUrl(iotGuiIdle.url),
    gallery: [
      {
        src: resolveAssetUrl(iotGuiIdle.url),
        label: "Signature Verification System — Main Dashboard & User ID Entry (IDLE State)",
      },
      {
        src: resolveAssetUrl(iotGuiVerifying.url),
        label: "Signature Verification GUI — Real-time Verification Mode (VERIFYING status)",
      },
      {
        src: resolveAssetUrl(iotGuiTrained.url),
        label:
          "Signature Verification GUI — Model Trained & Saved (One-Class SVM model_User01.pkl)",
      },
      {
        src: resolveAssetUrl(iotGuiEnrollWebcam.url),
        label: "Signature Capture Interface — Real-time camera signature capture window",
      },
      {
        src: resolveAssetUrl(iotGuiEnrolling.url),
        label: "Signature Enrollment — Capturing genuine signature dataset for training",
      },
      {
        src: resolveAssetUrl(iotGuiGenuine.url),
        label: "Detection Result — Genuine signature detected (Green system indicator)",
      },
      {
        src: resolveAssetUrl(iotGuiForged.url),
        label: "Detection Result — Forged signature alert (Red system warning)",
      },
      {
        src: resolveAssetUrl(iotGenuineResult.url),
        label: "ESP32 Hardware Output — Genuine verification with green LED & LCD display",
      },
      {
        src: resolveAssetUrl(iotForgedResult.url),
        label:
          "ESP32 Hardware Output — Forged signature alert with red LED, LCD notification & buzzer",
      },
    ],
    github: "[ADD GITHUB PROJECT LINK]",
    liveDemo: "[ADD LIVE DEMO LINK]",
  },
  {
    slug: "aidsphere",
    title: "AidSphere",
    category: "Full-Stack / Disaster Aid Platform",
    filters: ["Full Stack", "Web"],
    date: "January 2026 – February 2026",
    description:
      "Engineered a real-time disaster-aid platform connecting victims, donors, NGOs, volunteers, and government through a unified system.",
    overview:
      "AidSphere is a comprehensive real-time disaster-aid platform connecting disaster victims with donors, NGOs, volunteers, and governmental agencies for efficient relief delivery and live map tracking.",
    problem:
      "Disaster relief is often hindered by fragmented communication, untracked aid distribution, unverified volunteers, and delays in emergency SOS requests.",
    objective:
      "Build a unified platform with real-time distress detection, live geospatial coordination, direct aid flow, and verified volunteer management.",
    solution:
      "A React.js and Tailwind CSS web application powered by Node.js, Express.js, MongoDB, and Socket.io for live updates, integrated with Leaflet and Google Maps API for tracking, JWT authentication, and DigiLocker volunteer verification.",
    features: [
      "SOS-based requests for food, shelter, blood, and medical assistance",
      "Direct donor-to-victim aid flow",
      "Real-time coordination using Socket.io",
      "Live map tracking through Leaflet and Google Maps APIs",
      "JWT authentication and DigiLocker-based volunteer verification",
      "Keyword-based distress detection",
      "Fundraising and donor contribution workflows",
      "Admin monitoring and emergency response oversight",
      "Mental-health assistance and long-term support",
      "Adopt-a-family support program",
    ],
    technologies: [
      "React.js",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Socket.io",
      "Leaflet",
      "Google Maps API",
      "JWT",
      "DigiLocker",
    ],
    architecture: [
      "React.js and Tailwind CSS responsive interface for victims, volunteers, and donors",
      "Node.js and Express.js REST API with Socket.io real-time event streaming",
      "MongoDB database storing SOS emergencies, relief resources, and verified users",
      "Leaflet and Google Maps API for dynamic geospatial aid mapping",
      "JWT auth and DigiLocker integration for volunteer identity validation",
    ],
    contribution: [
      "Engineered a real-time disaster-aid platform connecting victims, donors, NGOs, volunteers, and government through a unified system",
      "Orchestrated SOS-based requests for food, shelter, blood, and medical assistance with direct donor-to-victim aid flow",
      "Enabled real-time coordination using Socket.io and live map tracking through Leaflet/Google Maps APIs",
      "Strengthened platform security and trust using JWT authentication and DigiLocker-based volunteer verification",
      "Implemented keyword-based distress detection, fundraising, admin monitoring, and mental-health/adopt-a-family support",
    ],
    challenges: [
      "Synchronizing real-time emergency SOS alerts across connected clients with zero latency",
      "Managing dynamic map markers and route calculations using Leaflet and Google Maps APIs",
      "Designing multi-role authorization and trustworthy volunteer identity verification",
    ],
    learning: [
      "Architecting event-driven web applications with Socket.io and Express.js",
      "Geospatial mapping and coordinate management in full-stack applications",
      "Implementing secure government-backed identity verification via DigiLocker",
    ],
    outcome:
      "A complete real-time disaster aid platform that speeds up emergency responses, coordinates aid logistics, validates volunteers, and ensures transparent direct support for victims.",
    futureImprovements: [
      "Offline-first PWA support for low-bandwidth or disconnected disaster areas",
      "Automated SMS/USSD alert gateway for non-smartphone users",
      "AI-driven predictive demand forecasting for relief supplies",
    ],
    image: "/images/aidsphere/aidsphere-hero.png",
    gallery: [
      {
        src: "/images/aidsphere/aidsphere-hero.png",
        label: "AidSphere — Global Response Network Dashboard & Live Tactical Intelligence",
      },
      {
        src: "/images/aidsphere/aidsphere-sos-protocol.png",
        label: "AidSphere — Critical Response Protocol & Real-Time SOS Request Initialization",
      },
      {
        src: "/images/aidsphere/aidsphere-unit-induction.png",
        label: "AidSphere — Unit Induction & Operational Identity Registration Portal",
      },
      {
        src: "/images/aidsphere/aidsphere-role-select.png",
        label: "AidSphere — Multi-Role Access Selection (Victim, Volunteer, NGO, Admin, Donor)",
      },
    ],
    github: "[ADD GITHUB PROJECT LINK]",
    liveDemo: "[ADD LIVE DEMO LINK]",
  },
  {
    slug: "shahwal-room-rent-complex",
    title: "Shahwal Room Rent Complex",
    category: "Full-Stack Web Project",
    filters: ["Full Stack", "Web"],
    date: "April 2026 – August 2026",
    description:
      "Created a responsive property rental website for showcasing rooms, amenities, gallery, location, and contact information.",
    overview:
      "A responsive property rental website that presents available rooms with amenities, a categorized gallery, location details, and direct WhatsApp and phone enquiry options for visitors.",
    problem:
      "Room seekers had no single reliable place to view accurate room details, amenities, location, and real-time availability, having to rely on scattered phone calls.",
    objective:
      "Build a fast, mobile-friendly rental website where rooms, amenities, and availability are clear, and enquiries can be made in one tap.",
    solution:
      "A Next.js and React frontend with reusable TypeScript UI components and Tailwind CSS, backed by an Express.js REST API and MongoDB (Mongoose) for room information, with WhatsApp, phone, and Google Maps integrations.",
    features: [
      "Responsive property rental website",
      "Interactive room listings with availability indicators",
      "Amenities showcase",
      "Categorized gallery with fullscreen image viewing",
      "Location details with Google Maps integration",
      "Direct WhatsApp enquiry integration",
      "Direct phone enquiry functionality",
      "Mobile navigation and responsive layout",
      "Reusable UI components built with TypeScript and Tailwind CSS",
      "Contact information and inquiry forms",
    ],
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
    ],
    architecture: [
      "Next.js + React frontend with reusable, typed UI components and Tailwind CSS",
      "Express.js REST API endpoints for managing room information and availability",
      "MongoDB with Mongoose schemas for rooms, amenities, and gallery data",
      "Client actions route to WhatsApp, phone dialer, and Google Maps",
    ],
    contribution: [
      "Created a responsive property rental website for showcasing rooms, amenities, gallery, location, and contact information",
      "Crafted a modern frontend using Next.js, React, TypeScript, and Tailwind CSS with reusable components for different sections",
      "Connected an Express.js and MongoDB backend with Mongoose to manage room information through REST API endpoints",
      "Added interactive room listings, categorized gallery with fullscreen viewing, availability indicators, and direct WhatsApp/phone enquiry",
      "Enhanced user experience with mobile navigation, Google Maps location integration, and reusable UI components",
    ],
    challenges: [
      "Keeping high-resolution gallery images fast and responsive across mobile and desktop",
      "Structuring Mongoose data models for easy room updates and amenity management",
      "Designing reusable components instead of repeating layout code",
    ],
    learning: [
      "Structuring a full-stack project across a typed Next.js frontend and Express.js REST API",
      "Working with Mongoose schemas and REST API route design",
      "Building a modular UI component system with Tailwind CSS",
    ],
    outcome:
      "A production-ready responsive rental website where rooms, amenities, gallery, and location are presented clearly, allowing visitors to enquire directly via WhatsApp or phone.",
    futureImprovements: [
      "Admin dashboard for managing room listings and availability without code changes",
      "Online booking and deposit payment integration",
      "Automated tenant inquiry management system",
    ],
    image: "/images/shahwal/shahwal-cover.png",
    gallery: [
      {
        src: "/images/shahwal/shahwal-cover.png",
        label: "Shahwal Room Rent Complex — Hero & Property Facade Overview",
      },
      {
        src: "/images/shahwal/shahwal-hero-highlights.png",
        label: "Shahwal Room Rent Complex — Property Highlights & Key Amenities",
      },
      {
        src: "/images/shahwal/shahwal-about-property.png",
        label: "Shahwal Room Rent Complex — About the Property & Room Interior",
      },
      {
        src: "/images/shahwal/shahwal-amenities.png",
        label: "Shahwal Room Rent Complex — Practical Facilities & Daily Living Amenities",
      },
      {
        src: "/images/shahwal/shahwal-video-tour.png",
        label: "Shahwal Room Rent Complex — Property Walkthrough & Room Tour Video Section",
      },
      {
        src: "/images/shahwal/shahwal-why-choose-us.png",
        label: "Shahwal Room Rent Complex — Why Choose Us Feature Highlights",
      },
      {
        src: "/images/shahwal/shahwal-location-map.png",
        label: "Shahwal Room Rent Complex — Interactive Google Maps Location & Directions",
      },
      {
        src: "/images/shahwal/shahwal-cta-banner.png",
        label: "Shahwal Room Rent Complex — Direct WhatsApp & Call Enquiry Banner",
      },
      {
        src: "/images/shahwal/shahwal-footer-contact.png",
        label: "Shahwal Room Rent Complex — Footer Navigation & Owner Contact Details",
      },
    ],
    github: "[ADD GITHUB PROJECT LINK]",
    liveDemo: "[ADD LIVE DEMO LINK]",
  },
  {
    slug: "mediexplain-ai",
    title: "MediExplain-AI",
    category: "AI / Full-Stack Web Application",
    filters: ["Full Stack", "AI", "Web"],
    date: "July 2026 – August 2026",
    description:
      "Architected an AI-powered medical report analysis platform that converts complex laboratory results into simple, educational explanations.",
    overview:
      "MediExplain-AI is an AI-powered web application that simplifies complex laboratory results into clear, educational explanations using Google Gemini multimodal AI with support for English and Hindi.",
    problem:
      "Medical laboratory reports are filled with technical jargon, abbreviations, and clinical numbers that cause confusion and anxiety for patients.",
    objective:
      "Create an AI-driven platform to parse medical report images and PDFs, extract lab values and reference ranges, and deliver structured bilingual educational explanations.",
    solution:
      "A React.js, TypeScript, and Vite frontend with Tailwind CSS, connected to a Node.js/Express.js backend utilizing Google Gemini multimodal API for analysis, with Firebase Authentication and Cloud Firestore for secure report history.",
    features: [
      "AI-powered medical report analysis using Google Gemini multimodal AI",
      "Laboratory result, test value, and reference range extraction",
      "Range status analysis (normal, low, high indicators)",
      "Detailed educational explanations for lab metrics",
      "Medical report image and PDF format support",
      "Bilingual analysis in English and Hindi",
      "Original medical test name, test value, and reference range preservation",
      "Secure user authentication using Firebase Authentication",
      "Persistent report history using Cloud Firestore",
      "Saved report review and deletion options",
      "File validation and upload handling with Multer",
      "Structured AI responses, error handling, and abnormal-test nutrition guidance",
    ],
    technologies: [
      "React.js",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "Google Gemini API",
      "Firebase",
      "Firestore",
      "Multer",
    ],
    architecture: [
      "React.js + TypeScript + Vite frontend with Tailwind CSS for clean clinical presentation",
      "Multer file processing pipeline handling image and PDF document uploads",
      "Node.js/Express.js backend invoking Google Gemini multimodal API with structured schemas",
      "Firebase Authentication managing secure patient access",
      "Cloud Firestore persisting user report history and test summaries",
    ],
    contribution: [
      "Architected an AI-powered medical report analysis platform converting complex laboratory results into simple, educational explanations",
      "Leveraged Google Gemini multimodal AI to extract test values, reference ranges, range status, and detailed explanations from images and PDFs",
      "Enabled bilingual analysis in English and Hindi while preserving original medical test names, values, and reference ranges",
      "Implemented secure user authentication and persistent report history using Firebase Authentication and Firestore",
      "Streamlined report processing through Node.js/Express with file validation, Multer, structured AI responses, and nutrition guidance",
    ],
    challenges: [
      "Accurately preserving exact medical test names and reference ranges from diverse lab layouts",
      "Engineering robust Gemini prompts to deliver consistent structured JSON output",
      "Maintaining strict educational disclaimers while keeping explanations helpful and clear",
    ],
    learning: [
      "Multimodal AI integration with Google Gemini for document parsing and bilingual extraction",
      "Secure state and report persistence with Firebase Authentication and Cloud Firestore",
      "Handling multipart document processing in Node.js and Express",
    ],
    outcome:
      "A complete AI-driven healthcare educational application that translates intricate lab reports into understandable bilingual summaries while preserving exact diagnostic figures and secure patient history.",
    futureImprovements: [
      "Exportable summary PDF reports for doctor consultations",
      "Historical trend charts tracking lab biomarkers over time",
      "Audio narration of test explanations in regional languages",
    ],
    image: "/images/mediexplain/mediexplain-cover.png",
    gallery: [
      {
        src: "/images/mediexplain/mediexplain-cover.png",
        label: "MediExplain-AI — Medical Report Upload & AI Terminology Demystification Portal",
      },
      {
        src: "/images/mediexplain/mediexplain-report-data.png",
        label:
          "MediExplain-AI — Extracted Report Data Table with Test Values, Reference Ranges & Range Status",
      },
      {
        src: "/images/mediexplain/mediexplain-test-explanations.png",
        label: "MediExplain-AI — Educational Explanations for Measured Laboratory Biomarkers",
      },
      {
        src: "/images/mediexplain/mediexplain-nutrition-guidance.png",
        label: "MediExplain-AI — Abnormal Biomarker Dietary Guidance & Relevant Food Factors",
      },
      {
        src: "/images/mediexplain/mediexplain-saved-reports.png",
        label:
          "MediExplain-AI — My Saved Reports Dashboard with Firestore History & Report Management",
      },
      {
        src: "/images/mediexplain/mediexplain-hindi-mode.png",
        label: "MediExplain-AI — Full Bilingual Support in Hindi (हिंदी अनुवाद व सरल लैब व्याख्या)",
      },
      {
        src: "/images/mediexplain/mediexplain-home-samples.png",
        label: "MediExplain-AI — Quick Test Interactive Realistic Sample Reports",
      },
      {
        src: "/images/mediexplain/mediexplain-auth-modal.png",
        label: "MediExplain-AI — Secure Email/Password Authentication & Verification Modal",
      },
      {
        src: "/images/mediexplain/mediexplain-google-auth.png",
        label: "MediExplain-AI — Google OAuth Single Sign-On Account Selection",
      },
    ],
    github: "[ADD GITHUB PROJECT LINK]",
    liveDemo: "[ADD LIVE DEMO LINK]",
  },
];

export const projectFilters = ["All", "Full Stack", "Web", "IoT", "AI"];

export const journey = [
  {
    year: "2024",
    text: "Built strong foundations in programming and computer science principles.",
  },
  {
    year: "2025",
    text: "Completed UI/UX Design & Figma training and designed the Students of Madhya Pradesh Instagram identity.",
  },
  {
    year: "2025",
    text: "Developed IoT Based Fake Signature Detector hardware prototype with ESP32.",
  },
  {
    year: "2026",
    text: "Participated in Cod-A-FestX 3.0 National Hackathon and engineered AidSphere disaster platform.",
  },
  {
    year: "2026",
    text: "Built Shahwal Room Rent Complex and architected MediExplain-AI medical analysis application.",
  },
];

export const training = {
  title: "UI/UX Design & Figma Training",
  organization: "Summer Vacation, After 1st Year",
  duration: "Summer Vacation, After 1st Year",
  role: "UI/UX Design Learner",
  points: [
    "Learned UI/UX design principles for websites and applications using Figma",
    "Designed 5+ website and application interfaces, focusing on layout, navigation, visual hierarchy, and user experience",
    "Created wireframes and interactive prototypes to demonstrate user flows and application navigation",
    "Applied typography, spacing, components, and user-centered design principles across multiple design projects",
    "Developed hands-on experience in UI design, UX principles, wireframing, prototyping, and Figma",
  ],
  summary:
    "Learned UI/UX design principles and designed 5+ website and application interfaces focusing on layout, navigation, visual hierarchy, wireframing, and interactive prototyping in Figma.",
  tools: ["Figma", "Wireframing", "Prototyping", "UI/UX Design"],
  image: "/images/designs/figma-profile-uiux.png",
  certificate: "[TRAINING CERTIFICATE IMAGE]",
};

export const designProject = {
  title: "Students of Madhya Pradesh — Instagram Logo",
  date: "November 2025",
  role: "Logo & Visual Designer",
  context: "1st-Semester Portfolio Project",
  points: [
    "Designed a logo for the Students of Madhya Pradesh Instagram account using Figma",
    "Applied basic visual design principles including typography, shapes, layout, and visual composition",
    "Created a recognizable social-media identity",
    "Created and documented the final logo as part of a 1st-semester portfolio project",
  ],
  summary:
    "Designed a recognizable social-media identity logo for the Students of Madhya Pradesh Instagram account using Figma, applying typography, shapes, layout, and visual composition.",
  tools: ["Figma", "Logo Design", "Typography", "Visual Composition"],
  image: "/images/designs/students-mp-logo.png",
};

export type Certificate = {
  name: string;
  platform: string;
  date: string;
  image?: string;
};

export const certificates: Certificate[] = [
  {
    name: "Python Coder",
    platform: "Kaggle",
    date: "November 2025",
    image: resolveAssetUrl(pythonCoderCert.url),
  },
  {
    name: "Introduction to Cyber Security",
    platform: "Infosys Springboard",
    date: "March 2026",
    image: "/images/certificates/cert-cybersecurity.jpg",
  },
  {
    name: "Computer Programming-150 Hour Course",
    platform: "NeoColab",
    date: "May 2026",
    image: "/images/certificates/cert-computer-programming.jpg",
  },
  {
    name: "Introduction to Cloud Computing",
    platform: "Infosys Springboard",
    date: "March 2026",
    image: "/images/certificates/cert-cloud-computing.jpg",
  },
  {
    name: "HTML & CSS",
    platform: "thingQbator",
    date: "May 2025",
    image: "/images/certificates/cert-html-css.jpg",
  },
];

export const achievements = [
  {
    title: "Cod-A-FestX 3.0 — National Hackathon",
    text: "Participated in Cod-A-FestX 3.0 National Hackathon at Lovely Professional University in February 2026.",
    image: resolveAssetUrl(codAFestCert.url),
  },
  {
    title: "45+ Programming Problems Solved",
    text: "Solved 45+ programming problems on online coding platforms during regular practice and learning.",
  },
  {
    title: "LeetCode 25 Days Badge",
    text: "Achieved the LeetCode 25 Days Badge by maintaining consistent daily problem solving over time.",
  },
  {
    title: "Top 20 among 50+ Teams",
    text: "Ranked Top 20 among 50+ teams in a college hackathon with an innovative web solution prototype.",
    image: "/images/hackathons/hackathon-coding.jpg",
  },
];

export const education = [
  {
    institution: "Lovely Professional University",
    location: "Phagwara, Punjab",
    degree: "Bachelor of Technology — Computer Science and Engineering",
    score: "CGPA: 6.4",
    period: "August 2026 – Present",
    current: true,
  },
  {
    institution: "Govt. Excellence Hr. Sec. School",
    location: "Singrauli, Madhya Pradesh",
    degree: "Higher Secondary Education",
    score: "81%",
    period: "May 2023 – March 2024",
    current: false,
  },
  {
    institution: "Sarswati Shishu Mandir / Hr. Sec. School",
    location: "Singrauli, Madhya Pradesh",
    degree: "Secondary Education",
    score: "90.2%",
    period: "June 2021 – March 2022",
    current: false,
  },
];

export type GalleryItem = {
  label: string;
  src?: string;
  tall?: boolean;
};

export const galleryItems: GalleryItem[] = [
  {
    src: "/images/shivam-profile.jpg",
    label: "Shivam Kumar Shah — Developer & Computer Science Student",
    tall: true,
  },
  {
    src: resolveAssetUrl(iotForgedResult.url),
    label: "IoT ESP32 Hardware — Forged Signature Alert with Red LED, Buzzer & LCD Output",
    tall: false,
  },
  {
    src: resolveAssetUrl(iotGuiVerifying.url),
    label: "IoT Signature Verification System — Real-Time Verification GUI (Dark Theme)",
    tall: false,
  },
  {
    src: "/images/aidsphere/aidsphere-hero.png",
    label: "AidSphere — Global Disaster Response Network Dashboard",
    tall: false,
  },
  {
    src: resolveAssetUrl(iotGenuineResult.url),
    label: "IoT ESP32 Hardware — Genuine Signature Verification with Green LED & LCD Output",
    tall: true,
  },
  {
    src: resolveAssetUrl(iotGuiTrained.url),
    label: "IoT Signature System — One-Class SVM ML Model Trained & Stored as model_User01.pkl",
    tall: false,
  },
  {
    src: "/images/aidsphere/aidsphere-sos-protocol.png",
    label: "AidSphere — Critical Response Protocol & Real-Time Emergency Initiation",
    tall: true,
  },
  {
    src: "/images/mediexplain/mediexplain-cover.png",
    label: "MediExplain-AI — Medical Report Analysis & Terminology Demystification",
    tall: false,
  },
  {
    src: "/images/mediexplain/mediexplain-report-data.png",
    label: "MediExplain-AI — Extracted Clinical Biomarker Data Table",
    tall: false,
  },
  {
    src: "/images/mediexplain/mediexplain-nutrition-guidance.png",
    label: "MediExplain-AI — Biomarker Nutrition & Lifestyle Guidance",
    tall: true,
  },
  {
    src: "/images/mediexplain/mediexplain-hindi-mode.png",
    label: "MediExplain-AI — Bilingual Hindi Diagnostic Analysis",
    tall: false,
  },
  {
    src: "/images/mediexplain/mediexplain-saved-reports.png",
    label: "MediExplain-AI — My Saved Reports Firestore History Dashboard",
    tall: false,
  },
  {
    src: "/images/shahwal/shahwal-cover.png",
    label: "Shahwal Room Rent Complex — Responsive Property Rental Website",
    tall: true,
  },
  {
    src: "/images/shahwal/shahwal-about-property.png",
    label: "Shahwal Room Rent Complex — Property Interior & Detailed Room Info",
    tall: false,
  },
  {
    src: "/images/shahwal/shahwal-amenities.png",
    label: "Shahwal Room Rent Complex — Practical Facilities & Daily Living Amenities",
    tall: false,
  },
  {
    src: "/images/shahwal/shahwal-location-map.png",
    label: "Shahwal Room Rent Complex — Google Maps Location Integration",
    tall: false,
  },
  {
    src: "/images/shahwal/shahwal-why-choose-us.png",
    label: "Shahwal Room Rent Complex — Why Choose Us Feature Grid",
    tall: true,
  },
  {
    src: "/images/aidsphere/aidsphere-role-select.png",
    label: "AidSphere — Multi-Role Operational Identity Portal",
    tall: false,
  },
  {
    src: resolveAssetUrl(iotGuiEnrollWebcam.url),
    label: "IoT Signature System — Camera Window for Signature Sample Capture",
    tall: false,
  },
  {
    src: resolveAssetUrl(iotGuiEnrolling.url),
    label: "IoT Signature System — Capturing Genuine Signature Training Dataset",
    tall: false,
  },
  {
    src: "/images/designs/students-mp-logo.png",
    label: "Students of Madhya Pradesh — Instagram Identity Logo (Figma)",
    tall: false,
  },
  {
    src: "/images/certificates/cert-cloud-computing.jpg",
    label: "Infosys Springboard — Introduction to Cloud Computing Certificate",
    tall: false,
  },
  {
    src: "/images/certificates/cert-cybersecurity.jpg",
    label: "Infosys Springboard — Introduction to Cyber Security Certificate",
    tall: false,
  },
  {
    src: "/images/certificates/cert-computer-programming.jpg",
    label: "NeoColab Computer Programming — 150 Hours Certificate",
    tall: false,
  },
  {
    src: "/images/certificates/cert-html-css.jpg",
    label: "thingQbator (Cisco & Nasscom) — HTML & CSS Certificate of Excellence",
    tall: false,
  },
  {
    src: "/images/designs/figma-profile-uiux.png",
    label: "Figma Community Profile & 5+ UI/UX Interfaces Designed (@shivam_shahwall)",
    tall: false,
  },
  {
    src: "/images/hackathons/hackathon-coding.jpg",
    label: "National Hackathon — Active Prototyping & Development",
    tall: true,
  },
  {
    src: "/images/hackathons/hackathon-presentation.png",
    label: "National Hackathon — Presentation at ASTITWA / 109th Indian Science Congress",
    tall: false,
  },
];
