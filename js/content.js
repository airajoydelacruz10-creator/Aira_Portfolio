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
    name: "Your Name",
    title: "Your professional title.",
    description:
      "A short description goes here. Use one or two sentences to say what you do and what you enjoy.",

    // Small stack of photos beside your name. Visitors can flip through them.
    // Square pictures look best. Use 3 to 5.
    photos: [
      "images/photo-1.svg",
      "images/photo-2.svg",
      "images/photo-3.svg",
      "images/photo-4.svg",
    ],
  },

  /* ---------- HANGING ID BADGE (your profile picture) ---------- */
  badge: {
    photo: "images/profile.svg",
    greeting: "Hello!",
    name: "I'm Your Name",
    strapText: "your name",
  },

  /* ---------- 2. ABOUT ME ---------- */
  about: {
    paragraphs: [
      "Your personal introduction goes here. Write two or three sentences about **who you are**, **what you are studying**, and **where you want to go next**.",
      "Your background and interests go here. Mention **how you got started**, **what you like working on**, and what you do outside of school.",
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
      logo: "images/logo.svg",
      place: "College or university",
      role: "Degree or program",
      date: "Start – End",
      details:
        "Add your specialization, relevant subjects, awards, or organizations here.",
    },
    {
      logo: "images/logo.svg",
      place: "Senior high school",
      role: "Strand or track",
      date: "Start – End",
      details:
        "Add your specialization, relevant subjects, awards, or organizations here.",
    },
  ],

  /* ---------- 4. SKILLS ---------- */
  skills: [
    {
      group: "Technical skills",
      items: ["Skill one", "Skill two", "Skill three", "Skill four", "Skill five", "Skill six", "Skill seven", "Skill eight"],
    },
    {
      group: "Tools and technologies",
      items: ["Tool one", "Tool two", "Tool three", "Tool four", "Tool five", "Tool six"],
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
     Until you add your own profile addresses, the links open each
     site's home page. Delete any account you do not use. */
  contact: {
    heading: "Get in touch",
    email: "your.email@example.com",
    socials: [
      { icon: "linkedin", name: "LinkedIn", username: "your-username", url: "https://www.linkedin.com/" },
      { icon: "github", name: "GitHub", username: "your-username", url: "https://github.com/" },
      { icon: "instagram", name: "Instagram", username: "your-username", url: "https://www.instagram.com/" },
    ],
  },
};
