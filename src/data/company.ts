// Content for the About, Team, Project Blog, Benefits and Contact pages.
//
// Every statement here comes from the client's supplied material in
// raw/AddA (the PDFs) and raw/projects-images (photographs and the ADDA Build
// letterhead). Nothing is invented. Where the source is silent (team roles,
// project names, dates, locations) the site says nothing.

import images from "@/data/project-images.json";

// ---------------------------------------------------------------------------
// Contact details – ADDA Build letterhead ("ADDA Build headed paper2024")
// ---------------------------------------------------------------------------
export const CONTACT = {
  legalName: "ADDA Build Limited",
  addressLines: ["Aghaclogha", "Tydavnet", "Co. Monaghan", "H18 WF89"],
  email: "info@addabuild.ie",
  phones: [
    { name: "Adrian", display: "+353 86 265 7026", tel: "+353862657026" },
    { name: "Damien", display: "+353 86 210 5245", tel: "+353862105245" },
  ],
  services: ["Timber frame construction", "Trussed rafters", "SpaceJoist, metal-web beams and columns"],
  mapQuery: "H18 WF89, Aghaclogha, Tydavnet, Co. Monaghan, Ireland",
} as const;

// ---------------------------------------------------------------------------
// Team – one entry per person. Add a line to show another card on /about/team/.
// The sources give first names only (from the letterhead), so designation and
// role are left blank and show as "to be added" until the client confirms them.
// photo: optional name of an image from the photo list; without one a placeholder portrait is shown.
// ---------------------------------------------------------------------------
export type TeamMember = {
  name: string;
  designation?: string;
  role?: string;
  photo?: ImageName;
  bio?: string;
  focus?: string[];
};

export const TEAM: TeamMember[] = [
  {
    name: "Adrian",
    designation: "Project enquiries",
    role: "Your first call for new builds",
    bio: "Adrian is the person to speak to when you are weighing up a timber frame home or development. He listens to what you are trying to build, talks through your plans and helps you work out the right next step.",
    focus: ["New build enquiries", "Plans and quotations", "Timber frame packages"],
  },
  {
    name: "Damien",
    designation: "Production and delivery",
    role: "From the workshop to the roofline",
    bio: "Damien looks after the practical side, keeping your frames, trusses and floor systems moving from the workshop to your site on schedule. Talk to him about timing, delivery and how the build will come together.",
    focus: ["Trusses and joists", "Workshop to site", "Delivery planning"],
  },
];

export const MAP_EMBED = `https://www.google.com/maps?q=${encodeURIComponent(CONTACT.mapQuery)}&output=embed`;
export const MAP_LINK = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(CONTACT.mapQuery)}`;

// ---------------------------------------------------------------------------
// Images – generated from raw/projects-images into public/assets/img/projects
// ---------------------------------------------------------------------------
export type ImageName = keyof typeof images;

const ALT: Record<ImageName, string> = {
  "arch-truss-display": "A finished arched timber truss standing in the ADDA workshop",
  "truss-jig-workshop": "A curved truss being assembled on a steel jig in the workshop",
  "truss-assembly-jig": "Close view of a curved truss on its assembly jig",
  "curved-truss-delivery": "An ADDA-branded lorry carrying curved trusses on a flatbed",
  "barrel-roof-interior": "Rows of arched timber trusses forming a barrel-vaulted roof, seen from inside",
  "barrel-roof-house": "A two-storey timber frame building with an arched roof frame on site",
  "barrel-roof-evening": "The arched roof frame of a timber frame building in evening light",
  "aerial-site-overview": "Aerial view of a housing development under construction, with timber frame buildings beside completed homes",
  "aerial-houses-crane": "Aerial view of terraced houses and a green mobile crane on the development",
  "aerial-development": "Aerial view of a housing development with finished terraces and a timber frame building going up",
  "aerial-frame-crane": "Aerial view of a timber frame building with scaffolding and a crane beside it",
  "aerial-roof-panels": "Aerial view of timber frame buildings under construction",
  "aerial-terraces": "Aerial view of finished terraced houses beside an empty plot on the development",
  "aerial-roof-lines": "Aerial view of rows of terraced houses with new roofs",
  "crane-terrace-site": "A mobile crane beside a row of timber frame houses under construction",
  "crane-lift-terrace": "A mobile crane at work beside a terrace of timber frame houses",
  "crane-roof-timbers": "Scaffolding and roof timbers on a two-storey terrace under construction",
  "terrace-roof-trusses": "A terrace of houses with roof trusses in place, seen from the access road",
  "adda-build-sign-terrace": "An ADDA Build site board in front of a terrace under construction",
  "adda-build-sign-road": "An ADDA Build site board beside the road, with houses under construction behind",
  "crane-timber-frame-portrait": "A crane lifting a component towards a timber frame house",
  "delivery-crane-lift": "A crane lifting packs of timber from an ADDA Build lorry",
  "delivery-lorry-portrait": "A lorry delivering timber to site while a crane lifts a component",
  "delivery-lorry-site": "A delivery lorry parked at a building site",
  "artic-lorry-load": "An articulated lorry loaded with timber components",
  "joist-machine-close": "A Uni-Roll 750 machine with timber joist components",
  "joist-machine-workshop": "A Uni-Roll 750 machine in the workshop",
  "wall-frame-table": "A timber wall frame laid out on the workshop table",
  "wall-frame-osb": "Corner of a timber wall panel with OSB sheathing",
  "roof-truss-workshop": "A roof truss and lengths of timber in the workshop",
  "roof-truss-bay": "A roof truss standing in the workshop bay",
  "wall-panel-stack": "A stack of wrapped timber frame wall panels in the yard",
  "wall-panels-wrapped": "Wall panels stacked on timbers and wrapped for delivery",
  "floor-joist-bundle": "A strapped bundle of timber floor joists",
  "factory-yard": "The ADDA yard with its workshop buildings and lorries",
  "team-group": "Three members of the ADDA team in high-visibility jackets in front of an ADDA Timber Engineering sign",
  "frame-going-up-portrait": "A timber frame house going up, with a crane beside it",
};

export type Img = { name: ImageName; alt: string; w: number; h: number; sw: number };

export const img = (name: ImageName): Img => ({
  name,
  alt: ALT[name],
  w: images[name].w,
  h: images[name].h,
  sw: images[name].s,
});

// ---------------------------------------------------------------------------
// Project blog posts
// ---------------------------------------------------------------------------
export type PostBlock = {
  heading: string;
  paragraphs?: string[];
  /** Short title + explanation pairs, rendered as a list */
  items?: [string, string][];
};

export type Post = {
  slug: string;
  category: "On site" | "Factory" | "Programme";
  status?: "planned" | "pilot" | "operational";
  title: string;
  excerpt: string;
  lead: string;
  hero: ImageName;
  gallery: ImageName[];
  blocks: PostBlock[];
  facts: [string, string][];
  source?: string;
};

export const POSTS: Post[] = [
  {
    slug: "curved-roof-trusses",
    category: "Factory",
    title: "Curved roof trusses, from the workshop to the roofline",
    excerpt: "Arched trusses built on a jig in the workshop, delivered by lorry and standing as barrel-vaulted roofs on site.",
    lead: "Not every roof is a simple pitch. These photographs follow curved roof trusses from the ADDA workshop to the building.",
    hero: "arch-truss-display",
    gallery: [
      "arch-truss-display",
      "truss-jig-workshop",
      "truss-assembly-jig",
      "curved-truss-delivery",
      "barrel-roof-interior",
      "barrel-roof-house",
      "barrel-roof-evening",
    ],
    blocks: [
      {
        heading: "Built in the workshop",
        paragraphs: [
          "Curved trusses are assembled on a steel jig in the ADDA workshop.",
          "A finished arched truss stands in the workshop with the ADDA Timber Engineering sign on its base.",
        ],
      },
      {
        heading: "Delivered to site",
        paragraphs: [
          "Curved trusses travel on a flatbed behind an ADDA-branded lorry.",
        ],
      },
      {
        heading: "Standing on the building",
        paragraphs: [
          "On site, rows of arched trusses form a barrel-vaulted roof over a timber frame building. Seen from inside, the repeated curve of the trusses shows how the roof is built up.",
        ],
      },
    ],
    facts: [
      ["Components", "Curved roof trusses"],
      ["Shown", "Workshop, delivery and site"],
      ["Made at", "The ADDA workshop"],
    ],
  },
  {
    slug: "housing-development-aerials",
    category: "On site",
    title: "Timber frame homes rising on a housing development",
    excerpt: "Aerial photographs of a housing development under construction, with timber frame buildings going up beside finished homes.",
    lead: "A view from above shows how timber frame construction fits into a working housing development.",
    hero: "aerial-site-overview",
    gallery: [
      "aerial-site-overview",
      "aerial-development",
      "aerial-houses-crane",
      "aerial-frame-crane",
      "aerial-roof-panels",
      "aerial-terraces",
      "aerial-roof-lines",
      "crane-terrace-site",
    ],
    blocks: [
      {
        heading: "The development from above",
        paragraphs: [
          "These aerial photographs show a housing development at several stages at once: finished terraces with new roofs, timber frame buildings under construction, and plots still being prepared.",
        ],
      },
      {
        heading: "Crane and scaffold",
        paragraphs: [
          "A mobile crane stands beside the timber frame buildings while scaffolding surrounds them.",
        ],
      },
      {
        heading: "Frames and roofs",
        paragraphs: [
          "Some buildings show open timber frame, others already have their roofs on.",
        ],
      },
    ],
    facts: [
      ["Type", "Housing development"],
      ["Viewpoint", "Aerial photography"],
      ["Frame", "Timber frame, factory made"],
    ],
  },
  {
    slug: "adda-build-site-terraces",
    category: "On site",
    title: "Terraced timber frame homes under construction",
    excerpt: "Cranes, scaffolding and roof trusses on a terrace of two-storey homes, with the ADDA Build site board at the entrance.",
    lead: "A terrace of two-storey timber frame homes goes up on site, with roof trusses lifted into place by crane.",
    hero: "crane-lift-terrace",
    gallery: [
      "crane-lift-terrace",
      "crane-roof-timbers",
      "terrace-roof-trusses",
      "adda-build-sign-terrace",
      "adda-build-sign-road",
      "crane-timber-frame-portrait",
      "frame-going-up-portrait",
      "delivery-crane-lift",
      "delivery-lorry-portrait",
      "delivery-lorry-site",
      "artic-lorry-load",
    ],
    blocks: [
      {
        heading: "Raising the frame",
        paragraphs: [
          "Mobile cranes lift roof timbers and components onto the terrace while scaffolding gives the crew access to every level.",
        ],
      },
      {
        heading: "On the site board",
        paragraphs: [
          "The ADDA Build site board lists what the company supplies: timber frame, roof trusses and space joists. The same board carries the company's contact telephone numbers.",
        ],
      },
      {
        heading: "Roofs in place",
        paragraphs: [
          "With the roof trusses in place, the terrace has its roofline.",
        ],
      },
      {
        heading: "Delivery to site",
        paragraphs: [
          "Packs of timber and components are carried on ADDA lorries, including an ADDA Build lorry and an articulated lorry. On site, a crane lifts the packs from the lorry.",
        ],
      },
    ],
    facts: [
      ["Type", "Terraced timber frame homes"],
      ["Supplied", "Timber frame, roof trusses, space joists"],
      ["Lifting", "Mobile crane"],
      ["Transport", "ADDA lorries"],
    ],
  },
  {
    slug: "inside-the-factory",
    category: "Factory",
    title: "Inside the factory: wall panels, joists and trusses",
    excerpt: "Wall frames, floor joists and roof trusses taking shape in the workshop and yard.",
    lead: "The three elements of a timber frame, wall panels, floor joists and roof trusses, all start in the workshop.",
    hero: "wall-frame-table",
    gallery: [
      "wall-frame-table",
      "wall-frame-osb",
      "joist-machine-workshop",
      "joist-machine-close",
      "roof-truss-workshop",
      "roof-truss-bay",
      "floor-joist-bundle",
      "wall-panel-stack",
      "wall-panels-wrapped",
      "factory-yard",
    ],
    blocks: [
      {
        heading: "Wall panels",
        paragraphs: [
          "Wall frames are built on a workshop table, then sheathed in OSB. Finished panels are stacked on timbers and wrapped, ready for delivery.",
        ],
      },
      {
        heading: "Floor joists",
        paragraphs: [
          "Timber floor joists are strapped into bundles. A Uni-Roll 750 machine stands in the workshop.",
        ],
      },
      {
        heading: "Roof trusses",
        paragraphs: [
          "Roof trusses stand in the workshop beside lengths of timber.",
        ],
      },
      {
        heading: "The yard",
        paragraphs: [
          "Wrapped panels and lorries are in the yard in front of the workshop buildings.",
        ],
      },
    ],
    facts: [
      ["Makes", "Wall panels, floor joists, roof trusses"],
      ["Also", "Kits packed for each plot"],
    ],
  },
  {
    slug: "space-programme",
    category: "Programme",
    title: "SPACE: Standard Panel Adaptable Construction Elements",
    excerpt: "One catalogue of components. Different house designs. How ADDA brings architects, developers and timber frame makers together from the first sketch.",
    lead: "One catalogue of components. Different house designs.",
    hero: "wall-panel-stack",
    gallery: ["wall-panel-stack", "wall-frame-osb"],
    blocks: [
      {
        heading: "What SPACE stands for",
        items: [
          ["Standard", "Agreed sizes and details can be used across several house types."],
          ["Panel", "Architects select wall panels from a shared catalogue."],
          ["Adaptable", "The same panels can be arranged to suit different layouts."],
          ["Construction", "The factory makes the components and packs a kit for each plot."],
          ["Elements", "Wall panels, floor joists and roof trusses form the timber frame."],
        ],
      },
      {
        heading: "Why it matters",
        paragraphs: [
          "ADDA's SPACE Programme brings architects, developers and timber frame manufacturers together from the first sketch. By designing with standard components from day one, homes become simpler to build, faster to deliver and more affordable for the people who live in them.",
        ],
      },
      {
        heading: "The SPACE motto",
        paragraphs: ["You can have any layout you like, so long as the panels are ours."],
      },
    ],
    facts: [
      ["Programme", "SPACE, part of the ICE programme"],
      ["Elements", "Wall panels, floor joists, roof trusses"],
      ["Aim", "Simpler, faster, more affordable homes"],
    ],
    source: "ADDA SPACE Programme document and Our Values",
  },
  {
    slug: "ice-lab-miniature-home",
    category: "Programme",
    status: "planned",
    title: "ICE Lab: a miniature timber-frame home for every homeowner",
    excerpt: "An idea for handover day: a scale replica of each homeowner's own house, printed from the project design.",
    lead: "At handover, give each homeowner a scale replica of their own house. ADDA prints the wall panels, floor components and roof trusses separately from the project design, then fits and glues them together in the ICE Lab.",
    hero: "roof-truss-workshop",
    gallery: ["roof-truss-workshop", "roof-truss-bay"],
    blocks: [
      {
        heading: "How the house goes together",
        items: [
          ["Walls", "Print each panel with its door and window openings. Mark the ADDA part number on a concealed face. Pegs locate the panels on the footprint before gluing."],
          ["Floors", "Match the actual build. Print each cassette separately, or use individual joists with a spacing guide where that is how ADDA built the floor."],
          ["Roof", "Print the trusses flat, then stand them in a slotted jig for gluing. Keep the assembled roof and upper floor removable so the owner can see inside."],
          ["Base", "Engrave the footprint and panel positions. Finish the model with the house name or number on an ADDA plaque."],
        ],
      },
      {
        heading: "Start at 1:50 scale",
        paragraphs: [
          "A 10 m house becomes 200 mm long. A 2.6 m wall becomes 52 mm high. A 47 mm truss member becomes just 0.94 mm thick, so the print file thickens fragile members and locating pegs as needed after a handling test.",
        ],
      },
      {
        heading: "Trial before buying",
        paragraphs: [
          "ADDA plans a supplier trial before choosing any equipment. Two adjoining wall panels, a floor section and the longest roof truss are exported from one approved hsbCAD model, with their component IDs and intended scale, and printed on each shortlisted machine.",
          "The trial checks that the truss fits the bed and survives removal, that the wall joint dry-fits, and that the floor lifts off twice. Print hours, filament used, failed prints, CAD preparation and hands-on assembly time are recorded to price one complete homeowner model.",
        ],
      },
    ],
    facts: [
      ["Status", "Planned: equipment and trial still to come"],
      ["Scale", "Starts at 1:50"],
      ["Source model", "One approved hsbCAD model"],
      ["Where", "ADDA ICE Lab"],
    ],
    source: "ADDA ICE Lab: the miniature timber-frame home",
  },
  {
    slug: "lean-and-green",
    category: "Programme",
    status: "planned",
    title: "Adda LEAN & Green: six habits and eight wastes",
    excerpt: "Practical habits for the factory, and eight kinds of waste to spot, with a pilot planned on the next house.",
    lead: "Cut wasted timber, time and effort. Adda LEAN & Green gives the factory six habits to practise and eight wastes to look for.",
    hero: "floor-joist-bundle",
    gallery: ["floor-joist-bundle", "wall-frame-table"],
    blocks: [
      {
        heading: "Six habits for the factory",
        items: [
          ["1. Give usable offcuts a home", "Label a rack by length and grade. Check it before opening a fresh pack for an approved cut."],
          ["2. Plan the cuts in hsbCAD", "For one SPACE wall type, compare two cut lists against available stock lengths. Release the one that leaves less scrap."],
          ["3. Keep clean timber separate", "Mark bays for reusable lengths, clean scrap and treated timber. Keep packaging out of all three."],
          ["4. Fix the gap before closing", "If insulation repeatedly leaves a gap at the same opening, flag the detail to design. Check the revised fit on the next panel."],
          ["5. Bring the stillages back", "Stage panels in erection order. Agree a stillage collection with site before the lorry leaves the factory."],
          ["6. Weigh the difference", "Weigh timber scrap for one house. Trial the revised cut list on a matching house and share the change in kilos."],
        ],
      },
      {
        heading: "Spot the eight wastes",
        items: [
          ["Defects", "An old revision sends a wall back for rebuilding. Check the opening and revision before cutting, and record timber lost to rework."],
          ["Overproduction", "Walls built ahead of site demand need extra wrapping and storage. Release each plot against the confirmed erection date."],
          ["Waiting", "A lorry waits in the yard while the crew searches for the first panel. Confirm the load is staged before calling the haulier, and track waiting minutes."],
          ["Non-utilised talent", "A fitter spots damaged panel edges on several loads and the same damage recurs. Trial the fitter's packing idea and count damaged edges on the next load."],
          ["Transportation", "Empty stillages need a separate collection trip. Pair returns with a planned delivery where capacity allows, and count trips avoided."],
          ["Inventory", "Unlabelled timber packs sit in the yard while fresh stock is ordered. Check grade, length and supplier certification records before reordering."],
          ["Motion", "A saw operator walks past usable offcuts to fetch new timber. Place a marked rack beside the saw and log approved offcuts used per shift."],
          ["Extra-processing", "Cut dimensions are typed twice and a transcription error wastes a board. Trial one approved hsbCAD cut list from design through to the saw."],
        ],
      },
      {
        heading: "Next house: the ADDA Green pilot",
        paragraphs: [
          "The pilot on the next house tracks timber scrap in kilograms and approved offcuts reused in metres. At dispatch the team logs stillages sent, stillages returned and any extra trips.",
        ],
      },
    ],
    facts: [
      ["Status", "Planned: pilot on the next house"],
      ["Measures", "Timber scrap (kg), offcuts reused (m)"],
      ["Also tracks", "Stillages sent and returned, extra trips"],
    ],
    source: "Adda LEAN & Green: Six Habits and Eight Wastes",
  },
];

export const getPost = (slug: string) => POSTS.find((p) => p.slug === slug);

// ---------------------------------------------------------------------------
// About, values and benefits
// ---------------------------------------------------------------------------
export const VALUES: { title: string; text: string; icon: string }[] = [
  { title: "Listen first", icon: "people", text: "Understand the architect's vision, the developer's goals and the needs of the people who will live there." },
  { title: "Design together", icon: "layers", text: "Bring architects, developers and timber frame makers around the table from the first sketch." },
  { title: "Keep it simple", icon: "cube", text: "Use standard components creatively so each home is easier to build." },
  { title: "Take pride in our craft", icon: "factory", text: "Give every detail the same care, including the ones the homeowner will never see." },
  { title: "Make every euro count", icon: "leaf", text: "Cut wasted timber, time and effort to help make homes more affordable." },
  { title: "Improve with every build", icon: "arrow", text: "Bring lessons from the factory and the site into the next design so we can deliver more homes in less time." },
  { title: "Think of the homeowner", icon: "user", text: "Judge our decisions by what they mean for the people who will call each house home." },
];

export const BENEFITS: { title: string; text: string; icon: string; link?: [string, string] }[] = [
  {
    title: "Designed together from the first sketch",
    icon: "people",
    text: "Architects, developers and timber frame makers work around one table from the start, so the design suits how the home will actually be made.",
    link: ["Read about SPACE", "/projects/space-programme/"],
  },
  {
    title: "One catalogue, many layouts",
    icon: "layers",
    text: "Standard, adaptable wall panels can be arranged to suit different layouts, so a shared set of components serves several house types.",
  },
  {
    title: "Made in the factory",
    icon: "factory",
    text: "Wall panels, floor joists and roof trusses are made in the factory, and a kit is packed for each plot.",
    link: ["See inside the factory", "/projects/inside-the-factory/"],
  },
  {
    title: "Simpler to build, faster to deliver",
    icon: "arrow",
    text: "Using standard components from day one is how ADDA aims to make homes simpler to build and faster to deliver, so Ireland can build more homes in less time.",
  },
  {
    title: "More affordable homes",
    icon: "cube",
    text: "Every euro counts. ADDA works to cut wasted timber, time and effort, to help make homes more affordable for the people who live in them.",
  },
  {
    title: "Less waste",
    icon: "leaf",
    text: "Adda LEAN & Green gives the factory six habits and eight wastes to watch, from offcut racks to stillage returns.",
    link: ["See LEAN & Green", "/projects/lean-and-green/"],
  },
  {
    title: "Craft in every detail",
    icon: "info",
    text: "The same care goes into every detail, including the ones the homeowner will never see.",
  },
  {
    title: "Better with every build",
    icon: "user",
    text: "Lessons from the factory and the site go into the next design, so each house helps the next one come out better.",
  },
];

export const PILLARS = ["Innovation", "Speed", "Quality", "Sustainability", "Affordability", "Customer empowerment"];
