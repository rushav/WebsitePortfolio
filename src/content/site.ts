// CONTENT
// ---------------------------------------------------------------------------
// This is the ONLY file that holds content. Components read from here and
// never hard-code strings.
//
// Bracket convention: any value still wrapped in [[double brackets]] is a
// placeholder that describes what belongs there, e.g. `[[Project title]]`.
// Replace the whole bracketed string (brackets included) with real content.
// Dates are written `MMM YYYY`. Anything NOT in brackets (e.g. link
// `kind`, `featured: true`) is configuration, not content.
//
// Status: everything is filled except the project takeaways marked `// FILL:`
// (they stay hidden on the site until their `___` blanks are replaced).
//
// To add a project, copy one of the objects in `projects` below, change its
// `slug`, and fill it in. Drop its cover at `src/assets/projects/<slug>/cover.jpg`
// and gallery images at `gallery-01.jpg`, `gallery-02.jpg`, … (Astro generates
// responsive WebP variants at build time.) Empty arrays are fine: every
// section hides itself when its list is empty.
// ---------------------------------------------------------------------------

/** The five content groups. Each gets a quiet tint (tokens.css) used wherever content is grouped. */
export type Category = 'Autonomy & Navigation' | 'Manipulation' | 'Perception' | 'Mechanical Design' | 'Software & AI';
export const categories: Category[] = [
  'Autonomy & Navigation',
  'Manipulation',
  'Perception',
  'Mechanical Design',
  'Software & AI',
];

/**
 * A sponsoring organisation. Project pages show `logo` (an SVG under
 * public/sponsors/) on a white tile; cards show `short` as a tinted chip:
 * brand-coloured text on a pale tint of the same colour, like the category chips.
 */
export interface Sponsor {
  name: string;
  /** Short name for the "Sponsored by" line on cards. */
  short: string;
  logo: string;
  href: string;
  /** Brand text colour per theme; the chip background is a pale tint of it (color-mix in ProjectCard). */
  color: { light: string; dark: string };
}
const UW: Sponsor = {
  name: 'University of Washington',
  short: 'UW',
  logo: '/sponsors/uw.svg',
  href: 'https://www.washington.edu/',
  color: { light: '#4b2e83', dark: '#b9a7e6' },
};
const GIX: Sponsor = {
  name: 'Global Innovation Exchange',
  short: 'GIX',
  logo: '/sponsors/gix.svg',
  href: 'https://gix.uw.edu/',
  color: { light: '#7a5c00', dark: '#fac800' },
};
const INTRINSIC: Sponsor = {
  name: 'Intrinsic',
  short: 'Intrinsic',
  logo: '/sponsors/intrinsic.svg',
  href: 'https://www.intrinsic.ai/',
  color: { light: '#006b48', dark: '#00ffab' },
};
const GOOGLE: Sponsor = {
  name: 'Google',
  short: 'Google',
  logo: '/sponsors/google.svg',
  href: 'https://www.google.com/',
  color: { light: '#1a5fc8', dark: '#8ab4f8' },
};
const TMOBILE: Sponsor = {
  name: 'T-Mobile',
  short: 'T-Mobile',
  logo: '/sponsors/tmobile.svg',
  href: 'https://www.t-mobile.com/',
  color: { light: '#b30060', dark: '#ff6fc0' },
};

export type SocialKind = 'github' | 'linkedin' | 'scholar' | 'mail';
export type LinkKind = 'github' | 'paper' | 'demo' | 'video' | 'external';

export interface Social {
  kind: SocialKind;
  label: string;
  href: string;
}

export interface Link {
  kind: LinkKind;
  label: string;
  href: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface Image {
  /**
   * Path under src/assets/ (Astro makes the responsive WebP variants), e.g.
   * `/projects/panoptes/gallery-01.jpg`. Or, when `width`/`height` are given,
   * a ready-made WebP under public/, e.g. `/projects/vespr/claw.webp`.
   */
  src: string;
  alt: string;
  /** Optional short caption shown under the image in the gallery. */
  caption?: string;
  /** public/ images only: intrinsic size, so the box keeps its aspect ratio (never cropped). */
  width?: number;
  height?: number;
  /** public/ images only: an 800px-wide copy for srcset. */
  srcSmall?: string;
}

export interface Video {
  /** Path under public/, e.g. `/projects/vespr/free-flight-1.mp4`. */
  src: string;
  /** Poster image path under public/. */
  poster: string;
  caption: string;
  /** Intrinsic size after rotation; sets the box's aspect ratio so nothing is cropped. */
  width: number;
  height: number;
}

export interface AboutImage {
  /** Path under public/. */
  src: string;
  alt: string;
}

/*
 * Takeaways. A project result written as
 *   "I changed ___ to help the robot ___. In testing, I observed ___, which led me to ___."
 * Any result that still contains `___` is unfilled: it is hidden on the site
 * (publishedResults below) until every blank is replaced. Each unfilled one
 * has a `// FILL:` comment above it with the question it needs answered.
 */

export interface Stat {
  /** Large mono figure, e.g. `+35%` or `12 ms`. Keep it short. */
  value: string;
  /** Two short lines under the figure. */
  label: [string, string];
}

export interface Project {
  /** URL segment: /projects/<slug>/ */
  slug: string;
  /** Category eyebrow shown above the title, e.g. "Manipulation", "Perception". */
  eyebrow: string;
  title: string;
  /** Sponsoring organisations, shown as logo tiles in the project page header. */
  sponsors: Sponsor[];
  /** Primary filter category; drives the card tint and the /projects filter. */
  category: Category;
  /** Optional second category so the project also appears under that filter. */
  secondaryCategory?: Category;
  /** One line: sponsor · course · stack. */
  context: string;
  /** Two-line card description (home + index). */
  description: string;
  /** Two-line summary at the top of the project page. */
  summary: string;
  /** Most recruiter-relevant first: cards show at most 5 (or 4 + "+N"); the project page shows all. */
  tags: string[];
  links: Link[];
  /** Shown as the single hero card on the home page. Only one should be true. */
  featured: boolean;
  media: {
    /** Alt text for the cover image, or the placeholder label when `cover` is absent. */
    hero: string;
    /** Cover image path under src/assets/, e.g. `/projects/vespr/cover.jpg`. Omit to show a placeholder. */
    cover?: string;
    /** Short mono hint over the card when it has a hover loop, e.g. "Flight footage". */
    loopHint?: string;
    /** Detail images for the project page gallery, shown at their own aspect ratio (never cropped). */
    gallery: Image[];
    /** Optional videos, shown above the gallery. */
    videos?: Video[];
  };
  /** 4-up meta row. */
  role: string;
  team: string;
  timeline: string;
  stack: string;
  /** Long-form labeled blocks. */
  problem: string;
  approach: string;
  /** Optional "Testing" block shown after Approach. */
  testing?: string;
  contribution: string;
  results: string[];
  /** Optional 2x2 stat tiles in the sidebar. Omit or leave empty to hide. */
  stats?: Stat[];
}

export interface Experience {
  role: string;
  org: string;
  location: string;
  /** Dominant category; drives the 3px tinted rule on the item. */
  category: Category;
  start: string;
  end: string;
  bullets: string[];
  tags: string[];
}

export interface Education {
  institution: string;
  degree: string;
  start: string;
  end: string;
  /** Logo SVG under public/, e.g. `/sponsors/uw-w.svg`, shown on a white 56x56 tile. */
  logo: string;
}

export interface SkillCategory {
  name: string;
  tools: string;
  /** Tints the icon tile. */
  category: Category;
  /** Icon name from Icon.astro. */
  icon: string;
}

export interface TechItem {
  name: string;
  /** Tints the leading dot; chips are rendered grouped by category. */
  category: Category;
}

export interface Publication {
  /** Short venue badge, e.g. "ICRA", "RSS", "TALK". */
  badge: string;
  title: string;
  venue: string;
  year: string;
  link: Link;
}

export interface AboutParagraph {
  lead: string;
  body: string;
}

export interface Site {
  name: string;
  /** Two initials for the monogram tile. */
  initials: string;
  title: string;
  /** One-sentence intro under the name and title in the sidebar (~38ch measure). */
  intro: string;
  availability: {
    from: string;
    location: string;
  };
  resumeHref: string;
  nav: NavItem[];
  socials: Social[];
  copyrightName: string;
  seo: {
    description: string;
  };
  analytics: {
    /** Microsoft Clarity project ID. Loaded in production builds only (src/components/Analytics.astro). */
    clarityId: string;
  };
  cta: {
    headline: string;
    button: Link;
  };
  about: {
    /** The lab photo beside the home intro (723 × 964 native; shown 4:5, never upscaled). */
    photo: AboutImage & { label: string; width: number; height: number };
    /** The home intro paragraph, beside the photo at the top of the page. */
    intro: AboutParagraph;
    /** The home #about section: the first `visible` paragraphs show, the rest sit behind "More about me". */
    paragraphs: AboutParagraph[];
    visible: number;
  };
  projects: Project[];
  experience: Experience[];
  education: Education[];
  skills: SkillCategory[];
  tech: TechItem[];
  publications: Publication[];
}

export const site: Site = {
  name: 'Rushav Dash',
  initials: 'RD',
  title: 'Robotics & Mechatronics Engineer',
  intro:
    'I build bio-inspired robots with onboard autonomy, from the mechanisms that move them to the perception and control systems that guide them.',
  availability: {
    from: 'March 2027',
    location: 'Seattle, WA · Open to relocation',
  },
  resumeHref: '/resume.pdf',
  /* The "Rushav Dash" wordmark links home; Contact (mailto) and Resume sit beside these in the header. */
  nav: [
    { label: 'Projects', href: '/projects/' },
    { label: 'About', href: '/#about' },
  ],
  socials: [
    { kind: 'github', label: 'GitHub', href: 'https://github.com/rushav' },
    { kind: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/rushav-dash' },
    { kind: 'mail', label: 'Email', href: 'mailto:rushavsd@gmail.com' },
  ],
  copyrightName: 'Rushav Dash',
  seo: {
    description:
      'Rushav Dash is a robotics and mechatronics engineer in Seattle focused on biomimicry and on-board autonomy. M.S. Technology Innovation (Robotics) and B.S. Mechanical Engineering, University of Washington.',
  },
  analytics: {
    clarityId: 'zesfrgji1i',
  },
  cta: {
    headline: "Let's build something that flies, grips, or perches.",
    button: { kind: 'external', label: 'rushavsd@gmail.com', href: 'mailto:rushavsd@gmail.com' },
  },
  about: {
    photo: {
      src: '/about/lab.webp',
      alt: 'Rushav wiring the VESPR perching drone in the GIX flight cage',
      label: 'In the lab · Wiring VESPR',
      width: 723,
      height: 964,
    },
    intro: {
      lead: "I'm a robotics engineer with a mechanical engineering foundation, finishing my master's in robotics at the University of Washington's Global Innovation Exchange.",
      body: 'I like the part of robotics where [[CAD|mech]], control code, and a soldering iron all have to agree with each other. Most of what I build sits right there: the mechanism, the autonomy that drives it, and the physical prototype that proves it works.',
    },
    visible: 2,
    paragraphs: [
      {
        lead: "I'm drawn to robots that borrow from biology.",
        body: 'My capstone, VESPR, is a quadcopter built to perch on poles, branches and rails with a bird-inspired, [[gear-driven claw|mech]], using only the sensors it carries, and the open-source __motion-capture rig I built__ to test it came out of not wanting to be stuck with Windows-only vendor software. Before that I worked on a [[bimanual|manip]] robot bartender, a fiber-optic connector insertion stack for the Intrinsic AI Challenge, and a **patent-pending** ultrasound device for eye floaters.',
      },
      {
        lead: "I've spent time in a few very different labs.",
        body: "__I built production haptic devices__ at OneCourt, worked on R&D engineering at Zap Energy's fusion program, did research in the Posner Group, and currently help students run the 3D printers, laser cutters, and mills in the GIX Prototype Lab. That mix taught me to ship hardware that other people have to use, not just demo.",
      },
      {
        lead: "Outside the lab I'm usually climbing or cooking.",
        body: "Both are the same kind of problem as robotics: a plan, a lot of small adjustments, and an honest result at the end. I'm graduating in 2027 and looking for robotics roles where the hardware and the autonomy are built by the same team.",
      },
    ],
  },

  projects: [
    {
      slug: 'vespr',
      sponsors: [UW, GIX],
      eyebrow: 'GIX Capstone · In progress',
      title: 'VESPR — Bio-Inspired Autonomous Perching Drone',
      context: 'Team of 4 · 2026–27 · Vision-Enabled System for Perching and Reconnaissance',
      // source: resume (VESPR bullets: poles/branches/rails, onboard-only sensing, project lead, gear-driven claw)
      // VERIFY: wildfire reconnaissance is not in the resume or the team repo
      // VERIFY: gimbal flight and first free flight are not in the resume or the team repo (shown in the flight videos)
      description:
        'A quadcopter built to perch autonomously on poles, branches and rails using a bird-inspired, [[gear-driven claw|mech]] and [[onboard-only sensing|autonomy]], aimed at wildfire reconnaissance. __I lead the project and the claw’s mechanical design__, and the platform has flown on a test gimbal and completed its **first free flight**.',
      summary:
        'A quadcopter built to perch autonomously on poles, branches and rails using a bird-inspired, [[gear-driven claw|mech]] and [[onboard-only sensing|autonomy]], aimed at wildfire reconnaissance. __I lead the project and the claw’s mechanical design__, and the platform has flown on a test gimbal and completed its **first free flight**.',
      category: 'Mechanical Design',
      secondaryCategory: 'Autonomy & Navigation',
      tags: ['Mechanical Design', 'ROS 2', 'PX4', 'State Estimation', 'Onboard Autonomy', 'Bio-Inspired', 'Raspberry Pi'],
      links: [
        { kind: 'github', label: 'Team repo on GitHub', href: 'https://github.com/cidneyho/vespr' },
        // Absolute URL: links are rendered with the raw href (no base prefix), so a relative path would break under /WebsitePortfolio/.
        { kind: 'external', label: 'Related: PANOPTES', href: 'https://rushav.github.io/WebsitePortfolio/projects/panoptes/' },
      ],
      featured: true,
      media: {
        hero: 'VESPR perching drone with its bird-inspired perching leg',
        cover: '/projects/vespr/cover.jpg',
        loopHint: 'Flight footage',
        gallery: [
          {
            src: '/projects/vespr/claw.webp',
            srcSmall: '/projects/vespr/claw-800.webp',
            width: 1600,
            height: 1200,
            alt: 'Close-up of the VESPR claw: two toothed, curved yellow jaws above a spur gear train on the drone',
            // VERIFY: "contact switches on each jaw" is from the brief only (not in the repo or resume)
            caption: 'Gear-driven claw: motor → spur gear train → toothed jaws, with contact switches on each jaw',
          },
          {
            src: '/projects/vespr/gimbal.webp',
            srcSmall: '/projects/vespr/gimbal-800.webp',
            width: 1200,
            height: 1600,
            alt: 'VESPR mounted level in its yellow 3D-printed test gimbal on a rotating base',
            caption: 'Tethered test gimbal for safe attitude tuning before free flight',
          },
          {
            src: '/projects/vespr/gimbal-tilt.webp',
            srcSmall: '/projects/vespr/gimbal-tilt-800.webp',
            width: 1200,
            height: 1600,
            alt: 'VESPR in the test gimbal, tilted off-level to show the gimbal articulating',
            caption: 'Gimbal articulated to check control response off-level',
          },
          {
            src: '/projects/vespr/front.webp',
            srcSmall: '/projects/vespr/front-800.webp',
            width: 1400,
            height: 1400,
            alt: 'VESPR flight platform from the front, standing on its landing legs on a workbench',
            caption: 'Flight platform, front view',
          },
          {
            src: '/projects/vespr/underside.webp',
            srcSmall: '/projects/vespr/underside-800.webp',
            width: 1600,
            height: 1200,
            alt: 'Low-angle view of VESPR showing the compute, power and battery stack under the frame',
            caption: 'Compute, power and battery stack',
          },
        ],
        videos: [
          {
            src: '/projects/vespr/gimbal-flight-1.mp4',
            poster: '/projects/vespr/gimbal-flight-1-poster.webp',
            caption: 'Gimbal flight test',
            width: 1080,
            height: 608,
          },
          {
            src: '/projects/vespr/free-flight-1.mp4',
            poster: '/projects/vespr/free-flight-1-poster.webp',
            caption: 'First free flight (pilot-flown)',
            width: 608,
            height: 1080,
          },
        ],
      },
      // source: resume ("Project lead, team of 4"); docs/system-map/README.md:27 lists Rushav as owner of mechanical, mocap, eval
      role: 'Project lead · Mechanical, motion capture & evaluation',
      team: '4 (Rushav Dash, Cidney Ho, John Huang, Keochonodom Taing)',
      // source: resume
      timeline: 'Aug 2026 – Apr 2027',
      // source: resume (X500 V2, Pixhawk 6C, Raspberry Pi 5, D435i, parametric CAD); repo README (PX4 v1.16, ROS 2 Jazzy, Gazebo Harmonic) and docs/system-map (ESP32, OptiTrack)
      // VERIFY: the repo (docs/system-map/overview.md) names a Jetson Orin Nano as the companion computer; the resume and this brief say Raspberry Pi 5
      stack: 'Holybro X500 V2, Pixhawk 6C, Raspberry Pi 5, RealSense D435i, ESP32, PX4 v1.16, ROS 2 Jazzy, Gazebo Harmonic, OptiTrack, parametric CAD, FDM printing',
      problem:
        // VERIFY: wildfire / WA DNR use case not found in repo or resume (kept from the previous copy)
        "Long-duration wildfire watch needs a camera that can both move and stay put: fixed cameras can't relocate and loitering drones can't stay up. VESPR's answer is to perch, which means finding and landing on a pole, branch or rail using only [[onboard sensing|autonomy]], and proving the onboard estimate is accurate against an independent measurement that never touches the flight loop.",
      approach:
        // source: resume (gear-driven claw replacing the spring-and-ratchet concept, simpler and more predictable, keeps effort on autonomy)
        // VERIFY: spur gear train, two toothed curved jaws and a micro-switch on each jaw are from the brief only; not in the repo or resume
        // VERIFY: motor is from the repo system map (docs/system-map/wiring.md: N20 gearmotors on an ESP32), last updated 2026-10-19, before the gear-driven redesign; gear ratio, grip diameter and unpowered holding behaviour are not in the repo
        // source: repo docs/system-map/overview.md (Pixhawk flies; companion computer runs ROS 2 and the perch cycle; mocap measures, never steers)
        'The claw is gear-driven. It replaced an earlier spring-and-ratchet concept with a simpler, more predictable mechanism, so the team’s effort goes into autonomy rather than mechanism tuning. An N20 gearmotor, run by an [[ESP32|mech]] leg controller, drives a [[spur gear train|mech]] that closes two toothed, curved jaws around the perch, and a micro-switch on each jaw detects contact. Above it, the Pixhawk 6C running [[PX4|autonomy]] flies, the companion computer runs [[ROS 2|autonomy]] perception and the perch-cycle state machine from the [[RealSense D435i|perception]], and motion capture only grades the flight: it is never allowed to steer it.',
      // VERIFY: gimbal construction (3D-printed, rotating base), its axes / degrees of freedom, OptiTrack markers on the airframe and the pilot-flown free flight are not in the repo or resume (the flight videos show the gimbal rig and a pilot on the radio)
      testing:
        'A 3D-printed test gimbal on a rotating base holds the drone while it flies, so [[attitude control|autonomy]] and tuning can be checked safely before free flight. [[OptiTrack|perception]] markers on the airframe let PANOPTES track it. After the gimbal tests, the drone made its **first free flight**, flown by a pilot.',
      contribution:
        // source: resume (pitched the capstone, assembled the team, six-phase plan; platform build-up; claw in parametric CAD); repo src/perch_eval
        'Project lead: I pitched the student-led capstone, assembled the team and defined the six-phase plan. __I built up the flight platform__ and lead the mechanical design of the gear-driven perching claw in [[parametric CAD|mech]]. In the team repo __I wrote the perch_eval package__: a D435i IMU logger that timestamps every sample on the camera clock and catches counter wraps, silently dropped samples and clock jumps, plus an [[Allan-variance analysis|perception]] that produced the noise parameters for the [[state estimator|autonomy]]. __I also built PANOPTES__, the ground-truth mocap system, and own the planned vision-vs-mocap evaluator.',
      results: [
        // Replaces "Done: flight platform built", "Done: gimbal flight testing" and "Done: first free flight".
        // source: resume (platform build-up); the gimbal and free flight are only in the flight videos
        // FILL: what did you change after the gimbal test, what was it meant to help the drone do, and what did you see in the first free flight that shaped the next step?
        '__I built up the flight platform__ and changed ___ after the [[gimbal tests|autonomy]] to help the robot ___ in free flight. In its **first free flight**, I observed ___, which led me to ___.',
        // Replaces "Done: gear-driven claw design finalized" (resume says the design is in progress, not finalized).
        // source: resume (gear-driven claw replaced the spring-and-ratchet concept: simpler, more predictable)
        // FILL: how has the gear-driven claw been tested so far (bench grip, perch diameters, holding force?), what did you observe, and what did you change because of it?
        'I changed the claw from a spring-and-ratchet concept to a [[gear-driven|mech]] mechanism to help the robot close on a perch predictably. In testing, I observed ___, which led me to ___.',
        'Every flight so far has been flown by a pilot. The goal is a drone that flies and perches fully autonomously, but autonomy has not been demonstrated on the real aircraft yet.',
        // source: vespr/src/perch_eval/results/RESULTS.md:29-30
        '**8-hour** overnight [[IMU characterisation|perception]] (5,827,479 accel and 5,772,490 gyro samples), giving measured noise density, bias instability and random walk per axis.',
        // source: vespr/src/perch_eval/results/RESULTS.md:46 and :49
        'Found the IMU actually runs at **202.31 Hz** (accel) against 200 Hz requested, and that **15 samples were lost** inside the camera where frame counters cannot see them.',
        'Team-built: [[PX4 SITL|autonomy]] + [[Gazebo|software]] perch worlds, companion computer ↔ Pixhawk link over uXRCE-DDS, RealSense capture pipeline.',
        'Planned: autonomous vision-guided perch flights, and the vision-vs-mocap accuracy, success-rate, energy and endurance numbers.',
      ],
    },
    {
      slug: 'intrinsic-aic',
      sponsors: [INTRINSIC, GOOGLE],
      eyebrow: 'Competition · Solo entry',
      title: 'Intrinsic AI Challenge — Fiber-Optic Connector Insertion',
      context: 'Intrinsic / Google DeepMind · Mar–May 2026 · UR5e in simulation',
      description:
        'A full perception-and-control stack, __built solo in ten weeks__, for a simulated [[UR5e|manip]] inserting SFP and SC fiber-optic connectors into ports with randomized position, orientation, and layout and no ground-truth poses. The classical pipeline outscored the learned [[ACT policy|perception]] **123 to 50** and shipped as the final submission.',
      summary:
        'A full perception-and-control stack, __built solo in ten weeks__, for a simulated [[UR5e|manip]] inserting SFP and SC fiber-optic connectors into ports with randomized position, orientation, and layout and no ground-truth poses. The classical pipeline outscored the learned [[ACT policy|perception]] **123 to 50** and shipped as the final submission.',
      category: 'Manipulation',
      tags: ['Manipulation', 'ROS 2', 'PyTorch', 'Impedance Control', 'Imitation Learning', 'Computer Vision', 'Docker'],
      links: [{ kind: 'github', label: 'Code on GitHub', href: 'https://github.com/rushav/aic-workspace' }],
      featured: false,
      media: {
        hero: 'Simulated UR5e arm inserting a fiber-optic connector into a port',
        cover: '/projects/intrinsic-aic/cover.jpg',
        gallery: [],
      },
      role: 'Everything — perception, control, data collection, submissions',
      team: 'Solo',
      timeline: 'Mar 2026 – May 2026',
      stack: 'Python, ROS 2, PyTorch, LeRobot (ACT), Docker, UR5e, Gazebo',
      problem:
        'Insert small connectors into ports whose pose is unknown and randomized each episode; sub-millimeter alignment with no ground truth.',
      approach:
        'Four per-port [[ResNet-18|perception]] regressors with ray-plane back-projection for [[pose estimation|perception]]; Cartesian setpoints to an [[impedance controller|manip]] with force-gated descent (5/10/12/22 N) and stiffness modulation. Collected **530 teleoperated demos** and trained an [[ACT policy|perception]] in parallel.',
      contribution: '__All of it__.',
      results: [
        'Portal score **41 → 123** across **46+** Docker submissions.',
        'I built a classical [[pose-estimation|perception]] and [[force-gated impedance control|manip]] pipeline alongside a learned [[ACT policy|perception]] to help the robot insert connectors whose pose changes every episode. In testing, I observed the classical pipeline outscore the learned policy **123 to 50**, which led me to __ship the classical pipeline__ as the final submission.',
      ],
      stats: [
        { value: '123', label: ['final', 'portal score'] },
        { value: '530', label: ['teleop demos', 'collected'] },
        { value: '46+', label: ['Docker', 'submissions'] },
        { value: '4', label: ['per-port', 'pose regressors'] },
      ],
    },
    {
      slug: 'drunky',
      sponsors: [UW, GIX],
      eyebrow: 'Course project · Team of 3',
      title: 'Drunky — Bimanual Vision-Servo Robot Bartender',
      context: 'GIX · Spring 2026 · Dual SO-101 arms',
      description:
        'Two 5-DoF SO-101 arms that find, grasp, and pour from miniature bottles on a shelf using a wrist-camera [[YOLO detector|perception]] and a [[visual-servo alignment loop|manip]]. Validated across a 480-trial grid at **62.7% success**, with approach angle and occlusion isolated as the dominant failure drivers.',
      summary:
        'Two 5-DoF SO-101 arms that find, grasp, and pour from miniature bottles on a shelf using a wrist-camera [[YOLO detector|perception]] and a [[visual-servo alignment loop|manip]]. Validated across a 480-trial grid at **62.7% success**, with approach angle and occlusion isolated as the dominant failure drivers.',
      category: 'Manipulation',
      tags: ['Manipulation', 'Visual Servoing', 'ROS 2', 'MoveIt 2', 'YOLO', 'RealSense'],
      links: [{ kind: 'github', label: 'Team repo on GitHub', href: 'https://github.com/tonyechen/drunky_ros#project-evolution--from-a-learned-policy-to-a-vision-servo-pipeline' }],
      featured: false,
      media: {
        hero: 'Two SO-101 robot arms grasping miniature bottles on a shelf',
        cover: '/projects/drunky/cover.jpg',
        gallery: [],
      },
      role: 'System orchestration, wrist-camera perception, visual-servo loop',
      team: '3',
      timeline: 'Spring 2026',
      stack: 'ROS 2, MoveIt 2, YOLO, RealSense, Python, SO-101',
      problem:
        'Reliable grasping of small, reflective, partially occluded bottles from two shelf heights with low-cost arms and no fixed bottle positions.',
      approach:
        'Wrist-camera [[YOLO|perception]] bottle detection → [[visual-servo|manip]] alignment → [[MoveIt 2|manip]] grasp and pour; a state machine orchestrates both arms.',
      contribution:
        '__Owned orchestration, the YOLO detector, and the visual-servo alignment loop__; designed and ran the **480-trial validation grid**.',
      results: [
        // source: description, stats and the repo's "Project evolution: from a learned policy to a vision-servo pipeline"
        'I changed grasping from a learned policy to a wrist-camera [[YOLO|perception]] + [[visual-servo|manip]] pipeline to help the robot find and grasp bottles with no fixed positions. In a **480-trial** grid, I observed **62.7% overall success**, **71.7%** on the top shelf vs **53.8%** on the bottom, which led me to __identify approach angle and occlusion__ as the main failure drivers.',
      ],
      stats: [
        { value: '62.7%', label: ['grasp-and-pour', 'success'] },
        { value: '480', label: ['validation', 'trials'] },
        { value: '71.7%', label: ['top-shelf', 'success'] },
        { value: '2', label: ['arms,', '5-DoF each'] },
      ],
    },
    {
      slug: 'panoptes',
      sponsors: [UW, GIX],
      eyebrow: 'Tooling · In progress',
      title: 'PANOPTES — Open-Source Linux Motion Capture',
      // source: Panoptes/README.md:37 (10 cameras)
      context: 'GIX · 2026 · 10× OptiTrack Prime 13W · Kinova Gen3',
      // source: Panoptes/README.md:3 (ten cameras); Panoptes/docs/FINDINGS.md:33 (0.172 px RMS, 80 views, cx range 1.03 px over 3 sessions)
      description:
        "A [[motion-capture system|perception]] built from scratch for Linux on ten OptiTrack Prime 13W cameras, because the vendor's software is Windows-only and its Linux SDK stops at 2D blob centroids, leaving calibration, triangulation and pose to build on thinly documented hardware. __I built all of it__, including [[robot-arm-driven calibration|perception]] on a Kinova Gen3 that fits a camera's intrinsics at **0.172 px RMS** over 80 views, with the principal point repeating to 1.03 px across three sessions.",
      // source: Panoptes/README.md:3 (ten cameras); Panoptes/docs/FINDINGS.md:33 (0.172 px RMS, 80 views, cx range 1.03 px over 3 sessions)
      summary:
        "A [[motion-capture system|perception]] built from scratch for Linux on ten OptiTrack Prime 13W cameras, because the vendor's software is Windows-only and its Linux SDK stops at 2D blob centroids, leaving calibration, triangulation and pose to build on thinly documented hardware. __I built all of it__, including [[robot-arm-driven calibration|perception]] on a Kinova Gen3 that fits a camera's intrinsics at **0.172 px RMS** over 80 views, with the principal point repeating to 1.03 px across three sessions.",
      category: 'Perception',
      tags: ['Calibration', 'Computer Vision', 'C++', 'OpenCV', 'Python', 'Linux', 'Ground Truth', 'Kinova Gen3'],
      links: [{ kind: 'github', label: 'Code on GitHub', href: 'https://github.com/rushav/Panoptes' }],
      featured: false,
      media: {
        hero: 'OptiTrack Prime 13W motion-capture cameras and the PANOPTES capture pipeline',
        cover: '/projects/panoptes/cover.jpg',
        gallery: [
          {
            src: '/projects/panoptes/gallery-01.jpg',
            alt: 'Kinova Gen3 arm holding a Prime 13W camera in front of the ChArUco board during an arm-driven intrinsics session, with the ceiling-mounted mocap cameras overhead',
          },
          {
            src: '/projects/panoptes/gallery-02.jpg',
            alt: 'Infrared grayscale frame from a Prime 13W camera showing the 12 × 9 ChArUco calibration board on an easel',
          },
          {
            src: '/projects/panoptes/gallery-03.png',
            alt: 'Predicted triangulation error map at perch height (z = 51.5 in) across the capture volume, with the perch box outlined',
          },
        ],
      },
      role: 'Sole developer',
      // source: git shortlog -sn on rushav/Panoptes (all 16 commits by Rushav)
      team: 'Solo (within the VESPR team)',
      // source: git log on rushav/Panoptes (first commit 2026-08-24)
      timeline: 'Aug 2026 – present',
      stack: 'C++17, Python, OpenCV 4.6 / 5.x, OptiTrack Camera SDK, Kinova Kortex API, CMake, Ubuntu 24.04',
      problem:
        "VESPR has to prove its onboard [[state estimate|autonomy]] is accurate, which needs an independent [[ground truth|perception]] that never enters the drone's control loop. OptiTrack's Motive only runs on Windows, and the Linux Camera SDK provides camera control, hardware frame sync and 2D blob centroids, nothing above that, with behaviour that has to be measured rather than read from docs.",
      approach:
        'A [[C++|software]] library wraps every SDK quirk once, with one small tool per stage: discovery, streaming, [[ChArUco detection|perception]], capture and IR masking. Python ([[OpenCV 5|perception]]) solves intrinsics and runs a DLT + [[Levenberg-Marquardt|perception]] triangulator. A calibration is accepted on zero empty cells in a coverage grid rather than on RMS, and a [[Kinova Gen3|manip]] arm carries the camera through taught viewpoints so sessions repeat. A synthetic accuracy study checks the mounted layout before extrinsics exist.',
      // source: git shortlog -sn on rushav/Panoptes
      contribution: '__All of it__: every commit in the repo is mine, from measuring the SDK’s undocumented behaviour through the arm-driven calibration.',
      results: [
        // source: Panoptes/docs/FINDINGS.md:38 (IR masks on all ten cameras, 0 residual sources)
        'All **ten cameras** discovered and streaming blob centroids at once, with IR blocking masks learned on every camera (**0 residual sources**).',
        // source: Panoptes/docs/FINDINGS.md:33 (0.172 px, 80 views; cx range 1.03 px; 2.4× tighter than hand-held); README (ground truth for VESPR)
        'I changed calibration from hand-held to [[arm-driven viewpoints|manip]] on a Kinova Gen3 to help VESPR get a ground truth that repeats from session to session. In testing, I observed **0.172 px RMS** over 80 views and a principal point that repeats to **1.03 px** across 3 sessions, **2.4× tighter** than hand-held, which led me to __use PANOPTES as the ground truth__ for grading VESPR’s onboard state estimate.',
        // source: Panoptes/docs/FINDINGS.md:40 (0.077 mm median perch box; 19% untriangulable)
        'Synthetic accuracy study: **0.077 mm** median triangulation floor at the perch, and 19% of the volume (top of the room) found untriangulable with the current aim.',
        // VERIFY: not found in repo; hand-held sessions in Panoptes/docs/FINDINGS.md:494-496 are 0.359–0.383 px RMS
        'Hand-held intrinsics: 0.32–0.39 px RMS.',
        'Next: frame sync across cameras, extrinsics (wand + L-frame), marker labeling, rigid-body pose and streaming.',
        // VERIFY: removed, contradicted by Panoptes/README.md:83 ("Not built yet": frame sync, extrinsics). Previous lines were:
        //   '4 cameras synced at 120 Hz.'  (repo: 10 cameras; 120 Hz is the imager maximum, README.md:38)
        //   '0.45 px RMS extrinsics.'
      ],
      stats: [
        { value: '10', label: ['Prime 13W', 'cameras'] }, // source: Panoptes/README.md:37
        { value: '0.172 px', label: ['intrinsic RMS', '80 views'] }, // source: Panoptes/docs/FINDINGS.md:33
        { value: '1.03 px', label: ['principal-point', 'repeatability'] }, // source: Panoptes/docs/FINDINGS.md:33
        { value: '0.077 mm', label: ['synthetic triang.', 'floor at perch'] }, // source: Panoptes/docs/FINDINGS.md:40
        // VERIFY: removed, contradicted by Panoptes/README.md:83 (sync and extrinsics not built):
        //   { value: '120 Hz', label: ['hardware-synced', 'capture'] },
        //   { value: '0.45 px', label: ['extrinsic RMS', 'reprojection'] },
        //   { value: '4', label: ['Prime 13W', 'cameras'] },  (repo: 10)
        //   { value: '0.32 px', label: ['best intrinsic', 'RMS'] },  (not found in repo)
      ],
    },
    {
      slug: 'shoehugger',
      sponsors: [UW, GIX],
      eyebrow: 'Course project · Team of 3',
      title: 'ShoeHugger — Autonomous Person-Following Robot',
      context: 'GIX TECHIN 516 · 2025 · TurtleBot3 Waffle',
      description:
        'A TurtleBot3 that locks onto a person via [[YOLOv8-pose|perception]] ankle tracking and follows them through a mapped space with three-zone [[LiDAR|autonomy]] safety logic, wrapped in a translucent "pet" shell with motorized wings. __I owned the complete autonomy stack__ from perception to single-command bringup.',
      summary:
        'A TurtleBot3 that locks onto a person via [[YOLOv8-pose|perception]] ankle tracking and follows them through a mapped space with three-zone [[LiDAR|autonomy]] safety logic, wrapped in a translucent "pet" shell with motorized wings. __I owned the complete autonomy stack__ from perception to single-command bringup.',
      category: 'Autonomy & Navigation',
      tags: ['Autonomous Navigation', 'ROS 2', 'YOLOv8', 'LiDAR', 'SLAM', 'tf2', 'Raspberry Pi'],
      links: [{ kind: 'github', label: 'Code on GitHub', href: 'https://github.com/rushav/ShoeHugger-TECHIN516-Final' }],
      featured: false,
      media: {
        hero: 'ShoeHugger TurtleBot3 in its translucent pet shell with motorized wings',
        cover: '/projects/shoehugger/cover.jpg',
        gallery: [],
      },
      role: 'Autonomy lead',
      team: '3',
      timeline: '2025',
      stack: 'ROS 2, YOLOv8n-pose, slam_toolbox, LiDAR, Raspberry Pi 4, Docker, systemd',
      problem: 'Follow one specific person at a safe distance in a cluttered space on a Raspberry Pi 4 CPU with no GPU.',
      approach:
        '[[YOLOv8n-pose|perception]] on CPU with EMA-smoothed target locking, three-zone LiDAR safety logic, custom [[tf2|autonomy]] broadcasting, [[slam_toolbox|autonomy]] mapping, operator UI.',
      contribution: '__The full autonomy stack__ and single-command [[systemd|software]] bringup.',
      results: [
        // FILL: what did you see before EMA smoothing (target jitter, ID switches, lost lock?), and what did you change next because of what you saw in testing?
        'I changed target locking to [[EMA-smoothed|perception]] YOLOv8n-pose ankle tracking to help the robot stay locked on one person on a CPU-only Raspberry Pi 4. In testing, I observed ___, which led me to ___.',
        '**Reliable person-locking** and following in live demos.',
        '**One-command launch** from cold boot.',
      ],
    },
    {
      slug: 'vitreaclear',
      sponsors: [UW],
      eyebrow: 'B.S. Capstone · Patent pending',
      title: 'VitreaClear — Non-Invasive Ultrasound for Eye Floaters',
      context: 'UW Mechanical Engineering · 2025 · Project lead, team of 4',
      description:
        'A therapeutic ultrasound system that displaces vitreous floaters without surgery. __I led transducer system design__ and [[closed-loop acoustic power control|manip]], characterizing beam profiles through iterative water-bath testing to keep the therapeutic zone inside the vitreous chamber.',
      summary:
        'A therapeutic ultrasound system that displaces vitreous floaters without surgery. __I led transducer system design__ and [[closed-loop acoustic power control|manip]], characterizing beam profiles through iterative water-bath testing to keep the therapeutic zone inside the vitreous chamber.',
      category: 'Mechanical Design',
      tags: ['Mechanical Design', 'Transducer Design', 'Control Systems', 'FEA', 'SolidWorks', 'MATLAB', 'Medical Device'],
      links: [],
      featured: false,
      media: {
        hero: 'VitreaClear therapeutic ultrasound transducer system',
        cover: '/projects/vitreaclear/cover.jpg',
        gallery: [],
      },
      role: 'Project lead · Transducer and power-control lead',
      team: '4',
      timeline: '2024–2025',
      stack: 'SolidWorks, FEA, MATLAB, Python',
      problem:
        'Existing floater treatments are laser or surgical; nothing safe and non-invasive exists for a common, vision-degrading condition.',
      approach:
        "Focused [[transducer geometry|mech]] tuned to the eye's dimensions, [[closed-loop power control|manip]], water-bath beam characterization.",
      contribution: '[[Transducer design|mech]], [[focal geometry optimization|mech]], [[closed-loop power control|manip]].',
      results: [
        // FILL: what did the water-bath beam profiles show (focal spot size or position, spill outside the vitreous?), and what did you change in the transducer geometry or power control as a result?
        'I changed the [[transducer focal geometry|mech]] to help the device keep its therapeutic zone inside the vitreous chamber. In water-bath testing, I observed ___, which led me to ___.',
        '**Patent pending**.',
        'Externally funded.',
        'Hollomon Health Innovation Challenge **finalist**.',
      ],
    },
    {
      slug: 'thoth',
      sponsors: [TMOBILE],
      eyebrow: 'Hackathon · GIX × T-Mobile',
      title: 'Project Thoth — Multi-Agent SME Knowledge Capture',
      context: '2026 · Team of 4 · Selected to present to T-Mobile leadership',
      description:
        'An enterprise knowledge platform where AI interviewer agents capture subject-matter-expert knowledge and a [[confidence-routed classifier|software]] retrieves it from per-subject [[vector stores|software]] with a closed-book guard. __I built the backend, the classifier, and the authenticated evaluation API__.',
      summary:
        'An enterprise knowledge platform where AI interviewer agents capture subject-matter-expert knowledge and a [[confidence-routed classifier|software]] retrieves it from per-subject [[vector stores|software]] with a closed-book guard. __I built the backend, the classifier, and the authenticated evaluation API__.',
      category: 'Software & AI',
      tags: ['LLM Agents', 'RAG', 'FastAPI', 'ChromaDB', 'Python', 'Backend'],
      links: [{ kind: 'github', label: 'Code on GitHub', href: 'https://github.com/rushav/T-Mobile-Thoth' }],
      featured: false,
      media: {
        hero: 'Project Thoth multi-agent knowledge capture platform',
        cover: '/projects/thoth/cover.jpg',
        gallery: [],
      },
      role: 'Backend, classifier, evaluation API',
      team: '4',
      timeline: '2026',
      stack: 'FastAPI, Anthropic API, ChromaDB, Python',
      problem: 'Institutional knowledge leaves with the people who hold it; naive [[RAG|software]] hallucinates across subjects.',
      approach:
        'Haiku classifier routes by confidence to Sonnet SME agents; per-subject [[ChromaDB|software]] retrieval with a closed-book guard so answers stay cited and leak-proof.',
      contribution:
        'Backend, [[confidence-routed subject classifier|software]], [[per-subject retrieval|software]] with the closed-book guard, and the /api/v1 benchmark surface.',
      results: ['Team **selected to present to T-Mobile leadership**.'],
    },
  ],

  experience: [
    {
      role: 'Production Tech Intern',
      org: 'OneCourt',
      location: 'Seattle, WA',
      category: 'Mechanical Design',
      start: 'Jun 2026',
      end: 'Sep 2026',
      bullets: [
        'Designed tactile overlays for a **100-unit production run** of a haptic sports device: [[material selection|mech]], surface features and per-sport logo treatment, iterated against feel and durability.',
        'Built a [[vibration test bench|mech]] that produces 3D heat maps of vibration propagation through production hardware; authored [[PCB|mech]] packaging procedures and device-validation documentation.',
        'Assembled production units including **128-motor array** soldering; refurbished **8 retired devices** into a demo fleet and wrote battery and charger spec sheets with a supplier partner.',
      ],
      tags: ['Haptics', 'Vibration testing', 'DFM', 'Production assembly', 'Documentation'],
    },
    {
      role: 'Prototype Lab Assistant',
      org: 'Global Innovation Exchange, University of Washington',
      location: 'Bellevue, WA',
      category: 'Mechanical Design',
      start: 'Dec 2025',
      end: 'Present',
      bullets: [
        'Beta-tested the full robotics lab curriculum ([[SLAM|autonomy]], LiDAR obstacle avoidance, [[YOLO|perception]] detection, sensor fusion, waypoint navigation) on hardware for **70+ graduate students**, surfacing integration failures and documentation gaps before the cohort ran.',
        'Designed custom [[tooling and fixtures|mech]] that improved part consistency; support students on FDM/SLA printing, PCB cutting and [[DFM|mech]].',
      ],
      tags: ['ROS 2', 'SLAM', 'LiDAR', 'YOLO', 'FDM/SLA printing', 'Fixturing'],
    },
    {
      role: 'R&D Engineering Intern',
      org: 'Zap Energy',
      location: 'Everett, WA',
      category: 'Mechanical Design',
      start: 'Summer 2023',
      end: 'Summer 2024',
      bullets: [
        'Designed a **±10-micron precision** fuel injection system for fusion reactor prototypes in [[SolidWorks with GD&T|mech]], validated by [[thermal-expansion FEA|software]] at 200 °C and optimized for 5-axis CNC through design reviews with machine shops.',
        'Built an Arduino-controlled thermal cycling system holding **±0.5 °C at 250 °C** using [[closed-loop PID|manip]] and solid-state relays on a [[custom PCB|mech]] with hardware safety interlocks.',
      ],
      tags: ['SolidWorks', 'GD&T', 'Thermal FEA', '5-axis CNC', 'PID', 'PCB design'],
    },
    {
      role: 'Research Assistant',
      org: 'Posner Research Group, University of Washington',
      location: 'Seattle, WA',
      category: 'Perception',
      start: 'Apr 2024',
      end: 'Aug 2024',
      bullets: [
        'Fabricated a biomimetic tactile finger with [[strain-gauge arrays|perception]] via multi-layer Dragon Skin [[silicone molding|mech]] at **6-micron layer precision**.',
        'Achieved **2-micron repeatability** and **0.1 N force resolution** through iterative [[FEA|software]] and calibrated strain-to-force signal processing.',
      ],
      tags: ['Biomimicry', 'Tactile sensing', 'Silicone molding', 'FEA', 'Signal processing'],
    },
  ],

  education: [
    {
      institution: 'University of Washington',
      degree: 'M.S. Technology Innovation (Robotics) · Global Innovation Exchange',
      start: 'Sep 2025',
      end: 'Mar 2027 (expected)',
      logo: '/sponsors/uw-w.svg',
    },
    {
      institution: 'University of Washington',
      degree: 'B.S. Mechanical Engineering',
      start: 'Sep 2021',
      end: 'Jun 2025',
      logo: '/sponsors/uw-w.svg',
    },
  ],

  /* Eight cells, 2x4. Tools are the resume's skill list regrouped under these headings. */
  skills: [
    {
      name: 'Robot Middleware',
      category: 'Autonomy & Navigation',
      icon: 'nodes',
      tools: 'ROS 2 (Humble, Jazzy, Kilted), PX4, tf2, MoveIt 2, slam_toolbox, LiDAR, sensor fusion, waypoint navigation',
    },
    {
      name: 'Perception & Learning',
      category: 'Perception',
      icon: 'eye',
      tools:
        'PyTorch, CNNs (ResNet-18), Transformers (ACT), imitation learning (LeRobot), YOLOv8/v11, OpenCV, camera calibration, signal processing',
    },
    {
      name: 'Embedded Hardware',
      category: 'Mechanical Design',
      icon: 'chip',
      tools: 'Arduino, Raspberry Pi, ESP32-C3, Dynamixel, PCB design, soldering, DAQ, signal conditioning',
    },
    {
      name: 'CAD & 3D Assets',
      category: 'Mechanical Design',
      icon: 'cube',
      tools: 'SolidWorks, Onshape, CadQuery, GD&T, tolerance analysis, DFM, mechanism design',
    },
    {
      name: 'Simulation & Scientific',
      category: 'Software & AI',
      icon: 'wave',
      tools: 'Gazebo, thermal & structural FEA, MATLAB, LabVIEW, Python (NumPy, SciPy)',
    },
    {
      name: 'Systems & GPU',
      category: 'Software & AI',
      icon: 'terminal',
      tools: 'Linux, Docker, systemd, Bash, Git, FastAPI, C++, NVIDIA Jetson',
    },
    {
      name: 'Fabrication & Prototyping',
      category: 'Mechanical Design',
      icon: 'wrench',
      tools: 'FDM/SLA printing, silicone molding, laser cutting, design for 5-axis CNC, fixturing, force/vibration/thermal test benches',
    },
    {
      name: 'Controls & Actuation',
      category: 'Manipulation',
      icon: 'sliders',
      tools: 'PID, impedance control, visual servoing, closed-loop power control, servo and gearmotor actuation',
    },
  ],

  /* Grouped by category family; the order here is the display order. */
  tech: [
    { name: 'ROS 2', category: 'Autonomy & Navigation' },
    { name: 'PX4', category: 'Autonomy & Navigation' },
    { name: 'slam_toolbox', category: 'Autonomy & Navigation' },
    { name: 'MoveIt 2', category: 'Manipulation' },
    { name: 'Dynamixel', category: 'Manipulation' },
    { name: 'PyTorch', category: 'Perception' },
    { name: 'OpenCV', category: 'Perception' },
    { name: 'YOLO', category: 'Perception' },
    { name: 'RealSense', category: 'Perception' },
    { name: 'SolidWorks', category: 'Mechanical Design' },
    { name: 'Onshape', category: 'Mechanical Design' },
    { name: 'CadQuery', category: 'Mechanical Design' },
    { name: 'Arduino', category: 'Mechanical Design' },
    { name: 'Raspberry Pi', category: 'Mechanical Design' },
    { name: 'Python', category: 'Software & AI' },
    { name: 'C++', category: 'Software & AI' },
    { name: 'Gazebo', category: 'Software & AI' },
    { name: 'Docker', category: 'Software & AI' },
    { name: 'Linux', category: 'Software & AI' },
    { name: 'LabVIEW', category: 'Software & AI' },
  ],

  publications: [],
};

/** Every unique tag across projects, in first-seen order (used by the index filter). */
export const allTags = (): string[] => {
  const seen = new Set<string>();
  for (const p of site.projects) for (const t of p.tags) seen.add(t);
  return [...seen];
};

/**
 * The project's code link, if it has one: its first `github` link, labelled
 * "Code on GitHub" (own repo) or "Team repo on GitHub" (team-owned) in the
 * data above. Projects without a repo (VitreaClear) return undefined and show nothing.
 */
export const repoLink = (p: Project): Link | undefined => p.links.find((l) => l.kind === 'github');

/** Project links with the repo first (project page LINKS row). */
export const orderedLinks = (p: Project): Link[] => [...p.links].sort((a, b) => Number(b.kind === 'github') - Number(a.kind === 'github'));

/** Results with every takeaway blank filled; unfilled takeaways (containing `___`) stay hidden. */
export const publishedResults = (p: Project): string[] => p.results.filter((r) => !r.includes('___'));

export const featuredProjects = (): Project[] => {
  const featured = site.projects.filter((p) => p.featured);
  return featured.length ? featured : site.projects.slice(0, 1);
};
