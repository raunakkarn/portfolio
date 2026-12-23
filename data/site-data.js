/**
 * ============================================================================
 *  RAUNAK KARN — WEBSITE DATA (EDIT EVERYTHING IN THIS ONE FILE)
 * ============================================================================
 *  Every page reads its text, images, projects, and links from this file.
 *  Edit the text inside quotes, save, and refresh your browser.
 *
 *  - Replace placeholder photos by putting your images in `assets/images/`
 *    and updating the paths below.
 *  - Add a new project by copying one block in `projects: [...]` and giving
 *    it a unique `id`. It will automatically appear on the Projects page and
 *    become clickable (`project.html?id=your-project-id`).
 */

window.SITE_DATA = {
  // --------------------------------------------------------------------------
  // 1. PROFILE & SITE BRANDING
  // --------------------------------------------------------------------------
  profile: {
    siteTitle: "Raunak Karn",     // Shown in the top-left script logo
    name: "Raunak Karn",          // Main heading on About Me & Home
    role: "Engineer & Maker",      // Short subtitle directly under your name
    avatar: "assets/images/profile-placeholder.svg",
    avatarAlt: "Raunak Karn photo",
    avatarCaption: ""              // Optional short caption under photo (leave "" to hide)
  },

  // --------------------------------------------------------------------------
  // 2. HEADER SOCIAL ICONS (top right corner)
  //    Supported icon keys: "youtube", "instagram", "twitter", "linkedin", "github"
  // --------------------------------------------------------------------------
  headerSocials: [
    { icon: "youtube", label: "YouTube", url: "https://youtube.com/" },
    { icon: "instagram", label: "Instagram", url: "https://instagram.com/" },
    { icon: "twitter", label: "Twitter / X", url: "https://x.com/" },
    { icon: "linkedin", label: "LinkedIn", url: "https://linkedin.com/" }
  ],

  // --------------------------------------------------------------------------
  // 3. HOME PAGE
  // --------------------------------------------------------------------------
  home: {
    dividerTitle: "Home",
    introParagraphs: [
      "Welcome to my website! I'm Raunak Karn, and I use this site to share the projects I build, experiments I run, and notes from the things I learn along the way.",
      "Take a look at the Projects page to see clickable write-ups with photos, specs, and parts lists, or read more about me on the About Me page."
    ]
  },

  // --------------------------------------------------------------------------
  // 4. ABOUT ME PAGE (matches styropyro.com/about-me/ layout)
  // --------------------------------------------------------------------------
  about: {
    dividerTitle: "About Me",
    // First row: text on the left, rectangular photo on the right
    bioParagraphs: [
      "Hey there! My name is Raunak Karn. Replace this paragraph in data/site-data.js with a short, honest introduction about yourself—what you enjoy building, creating, or studying.",
      "Whether it's tinkering with electronics, building robots, writing code, or figuring out how something works by taking it apart, I prefer hands-on projects over reading about them in theory.",
      "Feel free to browse the Projects section for detailed build write-ups, or reach out through the Contact Me page."
    ],
    // Second row: circular photo on the left, heading + paragraphs on the right
    background: {
      image: "assets/images/background-placeholder.svg",
      imageAlt: "Background image",
      heading: "My Background",
      paragraphs: [
        "One of the things people often ask is where I learned the skills behind my projects. Edit this section in data/site-data.js to share your education, self-taught journey, workshops, or early inspiration.",
        "You can mention your degree, clubs or organizations you've been part of, competitions, or favorite experiments you've worked on."
      ]
    },
    // Optional timeline below (leave empty [] to hide)
    timelineHeading: "Experience & Milestones",
    timeline: [
      {
        period: "2025 — Present",
        title: "Current Role or Studies",
        org: "Organization / University",
        description: "Replace with what you are currently working on or studying."
      },
      {
        period: "2023 — 2025",
        title: "Previous Role or Project Team",
        org: "Club / Company / Community",
        description: "Add a short summary of a role, workshop, or leadership experience."
      }
    ]
  },

  // --------------------------------------------------------------------------
  // 5. PROJECTS (Every item is clickable -> opens project.html?id=<id>)
  // --------------------------------------------------------------------------
  projects: [
    {
      id: "project-one",
      title: "High-Voltage Driver Build",
      year: "2026",
      status: "Sample",
      thumbnail: "assets/images/project-hv.svg",
      summary:
        "Sample high-voltage or coil write-up. Click to see the full project page with specs, parts list, notes, and gallery.",
      safetyNote:
        "Include safety notes here for any high-voltage, laser, or mains-powered project (isolation, discharge procedures, eye protection).",
      overview: [
        "Replace this sample text in data/site-data.js with your own story about what the project is, why you built it, and how it performed.",
        "Every project you add to data/site-data.js automatically gets its own clickable page like this one."
      ],
      buildHighlights: [
        "Driver electronics separated from the output stage for easier testing.",
        "Fusing and current limiting added before full-power tests.",
        "Documented test procedure and thermal checks."
      ],
      partsList: [
        "Controller board / driver IC",
        "Switching transistors + heatsink",
        "Enclosure and safety interlock switch"
      ],
      specs: [
        { label: "Status", value: "Sample" },
        { label: "Year", value: "2026" },
        { label: "Power Input", value: "Edit rating" }
      ],
      gallery: [
        { src: "assets/images/project-hv.svg", caption: "Main build photo placeholder" },
        { src: "assets/images/project-electronics.svg", caption: "Bench test photo placeholder" }
      ],
      links: [
        { label: "Project Code / Files", url: "https://github.com/" },
        { label: "Watch Video", url: "https://youtube.com/" }
      ]
    },
    {
      id: "project-two",
      title: "Autonomous Rover",
      year: "2025",
      status: "Sample",
      thumbnail: "assets/images/project-robotics.svg",
      summary:
        "Sample robotics project with chassis, motor control, and sensor notes. Replace with your own build details.",
      safetyNote:
        "Document battery handling, fusing, and emergency-stop switches for mobile robot builds.",
      overview: [
        "Describe your mechanical design, sensors, electronics, and code here.",
        "Sharing what broke during testing and how you fixed it makes project write-ups much more interesting to read."
      ],
      buildHighlights: [
        "Modular frame allowing quick battery and board swaps.",
        "Separate power rails for motors and logic.",
        "Basic telemetry logging for tuning."
      ],
      partsList: [
        "Gearmotors with encoders",
        "Motor driver module",
        "Microcontroller or single-board computer",
        "Distance / IMU sensors"
      ],
      specs: [
        { label: "Status", value: "Sample" },
        { label: "Year", value: "2025" },
        { label: "Language", value: "C++ / Python" }
      ],
      gallery: [
        { src: "assets/images/project-robotics.svg", caption: "Rover photo placeholder" }
      ],
      links: [
        { label: "GitHub Repository", url: "https://github.com/" }
      ]
    },
    {
      id: "project-three",
      title: "Adjustable Bench Power Supply",
      year: "2025",
      status: "Sample",
      thumbnail: "assets/images/project-electronics.svg",
      summary:
        "Sample electronics bench tool write-up with front panel layout, regulation specs, and photos.",
      safetyNote:
        "For mains-powered enclosures, verify proper grounding, fuse ratings, and clearance spacing.",
      overview: [
        "Use this entry for a power supply, custom PCB, amplifier, or test-bench tool.",
        "Update the specs table and parts list in data/site-data.js with your real measurements."
      ],
      buildHighlights: [
        "Constant-voltage and constant-current limiting.",
        "Clear voltage and current readout display.",
        "Recessed banana binding posts on the front panel."
      ],
      partsList: [
        "Input power supply module",
        "Buck / linear regulation stage",
        "Display module & rotary encoders",
        "Enclosure & hardware"
      ],
      specs: [
        { label: "Status", value: "Sample" },
        { label: "Year", value: "2025" },
        { label: "Output", value: "Edit range" }
      ],
      gallery: [
        { src: "assets/images/project-electronics.svg", caption: "Front panel photo placeholder" }
      ],
      links: [
        { label: "Schematics / BOM", url: "https://github.com/" }
      ]
    },
    {
      id: "project-four",
      title: "Telemetry & Data Logger",
      year: "2024",
      status: "Sample",
      thumbnail: "assets/images/project-embedded.svg",
      summary:
        "Sample embedded systems and sensor logger build. Edit this entry with your own firmware and hardware.",
      safetyNote: "",
      overview: [
        "Add details about the microcontroller, sensors, radio link, and data analysis used on this build."
      ],
      buildHighlights: [
        "Low-power sleep mode for battery operation.",
        "Onboard flash backup logging.",
        "CSV export for plotting."
      ],
      partsList: [
        "32-bit microcontroller",
        "Pressure / IMU / temperature sensors",
        "SD or flash memory chip",
        "Radio module"
      ],
      specs: [
        { label: "Status", value: "Sample" },
        { label: "Year", value: "2024" },
        { label: "Interface", value: "USB / UART" }
      ],
      gallery: [
        { src: "assets/images/project-embedded.svg", caption: "Board photo placeholder" }
      ],
      links: [
        { label: "Firmware Repo", url: "https://github.com/" }
      ]
    }
  ],

  // --------------------------------------------------------------------------
  // 6. CONTACT ME PAGE
  // --------------------------------------------------------------------------
  contact: {
    intro:
      "Have a question about a project or want to get in touch? Update your real email, links, and optional mailing address in data/site-data.js.",
    email: "hello@example.com",
    emailNote: "For inquiries, collaborations, and general messages. Replace with your real email address.",
    communityTitle: "Projects & Collaborations",
    communityText:
      "Want to see what I've been building? Browse the Projects page, or replace this text with a link to your Discord or community forum.",
    communityLinkLabel: "View Projects",
    communityLinkUrl: "projects.html",
    // Set mailingAddress to "" to hide this block
    mailingAddressTitle: "Mailing Address",
    mailingAddress: "Raunak Karn\nPO Box or Street Address\nCity, Postal Code\nCountry",
    socials: [
      { name: "YouTube", handle: "@your-channel", url: "https://youtube.com/" },
      { name: "Instagram", handle: "@your-handle", url: "https://instagram.com/" },
      { name: "Twitter / X", handle: "@your-handle", url: "https://x.com/" },
      { name: "LinkedIn", handle: "in/your-profile", url: "https://linkedin.com/" },
      { name: "GitHub", handle: "@your-handle", url: "https://github.com/" }
    ]
  },

  // --------------------------------------------------------------------------
  // 7. FOOTER
  // --------------------------------------------------------------------------
  footer: {
    copyright: "© 2026 Raunak Karn"
  }
};
