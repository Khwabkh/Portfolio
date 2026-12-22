// ALL YOUR TEXT LIVES HERE. Edit this file to change the site.
// To add images to a project or job, put the file in the "public" folder and add
//   images: [{ src: "/my-photo.jpg", caption: "What this shows" }]
// to that item.

export const site = {
  name: "Khwab Kharb",
  field: "Chemical engineering",
  email: "khwabk@umich.edu",
  linkedin: "", // paste your LinkedIn URL here, or leave empty to hide the button
  school: "University of Michigan, Ann Arbor",
  about: [
    "My name is Khwab Kharb. I grew up in Thailand and speak English, Thai and Hindi. I’m currently a chemical engineering student at the University of Michigan, and I’m intrigued by the way chemicals interact with each other. That curiosity is what drives me to figure out why very small things behave the way they do.",
    "Right now I’m doing modeling research on how nanocrystals assemble themselves into clusters, which means a lot of Python and a lot of simulations. I’m also working with the UM Health design team and I’m part of the ChemE Car club team.",
    "Outside of work and engineering, I’m pretty sporty. I played basketball competitively in Thailand, I hit the gym, and I love hunting down restaurants with strange menus and dishes I can’t pronounce.",
  ],
  // Education timeline, shown top to bottom in this order.
  timeline: [
    {
      school: "Shrewsbury International School, Thailand",
      when: "Graduated June 2024",
      points: ["A-levels: Mathematics, Further Mathematics, Chemistry, Physics", "SAT: 1500"],
    },
    {
      school: "University of Washington, Seattle",
      when: "Sep 2024 – Jun 2026",
      points: ["B.S. Chemical Engineering", "Dean’s List 2025 and 2026"],
    },
    {
      school: "University of Michigan, Ann Arbor",
      when: "Aug 2026 – Dec 2028",
      points: ["B.S. Chemical Engineering"],
    },
  ],
  skills: [
    { title: "Programming and software", text: "Python, MATLAB, ChemCAD, AutoCAD, Onshape, SolidWorks" },
    { title: "Lab techniques", text: "Titration, chromatography, reaction operation" },
    { title: "Analysis", text: "Data analysis, process modeling, experimental design" },
    { title: "Equipment", text: "Pumps, gas tanks, heat exchangers, reactors, sensors" },
    { title: "Languages", text: "English, Hindi, Thai" },
    { title: "Also", text: "Stanford multivariable calculus course, MATLAB course, Duke of Edinburgh International Award (Bronze and Gold)" },
  ],
};

export const projects = [
  {
    id: "um-health",
    title: "UM Health team",
    blurb: "A two-semester Multidisciplinary Design Program team at Michigan, mentored by Prof. Nancy Love.",
    type: "Team project, MDP",
    year: "2027",
    paragraphs: [
      "I was selected for the UM Health team in the University of Michigan College of Engineering’s Multidisciplinary Design Program (MDP). MDP teams bring students from different majors together to work on a project with an outside sponsor, with a faculty mentor guiding the team. Mine is Prof. Nancy Love.",
      "The project runs across Winter and Fall 2027. I’ll be working with teammates outside my own field, so part of the challenge is learning to explain chemical engineering ideas to people from other disciplines and learning theirs in return.",
    ],
    bullets: [
      "Two-semester commitment covering Winter 2027 and Fall 2027.",
      "Weekly in-person meetings with the project sponsor, plus weekly team working time.",
      "Multidisciplinary team, with the expectation of working beyond my traditional area of study.",
    ],
  },
  {
    id: "chem-e-car",
    title: "ChemE Car",
    blurb: "Designing and testing the stopping mechanism for the University of Michigan chemical-powered car.",
    type: "Student team",
    year: "Aug 2026 – Present",
    paragraphs: [
      "ChemE Car is a student team that builds a small car powered and stopped by a chemical reaction. I’m on the stopping subteam, which is responsible for making the car halt at a precise distance.",
    ],
    bullets: [
      "Researching which stopping methods are the easiest to control and the most reliable.",
      "Running repeated tests while changing one variable at a time.",
      "Collecting and analyzing the test data to decide which design to carry forward.",
    ],
    extra: [
      {
        heading: "Current research: the chameleon reaction",
        paragraphs: [
          "My group is testing multiple reactions, and I am researching a specific one called the chameleon reaction. The reaction between glucose and potassium permanganate is a redox reaction in which permanganate is reduced in stages, and each stage shows up as a color change in the solution.",
          "Right now, we are working to reduce the time the reaction takes to reach yellow, so that we can find a curve we can use at competitions.",
        ],
        equationsHeading: "Relevant equations",
        equations: [
          { label: "Overall reaction, balanced", text: "3 C₆H₁₂O₆ + 2 KMnO₄ + NaOH → 2 KC₆H₁₁O₇ + NaC₆H₁₁O₇ + 2 MnO₂ + 2 H₂O" },
          { label: "Glucose is oxidized to gluconate", text: "C₆H₁₂O₆ + 3 OH⁻ → C₆H₁₁O₇⁻ + 2 H₂O + 2 e⁻" },
          { label: "Permanganate is reduced to manganate, Mn(VII) to Mn(VI)", text: "MnO₄⁻ + e⁻ → MnO₄²⁻" },
          { label: "Manganate is reduced to manganese dioxide, Mn(VI) to Mn(IV)", text: "MnO₄²⁻ + 2 H₂O + 2 e⁻ → MnO₂ + 4 OH⁻" },
          { label: "Color sequence", text: "Blue → Green → Yellow" },
        ],
        closing: "We would use sensors to make the car start at blue and stop at yellow.",
      },
    ],
  },
  {
    id: "snap-through",
    title: "Thermal decomposition of viscoelastic snap-through elements",
    blurb: "A 20-page independent research paper written through the Cambridge Centre of International Research.",
    type: "Research paper",
    year: "Oct 2023 – Feb 2024",
    paragraphs: [
      "Through the Cambridge Centre of International Research, I wrote a research paper on the question: what impact does thermal decomposition have on viscoelastic snap-through elements?",
      "It was my first full research project: finding sources, keeping track of them, building a model, and writing the results up in a structured paper.",
    ],
    bullets: [
      "Found, stored and cited the sources for the paper.",
      "Wrote 20 pages with an introduction, modelling, results, discussion, conclusion and bibliography.",
    ],
  },
];

export const experience = [
  {
    id: "nanocrystal-modeling",
    org: "Nanocrystal assembly research",
    role: "Student Researcher",
    dates: "Current",
    location: "",
    blurb: "Simulating how charged nanocrystals self-assemble into clusters, advised by Prof. Thomas Truskett.",
    paragraphs: [
      "Plasmonic nanocrystals respond to light differently depending on how they are arranged, and clusters of them (called metafluids) could give unusual optical properties. Building those clusters with e-beam lithography is slow and produces fixed structures. This theory and modeling project asks whether clusters can instead assemble on their own.",
      "The idea is to combine two competing forces: a short-range attraction that pulls nanocrystals together, and a long-range electrostatic repulsion from their charge that stops the clusters from growing without limit. This pairing is called short-range attraction, long-range repulsion (SALR). I work with my mentor Tsung-Lun Lee, and my advisor is Prof. Thomas Truskett.",
    ],
    intro: "During my time on this project, I have worked on the following:",
    bullets: [
      "Using molecular dynamics simulations, with interaction potentials from classical colloid theory, to predict the structures that SALR nanocrystals form.",
      "Studying how colloid diameter, colloid concentration, salt concentration, polymer concentration and polymer size change the assembled structure.",
      "Learning the basics of colloidal dynamics, assembly and thermodynamics.",
      "Writing Python for the simulations, and using GitHub for collaborative development.",
      "Analyzing and visualizing large datasets to interpret the results.",
    ],
  },
  {
    id: "mof-research",
    org: "MOF synthesis using supercritical CO₂",
    role: "Undergraduate Researcher, University of Washington",
    dates: "Sep 2025 – Jun 2026",
    location: "Seattle, WA",
    blurb: "Synthesized metal-organic frameworks (MOFs) using supercritical CO₂.",
    paragraphs: [
      "Metal-organic frameworks are crystalline materials built from metal ions linked by organic molecules. In this lab, I worked on making them with supercritical CO₂, which means running the reaction in a high-pressure reactor where carefully controlled temperature and pressure help the crystals grow.",
    ],
    intro: "During my time in the lab, I worked on the following:",
    bullets: [
      "Prepared the precursor solutions for each synthesis.",
      "Operated high-pressure reactors and controlled temperature and pressure to promote crystal growth.",
      "Recorded and analyzed the experimental data.",
    ],
    afterBullets: [
      "I ran these experiments either by myself or sometimes alongside my PhD mentor. There were times when the system would not reach the desired pressure or temperature, and we had to find solutions quickly. This developed my critical thinking.",
      "A couple of times, I was also assigned side projects. For example, once I had to use CAD to design a 3D box to hold one of our appliances and attach it to the wall, because we were running out of space in the fume hood.",
    ],
  },
  {
    id: "harley-davidson",
    org: "Harley-Davidson",
    role: "Engineer Intern",
    dates: "Jul – Aug 2024",
    location: "Rayong, Thailand",
    blurb: "Assisted in manufacturing critical motorcycle components.",
    paragraphs: [
      "I spent a summer as an engineering intern at Harley-Davidson’s plant in Rayong, Thailand, learning how motorcycle components move through a manufacturing process.",
    ],
    intro: "During the internship, I worked on the following:",
    bullets: [
      "Observed and assisted in the manufacturing of critical motorcycle components.",
      "Performed thorough risk assessments before executing projects, minimizing hazards and delays during implementation.",
      "Analyzed data and looked for patterns to increase efficiency and overall product performance.",
    ],
  },
  {
    id: "sankash",
    org: "Sankash",
    role: "Intern",
    dates: "Aug – Sep 2023",
    location: "Delhi, India",
    blurb: "Worked on a customer-facing website and customer research.",
    paragraphs: [
      "At Sankash, I worked on the product and customer side of the business, helping shape how customers experience the company’s new website and payment services.",
    ],
    intro: "During the internship, I worked on the following:",
    bullets: [
      "Assisted in the design and development of Sankash’s new customer-facing website.",
      "Conducted primary research on direct and indirect customers.",
      "Validated customer touch points to improve user experience.",
      "Supported Voice of Customer initiatives.",
      "Contributed to Product Requirements Documents (PRDs) for payment gateway services.",
    ],
  },
];
