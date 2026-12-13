export const featuredCategories = [
  {
    number: "01",
    category: "Milling",
    name: "Flour milling machines",
    description:
      "Reliable chakki and wheat-grinding machines for small businesses and busy mills.",
    image: "/images/Chakki-New-removebg-preview.png",
    imageAlt: "Green wheat grinder machine",
    href: "/flour-machines/",
    imageClass: "product-image--chakki",
  },
  {
    number: "02",
    category: "Oil extraction",
    name: "Oil processing machinery",
    description:
      "Purpose-built expellers designed to get more from mustard, sunflower and sesame seeds.",
    image: "/images/expeller-removebg-preview.png",
    imageAlt: "Green agricultural oil expeller",
    href: "/oil-expeller/",
    imageClass: "product-image--expeller",
  },
  {
    number: "03",
    category: "Animal nutrition",
    name: "Livestock feed pellet machines",
    description:
      "Turn everyday animal feed into convenient, consistent pellets for your operation.",
    image: "/images/Wanda-removebg-preview.png",
    imageAlt: "Livestock feed pellet machine",
    href: "/livestock-feed-pellet/",
    imageClass: "product-image--wanda",
  },
  {
    number: "04",
    category: "Grain cleaning",
    name: "Wheat graders",
    description:
      "Clean and separate wheat before milling for a better-quality finished flour.",
    image: "/images/channa-removebg-preview-removebg-preview.png",
    imageAlt: "Grain grader machine",
    href: "/wheat-grader/",
    imageClass: "product-image--grader",
  },
];

export const products = [
  {
    number: "01",
    category: "Oil extraction",
    name: "Oil Expeller",
    image: "/images/expeller-removebg-preview.png",
    imageAlt: "Green oil expeller for processing oil seeds",
    imageClass: "product-image--expeller",
    href: "/oil-expeller/",
    description:
      "A robust expeller designed to extract oil from seeds. Its chamber uses durable worms, and the machine body, bearings, gears and axle shaft are made from iron.",
    overview:
      "A worm-fitted chamber and iron construction are designed for regular oil seed processing, with a stated output of 80–100 kg per hour.",
    specifications: [
      { label: "Production capacity", value: "80–100 kg per hour" },
      { label: "Machine weight", value: "480 kg" },
      { label: "Finish", value: "Metallic green" },
    ],
    requirements: [
      { label: "Electrical connection", value: "Three phase" },
      { label: "Recommended motor", value: "15 HP; also works with 12 HP" },
    ],
    suitableFor: ["Mustard", "Sunflower", "Coconut", "Sesame"],
    youtubeVideoId: "qZGHfDGBSiI",
  },
  {
    number: "02",
    category: "Flour milling",
    name: "Wheat Grinder / Atta Chakki",
    image: "/images/Chakki-New-removebg-preview.png",
    imageAlt: "Wheat grinder atta chakki",
    imageClass: "product-image--chakki",
    href: "/wheat-grinder/",
    group: "flour",
    sizes: [
      { name: "50 number" },
      { name: "45/50", hasSpecifications: false },
      { name: "37/50", hasSpecifications: false },
      {
        name: "23/45",
        specifications: [
          { label: "Production capacity", value: "80–100 kg per hour (2 HP motor)" },
          { label: "Recommended motor", value: "2–3 HP" },
          { label: "Finish", value: "Green or silver; custom colours on request" },
          {
            label: "Performance",
            value: "Designed for smooth, low-vibration operation without overheating",
          },
        ],
        requirements: [],
      },
    ],
    description:
      "A standard-size wheat grinder used across Pakistan. Its updated blade design is efficient, productive and easy to replace.",
    overview:
      "The updated blade-based design replaces traditional grinding stones and allows worn blades to be changed when needed.",
    specifications: [
      { label: "Production capacity", value: "320–400 kg per hour (15 HP)" },
      { label: "Machine weight", value: "170 kg" },
      { label: "Operating speed", value: "4,200 RPM" },
      { label: "Finish", value: "Green or silver; custom colours on request" },
      {
        label: "Performance",
        value: "Designed for smooth, low-vibration operation without overheating",
      },
    ],
    requirements: [
      { label: "Electrical connection", value: "Three phase" },
      { label: "Recommended motor", value: "15 HP; also works with 10 HP" },
    ],
  },
  {
    number: "03",
    category: "Grain cleaning",
    name: "Wheat Grader (Chan'na)",
    image: "/images/channa-removebg-preview-removebg-preview.png",
    imageAlt: "Wheat grader for cleaning grain",
    imageClass: "product-image--grader",
    href: "/wheat-grader/",
    group: "flour",
    description:
      "Separates impurities and unwanted material from wheat before milling, helping prepare cleaner grain for flour production.",
    overview:
      "Cleaning and separating the wheat before it reaches the grinder helps remove unwanted material from the milling process.",
    specifications: [
      { label: "Production capacity", value: "480–500 kg per hour" },
      { label: "Motor requirement", value: "2–3 HP" },
      { label: "Operating speed", value: "900 RPM" },
      { label: "Finish", value: "Beige and silver" },
    ],
    requirements: [],
  },
  {
    number: "04",
    category: "Animal nutrition",
    name: "Livestock Feed Pellet (Wanda) Machine",
    image: "/images/Wanda-removebg-preview.png",
    imageAlt: "Livestock feed pellet machine",
    imageClass: "product-image--wanda",
    href: "/livestock-feed-pellet/",
    description:
      "Converts livestock feed (wanda) into pellet form. The pellets can be ground back into powder when needed.",
    overview:
      "The machine forms livestock feed into pellets, which can be ground back into powder when required.",
    specifications: [],
    requirements: [
      { label: "Electrical connection", value: "Three phase" },
      { label: "Recommended motor", value: "15 HP" },
    ],
    youtubeVideoId: "yeII1295TAM",
  },
];
