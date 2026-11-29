// Info copy is ported verbatim from design_handoff_portfolio_redesign/Info.dc.html.

export const siteUrl = "https://abrahamkyendwa.com";

export const links = {
  email: "abrahamkyendwa@gmail.com",
  linkedin: "https://linkedin.com/in/abrahamkyendwa",
  github: "https://github.com/Awdneyk",
  resume: "/resume.pdf",
} as const;

/** Set to an image in /public (e.g. "/images/abraham.jpg") to replace the placeholder. */
export const photo: { src: string; width: number; height: number } | null = {
  src: "/images/photoofme.jpg",
  width: 400,
  height: 400,
};

export const bio = [
  "I'm Abraham. I got into engineering the usual way — taking things apart and occasionally getting them back together. These days I study Electrical & Electronic Engineering at the University of Nairobi, and the habit hasn't changed much: I'm happiest somewhere between a schematic and a terminal, figuring out why the thing that should work doesn't.",
  "Most of my time outside class goes to University of Nairobi Motorsports, where I'm the Electrical Systems Lead for our Formula Student team. The rest is split between my own projects — apps, robots, whatever seems worth building — and staying sane: chess, the gym, and basketball, roughly in that order depending on the week.",
];

export const currently =
  "Currently: Final-year EEE student · Electrical Systems Lead @ University of Nairobi Motorsports — open to opportunities.";

export const skills = [
  { group: "Programming", items: "Python, C/C++, Rust, JavaScript, React" },
  { group: "Embedded Systems", items: "STM32 / ARM Cortex, Arduino, Raspberry Pi" },
  { group: "Circuit Design & Simulation", items: "KiCad, Proteus, MATLAB" },
  { group: "Mechanical CAD", items: "SolidWorks, Onshape" },
  { group: "Languages", items: "English (Native), Kiswahili (Native), Spanish (Elementary)" },
];

export const experience = [
  {
    role: "Electrical Systems Lead",
    org: "University of Nairobi Motorsports — Formula Student",
    period: "Sept 2025 – Present",
    note: "Lead a 9-person team designing and integrating the electrical subsystem of a Formula Student EV, including the Shutdown Circuit and BSPD. 7th place in Engineering Design at Formula Student UK 2026 as a first-time team.",
  },
  {
    role: "Electrical Engineering Attachee",
    org: "State Department for Energy — Ministry of Energy & Petroleum",
    period: "Jun 2026 – Aug 2026",
    note: "Supported engineers in the Directorate of Electrical Power Development with technical documentation and reporting, joined field visits to transmission and generation facilities, and sat in on discussions on green hydrogen and microgrids with multinational stakeholders.",
  },
  {
    role: "Operations Support (Part-time)",
    org: "Downtown Ecopark Hotel, Kitui",
    period: "Aug 2025 – Sept 2025",
    note: "Operational logistics, resource allocation, inventory and stock reconciliation.",
  },
  {
    role: "IT Support Assistant (Part-time)",
    org: "Kitui Ecopark, Kitui",
    period: "Aug 2024 – Sept 2024",
    note: "Hardware installation and maintenance; configured and maintain the POS systems used for daily sales.",
  },
  {
    role: "Work Experience Placement",
    org: "Next Technologies Limited, Nairobi",
    period: "Nov 2018",
    note: "Shadowed network engineers through setup, troubleshooting, and maintenance of enterprise networks.",
  },
];

export const education = [
  {
    school: "University of Nairobi",
    detail: "BSc Electrical & Electronic Engineering · Projected 2.1",
    period: "2021 – Present",
  },
  {
    school: "Light Academy",
    detail: "KCSE, Grade B+ · Basketball Captain 2018 – 2020",
    period: "2017 – 2020",
  },
];

export const memberships = [
  {
    name: "ESA",
    detail:
      "Student Member since 2025 · Den Head, Projects & Exhibitions (International Engineering Student Conference) · Den Member, Green Tech Conference",
  },
  { name: "IEEE", detail: "Circuits and Systems Society (CASS)" },
  { name: "IMechE", detail: "Student Member since 2025" },
  { name: "AMC 12", detail: "1st Place, National (Kenya), 2020" },
  { name: "Basketball", detail: "Selected, Kenya Top 50 Camp, 2019" },
];
