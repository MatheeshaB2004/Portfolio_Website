import { Project, SkillCategory, EducationItem, Achievement } from './types';

export const PERSONAL_DETAILS = {
  name: "Matheesha Talagune",
  role: "Computer Science Undergraduate",
  tagline: "Aspiring software engineer seeking industry placement to improve problem solving, coding, and teamwork skills.",
  summary: "I am a driven Computer Science undergraduate with a solid foundation in software development and web technologies. I have hands-on experience with small full stack and academic group projects. I am motivated to learn, collaborate, and grow as a software engineer.",
  email: "matheesha.20240296@iit.ac.lk",
  phone: "+94 716435462",
  linkedin: "Matheesha-Talagune",
  github: "MatheeshaB2004",
  location: "Sri Lanka"
};

export const PROJECTS: Project[] = [
  {
    title: "Basic Student Record Management System",
    category: "Desktop Application",
    description: "A console-based Java application designed to manage student records efficiently using Object-Oriented Programming (OOP) principles.",
    technologies: ["Java", "OOP", "Console UI"]
  },
  {
    title: "Personal Portfolio Website",
    category: "Web Development",
    description: "A responsive static website showcasing my professional profile, built to demonstrate front-end development skills.",
    technologies: ["HTML", "CSS", "Responsive Design"]
  },
  {
    title: "Tourism Management Web App (Ayubowan Connect)",
    category: "Full Stack Web App",
    description: "A group project aimed at boosting local tourism. I focused on the UI/UX design and front-end implementation to ensure usability across devices.",
    role: "Front-end Designer and Developer",
    technologies: ["Next.js", "HTML", "CSS", "JavaScript"]
  }
];

export const SKILLS: SkillCategory[] = [
  {
    title: "Languages",
    skills: ["Python", "Java", "JavaScript", "SQL", "HTML", "CSS"]
  },
  {
    title: "Frameworks & Tools",
    skills: ["React.js", "Spring Boot", "Next.js", "Figma", "Git"]
  },
  {
    title: "Soft Skills",
    skills: ["Leadership", "Teamwork", "Adaptability", "Time Management", "Communication"]
  }
];

export const EDUCATION: EducationItem[] = [
  {
    degree: "BSc (Hons) Computer Science",
    institution: "Informatics Institute of Technology (IIT), affiliated with University of Westminster",
    year: "2024 – 2028",
    details: [
      "Currently pursuing 2nd Year",
      "Focusing on Software Development, Web Technologies, and Algorithms"
    ]
  },
  {
    degree: "Secondary Education",
    institution: "High School",
    year: "Completed",
    details: [
      "Completed GCE Advanced Level (A/L) Examinations",
      "Completed GCE Ordinary Level (O/L) Examinations"
    ]
  }
];

export const ACHIEVEMENTS: Achievement[] = [
  {
    title: "Academic Excellence",
    description: "Successfully completed GCE O/L and A/L examinations with commendable results."
  },
  {
    title: "Leadership & Sports",
    description: "Demonstrated strong leadership and teamwork skills through active participation in academic group projects and sports activities."
  }
];