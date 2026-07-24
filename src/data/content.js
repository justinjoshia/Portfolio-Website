// ---------------------------------------------------------------
// All editable portfolio content lives here.
// Update these values with your own info.
// ---------------------------------------------------------------

export const profile = {
  name: "Justin Joshia",
  role: "Full-Stack Developer",
  rotatingRoles: ["Full-Stack Developer", "Mobile App Developer"],
  photo: "/profile-photo1.png",
  photos: ["/profile-photo1.png", "/profile-photo2.png"],
  institution: 'UPN "Veteran" Jakarta',
  focus: "Web & Mobile Development",
  tagline: "Building clean, functional web & mobile experiences.",
  description:
    'Undergraduate at UPN "Veteran" Jakarta, focused on turning ideas into working full-stack applications - from database to interface.',
  about: {
    lead: "I'm an Information Systems student who enjoys turning practical problems into structured, working software.",
    body: "My focus sits at the intersection of web and mobile development - building interfaces people can actually use, backed by logic that holds up. I've picked up most of what I know through coursework, a student study group, and personal projects built outside the classroom, always with an eye toward writing things properly rather than just making them work.",
  },
  social: {
    Email: "banjarnahorjustin@gmail.com",
    GitHub: "https://github.com/justinjoshia",
    Linkedin: "https://linkedin.com/in/justin-joshia-banjarnahor",
    CV: "",
  },
};

export const skills = [
  {
    group: "Web Development",
    items: ["HTML", "CSS", "JavaScript", "React", "Laravel"],
  },
  { group: "Mobile Development", items: ["Kotlin"] },
  {
    group: "Foundations",
    items: ["SQL / MySQL", "Object-Oriented Programming", "UI/UX Basics"],
  },
  { group: "Tools", items: ["Git / GitHub", "VS Code", "Android Studio"] },
];

const devicon = "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons";

export const techStacks = {
  web: {
    label: "Web Development",
    items: [
      { name: "HTML", icon: `${devicon}/html5/html5-original.svg` },
      { name: "CSS", icon: `${devicon}/css3/css3-original.svg` },
      {
        name: "JavaScript",
        icon: `${devicon}/javascript/javascript-original.svg`,
      },
      { name: "PHP", icon: `${devicon}/php/php-original.svg` },
      { name: "Laragon", icon: "/favicon.svg" },
      {
        name: "CodeIgniter 3",
        icon: `${devicon}/codeigniter/codeigniter-plain.svg`,
      },
      { name: "Laravel", icon: `${devicon}/laravel/laravel-original.svg` },
      { name: "Node.js", icon: `${devicon}/nodejs/nodejs-original.svg` },
      { name: "React", icon: `${devicon}/react/react-original.svg` },
      { name: "MySQL", icon: `${devicon}/mysql/mysql-original.svg` },
      { name: "XAMPP", icon: `${devicon}/apache/apache-original.svg` },
      {
        name: "PostgreSQL",
        icon: `${devicon}/postgresql/postgresql-original.svg`,
      },
      {
        name: "Tailwind CSS",
        icon: `${devicon}/tailwindcss/tailwindcss-original.svg`,
      },
      { name: "VS Code", icon: `${devicon}/vscode/vscode-original.svg` },
      { name: "Git", icon: `${devicon}/git/git-original.svg` },
      { name: "GitHub", icon: `${devicon}/github/github-original.svg` },
      { name: "Postman", icon: `${devicon}/postman/postman-original.svg` },
    ],
  },
  mobile: {
    label: "Mobile App Development",
    items: [
      {
        name: "Android Studio",
        icon: `${devicon}/androidstudio/androidstudio-original.svg`,
      },
      { name: "Kotlin", icon: `${devicon}/kotlin/kotlin-original.svg` },
      { name: "Java", icon: `${devicon}/java/java-original.svg` },
      { name: "XML", icon: `${devicon}/xml/xml-original.svg` },
      { name: "SQLite", icon: `${devicon}/sqlite/sqlite-original.svg` },
      { name: "Supabase", icon: `${devicon}/supabase/supabase-original.svg` },
      { name: "Git", icon: `${devicon}/git/git-original.svg` },
      { name: "GitHub", icon: `${devicon}/github/github-original.svg` },
    ],
  },
};

export const projects = [
  {
    title: "Artisan Crumb",
    category: "Web Development",
    year: "2025",
    description:
      "A web-based system built for a local bakery, enabling customers to browse the menu, place orders, and stay updated through news, while giving admins full control over menu and user management.",
    tags: ["Web Development", "Bakery System"],
    builtWith: [
      { name: "HTML", icon: `${devicon}/html5/html5-original.svg` },
      { name: "CSS", icon: `${devicon}/css3/css3-original.svg` },
      {
        name: "JavaScript",
        icon: `${devicon}/javascript/javascript-original.svg`,
      },
      {
        name: "CodeIgniter 3",
        icon: `${devicon}/codeigniter/codeigniter-plain.svg`,
      },
    ],
    url: "artisancrumb.app",
    repoUrl: "https://github.com/justinjoshia/Artisan_Crumb.git",
    preview: "bakery",
    image: "/artisan-crumb.png",
  },
  {
    title: "LayarSantai",
    category: "Web Development",
    year: "2025",
    description:
      "A movie streaming platform designed to make films easier to discover, watch, and save through a simple and engaging digital experience.",
    tags: ["Web Development", "Movie Platform"],
    builtWith: [
      {
        name: "CodeIgniter 3",
        icon: `${devicon}/codeigniter/codeigniter-plain.svg`,
      },
      { name: "React", icon: `${devicon}/react/react-original.svg` },
      {
        name: "JavaScript",
        icon: `${devicon}/javascript/javascript-original.svg`,
      },
      { name: "MySQL", icon: `${devicon}/mysql/mysql-original.svg` },
    ],
    url: "layarsantai.app",
    repoUrl: "https://github.com/justinjoshia/LayarSantai.git",
    image: "/layarsantai.png",
  },
  {
    title: "HydroSafe",
    category: "UI/UX Design",
    year: "2025",
    description:
      "A clean water information platform designed to make safe water sources easier to find, monitor, and manage through a more accessible and engaging digital experience.",
    tags: ["UI/UX Design", "Water Information"],
    builtWith: [{ name: "Figma", icon: `${devicon}/figma/figma-original.svg` }],
    url: "hydrosafe.app",
    repoUrl: "",
    image: "/hydrosafe.png",
  },
  {
    title: "Pathfinder Member Management",
    category: "Web Development",
    year: "2026",
    description:
      "A member and point management platform designed to make administrative tasks and progress tracking easier through a centralized digital system.",
    tags: ["Web Development", "Member Management"],
    builtWith: [
      { name: "Laravel", icon: `${devicon}/laravel/laravel-original.svg` },
      { name: "PHP", icon: `${devicon}/php/php-original.svg` },
      { name: "MySQL", icon: `${devicon}/mysql/mysql-original.svg` },
      { name: "Blade", icon: `${devicon}/laravel/laravel-original.svg` },
      {
        name: "Tailwind CSS",
        icon: `${devicon}/tailwindcss/tailwindcss-original.svg`,
      },
    ],
    url: "pathfinder.app",
    repoUrl: "https://github.com/justinjoshia/website-pathfinder.git",
    image: "/pathfinder.png",
  },
  {
    title: "Momentum",
    category: "Mobile App Development",
    year: "2026",
    description:
      "A minimalist productivity application designed to make daily time-tracking easier to log, manage, and analyze through a seamless and background-integrated digital experience.",
    tags: ["Mobile App Development", "Time Tracker"],
    builtWith: [
      { name: "Kotlin", icon: `${devicon}/kotlin/kotlin-original.svg` },
      {
        name: "Jetpack Compose",
        icon: `${devicon}/jetpackcompose/jetpackcompose-original.svg`,
      },
      { name: "Supabase", icon: `${devicon}/supabase/supabase-original.svg` },
    ],
    url: "momentum.app",
    repoUrl: "https://github.com/tasyanglc/time-tracker.git",
    image: "/momentum.png",
  },
];

export const experience = [
  {
    date: "Jan 2023 - Present",
    role: "Mentor",
    org: "Pathfinder Youth Program",
    image: "/pathfinder-org.png",
    desc: "Guided junior members in their personal development, facilitating group activities and providing ongoing feedback to help build confidence, communication, and teamwork skills.",
  },
  {
    date: "Feb 2026 - Present",
    role: "Active Member",
    org: "KSM Multimedia - Web Development Division",
    image: "/ksm-multimedia.png",
    desc: "Took part in weekly sessions to learn full-stack web development, from front-end to back-end, and collaborated with peers to design, build, and deliver a final group web project.",
  },
];

export const navItems = [
  { id: "hero", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];
