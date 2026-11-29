// Project copy is ported verbatim from design_handoff_portfolio_redesign/Project.dc.html.

export type Figure =
  | { kind: "image"; src: string; width: number; height: number; caption: string }
  | { kind: "placeholder"; label: string; caption: string };

export type Circuit = {
  name: string;
  link: string;
  desc: string;
  images: { src: string; width: number; height: number; caption: string }[];
};

export type Project = {
  slug: string;
  num: string;
  title: string;
  context: string;
  year: string;
  /** One-line outcome shown on the home work list. */
  outcome: string;
  role: string;
  timeline: string;
  tags: string[];
  repo: string;
  /** Leave empty to hide the Demo button. */
  demo: string;
  problem: string;
  built: string;
  figures: Figure[];
  circuits?: Circuit[];
  results?: string;
  /** Show "View the code on GitHub ↗" under the results. */
  resultsCodeLink?: boolean;
  differently?: string;
};

export const projects: Project[] = [
  {
    slug: "keti",
    num: "01",
    title: "Keti — Seat Mapping App",
    context: "Full-stack app",
    year: "2025",
    outcome: "Real-time seat mapping and ticketing with live availability.",
    role: "Full-stack Developer",
    timeline: "Jan 2025 – Jun 2026",
    tags: ["React", "Tailwind CSS", "Supabase", "Edge Functions", "QR Ticketing"],
    repo: "https://github.com/Awdneyk/keti/tree/main",
    demo: "",
    problem:
      "Event ticketing around campus runs on spreadsheets and DMs — double-booked seats, no live view of what is still available, and no single source of truth at the door.",
    built:
      "A full-stack ticketing app built with React and Tailwind CSS on a Supabase backend. Buyers browse events, pick a zone on an interactive seat map with live availability, and check out in KES; tickets land in an in-app wallet as QR codes. Signed QR tokens are generated and validated by Supabase Edge Functions, giving the door a single source of truth for check-in, and an organiser dashboard tracks sales and inventory per zone. The app is responsive across mobile (bottom nav) and desktop (sidebar) layouts.",
    figures: [
      {
        kind: "placeholder",
        label: "Seat map screenshot",
        caption: "Live seat map — zone availability updates in real time.",
      },
      {
        kind: "placeholder",
        label: "Checkout screenshot",
        caption: "Checkout flow — KES pricing with seat hold.",
      },
      {
        kind: "placeholder",
        label: "Wallet / QR ticket screenshot",
        caption: "Wallet — QR ticket for check-in at the gate.",
      },
    ],
    results:
      "The project stalled before launch due to competing commitments and a lack of funding, and was wound down in June 2026. It still paid off as a learning project: building it is how I learnt React, TypeScript, and Framer Motion, alongside Supabase and Edge Functions on the backend.",
    resultsCodeLink: true,
    differently:
      "Implement 3D modelling for the seat selection — a previewable venue where buyers can check the view from a seat before they book it, rather than picking from a flat map.",
  },
  {
    slug: "self-balancing-robot",
    num: "02",
    title: "Self-balancing Robot",
    context: "School project — FEE 3412 Control Systems B",
    year: "2025",
    outcome: "Two-wheeled robot that keeps itself upright with IMU sensing and PID control.",
    role: "Hardware & Firmware Engineer",
    timeline: "[ timeline ]",
    tags: ["Arduino Uno", "MPU6050 IMU", "L298N H-bridge", "PID Control", "MATLAB / Simulink"],
    repo: "https://github.com/Awdneyk/Self-balancing-Robot",
    demo: "",
    problem:
      "A two-wheeled robot is inherently unstable — an inverted pendulum that falls over the moment control stops. Built as a school project for FEE 3412 Control Systems B, it asked for the full control-engineering treatment: model the plant, design and verify a controller in simulation, then close the loop on real hardware.",
    built:
      "The plant was linearised about the upright equilibrium as an inverted pendulum on a cart, with transfer-function and state-space models in MATLAB; a PID controller was tuned with pidtune and verified in Simulink against a 5-second settling-time requirement (impulse response, Bode margins, root locus). On hardware, an Arduino Uno reads pitch from an MPU6050 via its onboard DMP at 100 Hz, computes the PID output, and drives two DC motors through an L298N H-bridge from a 12 V battery — with a safety cutoff that stops the motors beyond a recoverable tilt.",
    figures: [
      {
        kind: "image",
        src: "/images/robot/gp-two-1.png",
        width: 1600,
        height: 978,
        caption: "Control architecture — PID loop around the state-space plant model.",
      },
      {
        kind: "image",
        src: "/images/robot/gp-two-2.png",
        width: 787,
        height: 1280,
        caption: "Firmware flow — MPU6050 DMP read, PID compute, and motor drive at 100 Hz.",
      },
      {
        kind: "image",
        src: "/images/robot/gp-three.png",
        width: 1124,
        height: 1600,
        caption: "Wiring — Arduino Uno, MPU6050 (I²C), L298N H-bridge, and 12 V supply.",
      },
    ],
    differently:
      "Choose a simpler mechanical design: drop the 3D-printed parts (printing isn't accessible to me yet) and build around a more COTS-ready chassis and off-the-shelf mounts instead.",
  },
  {
    slug: "uon-motorsports",
    num: "03",
    title: "University of Nairobi Motorsports",
    context: "Formula Student",
    year: "2025",
    outcome:
      "Leading the 9-person electrical team: safety-critical systems, wiring harness, and BMS design for a formula-style race car.",
    role: "Electrical Systems Lead — 9-person team",
    timeline: "Sept 2025 – Present",
    tags: ["High-voltage Powertrain", "Wiring Harness", "CAN Bus", "BMS", "KiCad"],
    repo: "https://github.com/Awdneyk/FSAE-2026",
    demo: "",
    problem:
      "Formula Student teams design, build, and race single-seater formula-style cars — and the electrical subsystem is where the competition rules are strictest. Safety-critical systems like the shutdown circuit and tractive-system interlocks must work flawlessly, while sensors, telemetry, and the battery pack all have to integrate into one reliable vehicle.",
    built:
      "As Systems Lead, I own the interfaces between four specialist teams (Accumulator, Electrical Safety, Drivetrain, and Vehicle Controls) rather than any single specialist team: the master electrical architecture, the safety-critical documentation submitted to competition organizers, the build schedule, and the sign-off process that ensures every hardware boundary between teams is deliberately designed rather than discovered during integration. The role sits at the intersection of electrical engineering, systems thinking, and project delivery — translating a 130-page competition safety standard into a build plan for a twelve-person team with no prior high-voltage experience, working around real constraints in parts sourcing, safety certification, and logistics that most teams in this competition never face.",
    figures: [
      {
        kind: "placeholder",
        label: "Shutdown circuit schematic",
        caption: "Shutdown circuit — safety interlock chain.",
      },
      {
        kind: "placeholder",
        label: "Harness diagram / photo",
        caption: "Low-voltage wiring harness and sensor placement.",
      },
      {
        kind: "placeholder",
        label: "BMS design / accumulator photo",
        caption: "Accumulator & BMS — cell monitoring and protection.",
      },
    ],
    circuits: [
      {
        name: "BSPD — Brake System Plausibility Device",
        link: "https://github.com/Awdneyk/FSAE-2026/tree/main/BSPD",
        desc: "A rules-mandated safety circuit that opens the shutdown chain if hard braking and significant motor current are detected simultaneously — implemented in pure hardware, no software, as Formula Student rules require. Designed the schematic and PCB layout in KiCad.",
        images: [
          { src: "/images/bspd/schematic.jpeg", width: 1281, height: 873, caption: "Schematic" },
          { src: "/images/bspd/pcb.jpeg", width: 1193, height: 885, caption: "PCB layout" },
          { src: "/images/bspd/render-3d.jpeg", width: 1267, height: 887, caption: "3D render" },
        ],
      },
    ],
    results:
      "7th place in Engineering Design at Formula Student UK 2026 — as a first-time competing team.",
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

/** Neighbours in the cyclic order keti → self-balancing-robot → uon-motorsports → keti. */
export function getNeighbours(slug: string): { prev: Project; next: Project } {
  const i = projects.findIndex((p) => p.slug === slug);
  const n = projects.length;
  return { prev: projects[(i - 1 + n) % n], next: projects[(i + 1) % n] };
}
