export interface ServiceItem {
  id: string;
  title: string;
  shortTitle: string;
  tagline: string;
  description: string;
  highlights: string[];
  image?: string;
  imageAlt?: string;
  iconName:
    | "Laptop"
    | "Monitor"
    | "Cpu"
    | "Wrench"
    | "Package";
}

export interface StrengthItem {
  id: string;
  title: string;
  description: string;
  iconName:
    | "ShieldCheck"
    | "Microscope"
    | "Award"
    | "ClipboardCheck"
    | "Car";
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface CustomerReview {
  id: string;
  name: string;
  quote: string;
  highlight: string;
}

export const BUSINESS_CONFIG = {
  name: "Apurva Computers & Laptops",
  shortName: "ACL",
  fullBrandName: "Apurva Computers & Laptops (ACL)",
  tagline: "Expert Laptop & Computer Repair Services in Katraj, Pune",
  phoneDisplay: "+91 9822921164",
  phoneHref: "tel:+919822921164",
  whatsappNumber: "919822921164",
  whatsappPrefillMessage:
    "Hello ACL, I need assistance with my laptop/computer repair.",
  get whatsappHref() {
    return `https://wa.me/${this.whatsappNumber}?text=${encodeURIComponent(
      this.whatsappPrefillMessage
    )}`;
  },
  address: {
    shop: "Shop No. 10, Tathe Complex",
    landmark: "Near Rajmata Bhuyari Marg",
    locality: "Dattanagar, Katraj",
    city: "Pune",
    state: "Maharashtra",
    postalCode: "411046",
    country: "India",
    formattedLines: [
      "Shop No. 10, Tathe Complex,",
      "Near Rajmata Bhuyari Marg,",
      "Dattanagar, Katraj,",
      "Pune – 411046, Maharashtra, India.",
    ],
    singleLine:
      "Shop No. 10, Tathe Complex, Near Rajmata Bhuyari Marg, Dattanagar, Katraj, Pune, Maharashtra – 411046, India.",
  },
  googleMapsUrl: "https://share.google/RwB4sy0ZrCDsC1EhT",
  parkingInfo: "Four-Wheeler and Two-Wheeler Parking Available",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://apurvacomputers.in",
  seoKeywords: [
    "Laptop Repair in Katraj Pune",
    "Laptop Repairing Shop in Katraj",
    "Computer Repair Services in Pune",
    "Desktop Repair in Katraj",
    "Laptop Chip Level Repair in Pune",
    "Laptop Motherboard Repair in Pune",
    "Laptop Accessories in Katraj",
    "Computer Repair Shop Near Dattanagar",
  ],
} as const;

export const SERVICES: ServiceItem[] = [
  {
    id: "laptop-repairing",
    title: "Laptop Repairing",
    shortTitle: "Laptop Repair",
    tagline: "Hardware & Software Troubleshooting",
    description:
      "Comprehensive hardware and software troubleshooting alongside reliable laptop performance and repair support for everyday and work machines.",
    highlights: [
      "Hardware and software troubleshooting",
      "Laptop performance and repair support",
    ],
    image: "/images/hero-workbench.jpg",
    imageAlt:
      "Laptop positioned on an anti-static repair mat with precision tools at Apurva Computers & Laptops in Katraj, Pune",
    iconName: "Laptop",
  },
  {
    id: "desktop-all-in-one-repairing",
    title: "Desktop & All-in-One PC Repairing",
    shortTitle: "Desktop & All-in-One",
    tagline: "System Diagnostics & Repair",
    description:
      "Dedicated desktop computer troubleshooting and All-in-One PC repair services tailored for home, study, and office workstations.",
    highlights: [
      "Desktop computer troubleshooting",
      "All-in-One PC repair services",
    ],
    image: "/images/desktop-and-accessories.jpg",
    imageAlt:
      "Desktop tower and laptop hardware on a service studio bench at ACL Pune",
    iconName: "Monitor",
  },
  {
    id: "chip-level-ic-solutions",
    title: "Chip-Level / IC-Level Solutions",
    shortTitle: "Chip-Level / IC-Level",
    tagline: "Motherboard & Component Diagnostics",
    description:
      "Advanced motherboard diagnostics and component-level repair solutions performed in our well-equipped electronics laboratory.",
    highlights: [
      "Advanced motherboard diagnostics",
      "Component-level repair solutions",
    ],
    image: "/images/chip-level-repair.jpg",
    imageAlt:
      "Macro view of laptop motherboard IC microchips and precision probe for chip-level repair",
    iconName: "Cpu",
  },
  {
    id: "laptop-body-fabrication",
    title: "Laptop Body Fabrication",
    shortTitle: "Body Fabrication",
    tagline: "Chassis & Structural Restoration",
    description:
      "Focused laptop body and structural repair solutions to restore chassis integrity, hinges, and physical enclosures cleanly.",
    highlights: [
      "Laptop body and structural repair",
      "Careful chassis alignment and support",
    ],
    iconName: "Wrench",
  },
  {
    id: "laptop-accessories",
    title: "All Laptop Accessories",
    shortTitle: "Laptop Accessories",
    tagline: "Essential Components & Peripherals",
    description:
      "Essential laptop accessories and related computer products available directly at our Katraj service centre.",
    highlights: [
      "Laptop accessories and related products",
      "Guidance on compatible essentials",
    ],
    iconName: "Package",
  },
];

export const STRENGTHS: StrengthItem[] = [
  {
    id: "quality-trusted",
    title: "Quality & Trusted Service",
    description:
      "Every device is handled with care, practical technical standards, and a commitment to dependable local service.",
    iconName: "ShieldCheck",
  },
  {
    id: "electronics-lab",
    title: "Well-Equipped Electronics Laboratory",
    description:
      "Dedicated diagnostic instruments and ESD-safe workbench tools for accurate hardware and motherboard evaluation.",
    iconName: "Microscope",
  },
  {
    id: "skilled-staff",
    title: "Skilled & Qualified Staff",
    description:
      "Experienced technicians trained to troubleshoot standard laptop faults as well as intricate IC-level issues.",
    iconName: "Award",
  },
  {
    id: "transparent-process",
    title: "Transparent Repairing Process",
    description:
      "Clear communication after diagnosis so you understand the issue and discuss the repair steps before proceeding.",
    iconName: "ClipboardCheck",
  },
  {
    id: "parking-available",
    title: "Four-Wheeler & Two-Wheeler Parking",
    description:
      "Convenient parking space available for both cars and two-wheelers when dropping off or collecting your device.",
    iconName: "Car",
  },
];

export const REPAIR_PROCESS: ProcessStep[] = [
  {
    step: "01",
    title: "Book an Appointment",
    description:
      "Submit your repair request online with your device details and preferred date.",
  },
  {
    step: "02",
    title: "Visit Our Service Centre",
    description:
      "Bring your laptop or computer to ACL at Tathe Complex, Dattanagar, Katraj.",
  },
  {
    step: "03",
    title: "Diagnosis & Discussion",
    description:
      "Our team evaluates the hardware or software issue and discusses the repair with you.",
  },
  {
    step: "04",
    title: "Repair & Delivery",
    description:
      "We proceed with the agreed repair work and notify you when your device is ready to collect.",
  },
];

export const DEVICE_TYPES = [
  "Laptop",
  "Desktop",
  "All-in-One PC",
  "Other",
] as const;

export const PREFERRED_TIME_SLOTS = [
  "Morning (10:00 AM – 1:00 PM)",
  "Afternoon (1:00 PM – 4:00 PM)",
  "Evening (4:00 PM – 7:30 PM)",
] as const;

export const FAQS: FaqItem[] = [
  {
    question: "What services does ACL provide?",
    answer:
      "Apurva Computers & Laptops (ACL) provides Laptop Repairing, Desktop & All-in-One PC Repairing, Chip-Level / IC-Level Solutions, Laptop Body Fabrication, and All Laptop Accessories.",
  },
  {
    question: "Do you repair desktops and all-in-one PCs?",
    answer:
      "Yes. Alongside laptop repairs, we provide dedicated desktop computer troubleshooting and All-in-One PC repair services at our Katraj service centre.",
  },
  {
    question: "Do you provide chip-level repairs?",
    answer:
      "Yes. ACL operates a well-equipped electronics laboratory for advanced motherboard diagnostics and chip-level / IC-level component repair solutions.",
  },
  {
    question: "How can I book an appointment?",
    answer:
      "You can submit an appointment request directly through the booking form on this website or call us at +91 9822921164. After you submit your request, our team will contact you to confirm the appointment.",
  },
  {
    question: "Where is Apurva Computers located?",
    answer:
      "We are located at Shop No. 10, Tathe Complex, Near Rajmata Bhuyari Marg, Dattanagar, Katraj, Pune, Maharashtra – 411046, India. Four-wheeler and two-wheeler parking is available.",
  },
  {
    question: "How can I contact ACL?",
    answer:
      "You can call us directly at +91 9822921164, message us via WhatsApp using the button on this page, or submit a repair appointment request online.",
  },
];

export const CUSTOMER_REVIEWS: CustomerReview[] = [
  {
    id: "review-rajeev-sharma",
    name: "Rajeev Sharma",
    highlight: "Review Summary",
    quote:
      "The original review text was incomplete and is not available to quote fully.",
  },
  {
    id: "review-swapneel-more",
    name: "Swapneel More",
    highlight: "Motherboard Power IC Repair",
    quote:
      "I had a great experience with this laptop repair service. The issue with the power IC on my laptop’s motherboard was diagnosed and fixed very quickly. The technician clearly knows their work and handled the repair efficiently.",
  },
  {
    id: "review-parth-bhosale",
    name: "Parth Bhosale",
    highlight: "Chip-Level Motherboard Repair",
    quote:
      "I visited in for problems with my Acer Predator Helios 300. Basically laptop was dead due to short-circuit of a chip on the motherboard. The technician handled this situation professionally and assisted with timely updates.",
  },
  {
    id: "review-sunil-kolape",
    name: "Sunil Kolape",
    highlight: "RAM Upgrade & Repair",
    quote:
      "They are technical experts, best service at reasonable rate. I did upgrade the RAM of my laptop here along with some other issues got fixed here with trust.",
  },
  {
    id: "review-omkar-sankpal",
    name: "Omkar Sankpal",
    highlight: "Display Panel & Hinge Repair",
    quote:
      "GREAT WORK!! I had an issue with my HP Omen its display panel came out as one of the hinges had malfunctioned.",
  },
  {
    id: "review-sarthak-rohokale",
    name: "Sarthak Rohokale",
    highlight: "Transparent Pricing & Staff",
    quote:
      "I had a very good experience at Apurva Computer and Laptop. The staff is polite and knowledgeable. They explained the problem clearly and fixed my laptop quickly. The charges were reasonable and transparent.",
  },
  {
    id: "review-dnyaneshwar-gaikwad",
    name: "Dnyaneshwar Gaikwad",
    highlight: "Genuine Parts & Service",
    quote: "Best Service. Genuine parts. Polite and friendly staff.",
  },
  {
    id: "review-spandan-marathe",
    name: "Spandan Marathe",
    highlight: "Laptop Display Replacement",
    quote:
      "Had my laptop's display shattered and needed it to be repaired urgently. They did an amazing job and gave me the best price.",
  },
  {
    id: "review-somshekhar-naikwade",
    name: "Somshekhar Naikwade (Shinde)",
    highlight: "Electronics Expertise",
    quote:
      "I received exceptional service at this laptop repair center. The technician demonstrated profound electronic knowledge, quickly understood the issue, and resolved it with great proficiency.",
  },
  {
    id: "review-mahesh-suryawanshi",
    name: "Mahesh Suryawanshi",
    highlight: "Honest Diagnostics",
    quote:
      "Apurva Computer & Laptop Repair is the best and most honest computer repair shop I've ever encountered! They quickly checked my CPU, identified a minor fault, and genuinely fixed it without unnecessary charges.",
  },
  {
    id: "review-sonam-singh",
    name: "Sonam Singh",
    highlight: "Transparent Charges",
    quote:
      "They are very polite and very very good at work. Their best part is is that they will not charge extra money. Very reasonable work and transparency is there. They help me a lot with my laptop issues.",
  },
  {
    id: "review-rajesh-kadam",
    name: "Rajesh Kadam",
    highlight: "No Hidden Charges",
    quote:
      "Satisfactory service / on time delivery / no hidden or extra charges. Must recommend place for LAPTO REPAIRING. Staff was kind.",
  },
  {
    id: "review-sachin-rangate",
    name: "Sachin Rangate",
    highlight: "Thorough Inspection",
    quote:
      "Approached the shop after reading good reviews. My Lenovo laptop screen was not responding well. He checked it initially and requested to keep the laptop at the workshop as he had to open the same and confirm the problem and then call back.",
  },
  {
    id: "review-aryan-kadam",
    name: "Aryan Kadam",
    highlight: "Laptop Servicing",
    quote:
      "I recently had my laptop serviced at this shop, and I must say it was a very positive experience. The improvements made during the service left my laptop in a significantly better condition.",
  },
  {
    id: "review-aditya-rana",
    name: "Aditya Rana",
    highlight: "Helpful Service",
    quote:
      "Went to Apurva Computers because it had good reviews mainly for services. Yes it is true. Service, politeness and helping out of box is true nature of Vijay. Reasonable price and helpful service.",
  },
  {
    id: "review-pankaj-jain",
    name: "Pankaj Jain",
    highlight: "Knowledgeable Staff",
    quote:
      "Best service at reasonable rates. Staff is very polite and having good knowledge.",
  },
  {
    id: "review-gajanan-kulkarni",
    name: "Gajanan Kulkarni",
    highlight: "Up-to-Date Knowledge",
    quote:
      "Recently I had opportunity to visit shop. At Apurva Computers everyone's behavior seemed courteous. Their knowledge about laptops is up to date and they provide accurate and fast service.",
  },
  {
    id: "review-rohit-dharnaik",
    name: "Rohit Dharnaik",
    highlight: "Trusted Computer Needs",
    quote:
      "Apurva Computers provided me with an exceptional service! Their service was truly top-notch, and I couldn't be happier with my purchase. Highly recommend this place for all your computer needs.",
  },
];
