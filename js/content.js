/* =====================================================================
   PORTFOLIO CONTENT
   This is the only file you need to edit to personalise the website.

   HOW TO EDIT
   - Change the text between the "quotes". Keep the quotes and the commas.
   - Need a " inside your text? Write it as \"
   - **Double stars** around words make them bold and underlined in
     About, and bold everywhere else.
   - Pictures: put the file in the "images" folder, then change the file
     name here, e.g. "images/profile.svg" -> "images/me.jpg"
   - Add an item: copy a whole { ... }, block and paste it below.
     Remove an item: delete its whole { ... }, block.
   - Save this file, then refresh the page in your browser.
   ===================================================================== */

const CONTENT = {

  /* ---------- 1. HERO ---------- */
  hero: {
    name: "Aira Joy Dela Cruz",   // full name: browser tab
    greetingName: "Aira!",        // shown after "Hi, I'm"
    title: "Aspiring UI/UX Designer.",
    description:
      "I enjoy creating clean, intuitive, and user-friendly designs that make digital experiences simple and enjoyable. I'm passionate about turning ideas into meaningful designs through wireframing, prototyping, and thoughtful user experiences.",

    // Small stack of photos beside your name. Visitors can flip through them.
    // Square pictures look best. Use 3 to 5.
    photos: [
      "images/photo-1.jpg",
      "images/photo-2.jpg",
      "images/photo-3.jpg",
      "images/photo-4.jpg",
      "images/photo-5.jpg",
    ],
  },

  /* ---------- HANGING ID BADGE (your profile picture) ---------- */
  badge: {
    photo: "images/profile.jpg",
    greeting: "Hello!",
    name: "I'm Aira",
    strapText: "aira dela cruz",
  },

  /* ---------- 2. ABOUT ME ---------- */
  about: {
    paragraphs: [
      "I'm a **fourth-year Bachelor of Science in Information Technology student** with an interest in **UI/UX design and web development**. I enjoy exploring how design and technology work together to create digital experiences that are simple, useful, and user-friendly.",
      "My interest in UI/UX design grew through working on academic projects, where I discovered my passion for designing interfaces, creating wireframes, and building prototypes using **Figma**. I'm continuously learning and improving my skills, with the goal of **becoming a UI/UX Designer** who creates meaningful and enjoyable digital experiences.",
    ],
    // Optional extra picture. Leave as "" to hide it.
    photo: "",
  },

  /* ---------- 3. EXPERIENCE ----------
     Work, internships, organisations or other activities.
     "details" opens when a visitor clicks the row. */
  experience: [
    {
      logo: "images/logo.svg",
      place: "Company or organization",
      role: "Your role or position",
      date: "Start – End",
      details:
        "Describe what you did here. Mention your main responsibilities, the tools you used, and one result you are proud of.",
    },
    {
      logo: "images/logo.svg",
      place: "Internship or activity",
      role: "Your role or position",
      date: "Start – End",
      details:
        "Describe what you did here. Mention your main responsibilities, the tools you used, and one result you are proud of.",
    },
  ],

  /* ---------- EDUCATION ---------- */
  education: [
    {
      logo: "images/logo-pup.png",
      place: "Polytechnic University of the Philippines - Santa Maria Campus",
      role: "Bachelor of Science in Information Technology",
      date: "2023 – Present",
      details:
        "Add your specialization, relevant subjects, awards, or organizations here.",
    },
    {
      logo: "images/logo-shekinah.png",
      place: "Grace of Shekinah School",
      role: "STEM",
      date: "2022 – 2023",
      details:
        "Add your specialization, relevant subjects, awards, or organizations here.",
    },
  ],

  /* ---------- 4. SKILLS ---------- */
  skills: [
    {
      group: "Technical skills",
      items: ["UI/UX Design", "Wireframing", "Prototyping", "User Interface Design", "User-Centered Design", "Layout Design", "Basic Front-End Development", "Software Testing"],
    },
    {
      group: "Tools and technologies",
      items: ["Figma", "Visual Studio Code", "HTML", "CSS", "PHP", "React"],
    },
  ],

  /* ---------- 5. PROJECTS ----------
     "category" decides which tab a project appears in. Tabs are made
     automatically: use a new category name and a new tab appears.
     "website" and "source" are optional links. Fill them in and buttons
     appear inside the project details window. Leave as "" to hide them. */
  projectsHeading: "Check out my latest work",
  projectsIntro:
    "A short introduction to your projects goes here. Say what kind of work visitors will find below.",
  projects: [
    {
      category: "Development",
      title: "Project title one",
      date: "Year",
      image: "images/project-1.svg",
      summary: "A short description of the project. Say what it is and who it is for.",
      details:
        "The full project description goes here. Explain the problem, what you built, and what you learned from it.",
      highlights: ["Key feature or result", "Key feature or result", "Your role in the project"],
      tags: ["Tag one", "Tag two", "Tag three"],
      website: "",
      source: "",
    },
    {
      category: "Development",
      title: "Project title two",
      date: "Year",
      image: "images/project-2.svg",
      summary: "A short description of the project. Say what it is and who it is for.",
      details:
        "The full project description goes here. Explain the problem, what you built, and what you learned from it.",
      highlights: ["Key feature or result", "Key feature or result", "Your role in the project"],
      tags: ["Tag one", "Tag two", "Tag three"],
      website: "",
      source: "",
    },
    {
      category: "Development",
      title: "Project title three",
      date: "Year",
      image: "images/project-3.svg",
      summary: "A short description of the project. Say what it is and who it is for.",
      details:
        "The full project description goes here. Explain the problem, what you built, and what you learned from it.",
      highlights: ["Key feature or result", "Key feature or result", "Your role in the project"],
      tags: ["Tag one", "Tag two"],
      website: "",
      source: "",
    },
    {
      category: "Development",
      title: "Project title four",
      date: "Year",
      image: "images/project-4.svg",
      summary: "A short description of the project. Say what it is and who it is for.",
      details:
        "The full project description goes here. Explain the problem, what you built, and what you learned from it.",
      highlights: ["Key feature or result", "Key feature or result", "Your role in the project"],
      tags: ["Tag one", "Tag two"],
      website: "",
      source: "",
    },
    {
      category: "Design",
      title: "Project title five",
      date: "Year",
      image: "images/project-3.svg",
      summary: "A short description of the project. Say what it is and who it is for.",
      details:
        "The full project description goes here. Explain the problem, what you built, and what you learned from it.",
      highlights: ["Key feature or result", "Key feature or result", "Your role in the project"],
      tags: ["Tag one", "Tag two", "Tag three"],
      website: "",
      source: "",
    },
    {
      category: "Design",
      title: "Project title six",
      date: "Year",
      image: "images/project-1.svg",
      summary: "A short description of the project. Say what it is and who it is for.",
      details:
        "The full project description goes here. Explain the problem, what you built, and what you learned from it.",
      highlights: ["Key feature or result", "Key feature or result", "Your role in the project"],
      tags: ["Tag one", "Tag two"],
      website: "",
      source: "",
    },
  ],

  /* ---------- 6. CONTACT ----------
     "icon" can be: github, linkedin, instagram, facebook, globe.
     Delete any account you do not want to show. */
  contact: {
    heading: "Get in touch",
    email: "airajoydelacruz10@gmail.com",
    socials: [
      { icon: "linkedin", name: "LinkedIn", username: "aira-joy-dela-cruz", url: "https://www.linkedin.com/in/aira-joy-dela-cruz-a1053340b/" },
      { icon: "github", name: "GitHub", username: "airajoydelacruz10-creator", url: "https://github.com/airajoydelacruz10-creator" },
      { icon: "instagram", name: "Instagram", username: "airadlcrzz", url: "https://www.instagram.com/airadlcrzz/" },
      { icon: "facebook", name: "Facebook", username: "airajoyldlcrz", url: "https://www.facebook.com/airajoyldlcrz" },
    ],
  },
};
