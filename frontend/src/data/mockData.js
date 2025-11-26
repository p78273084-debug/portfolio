// Mock data for portfolio

export const personalInfo = {
  name: "Arpan Jain",
  title: "CSE Student @GLA University",
  headline: "Full-stack Developer || Python Developer || Java Developer",
  tagline: "Building scalable web applications with modern technologies",
  profileImage: "https://ui-avatars.com/api/?name=Arpan+Jain&size=400&background=06b6d4&color=fff&bold=true",
  resumeLink: "https://drive.google.com/uc?export=download&id=1qlM6o0UNrVfNpi_F32WFw4-xgbeFpN1t",
  email: "arpanjain@example.com",
  phone: "+91 XXXXX XXXXX",
  location: "Mathura, India",
  linkedin: "https://www.linkedin.com/in/arpan-jain-42386b2a7",
  github: "https://github.com/Arpan-jain001",
  bio: "Passionate Computer Science student with hands-on experience in full-stack development, cloud technologies, and open-source contributions. Completed 434+ cloud labs and earned Google Cloud Arcade Legend tier. Active contributor in GSSoC'25 and SSOC'4."
};

export const skills = [
  { name: "React.js", category: "Frontend", level: 90 },
  { name: "Node.js", category: "Backend", level: 85 },
  { name: "Python", category: "Backend", level: 88 },
  { name: "Java", category: "Backend", level: 82 },
  { name: "MongoDB", category: "Database", level: 85 },
  { name: "Express.js", category: "Backend", level: 87 },
  { name: "HTML5/CSS3", category: "Frontend", level: 95 },
  { name: "JavaScript", category: "Frontend", level: 90 },
  { name: "Tailwind CSS", category: "Frontend", level: 92 },
  { name: "Git/GitHub", category: "Tools", level: 88 },
  { name: "REST APIs", category: "Backend", level: 86 },
  { name: "Google Cloud", category: "Cloud", level: 85 },
];

export const experiences = [
  {
    id: 1,
    role: "Full Stack Developer Intern",
    company: "W3grads",
    period: "Jun 2025 - Jul 2025",
    description: "Completed JOVAC'25 Smart Full Stack Internship Program with GLA University. Gained hands-on experience in React.js, Node.js, Express.js, MongoDB, and built real-time AI-enhanced applications.",
    skills: ["React.js", "Node.js", "Express.js", "MongoDB", "REST APIs"]
  },
  {
    id: 2,
    role: "Web Developer Intern",
    company: "Zidio Development",
    period: "Jan 2025 - Mar 2025",
    description: "Worked on web development projects using modern frontend technologies and responsive design principles.",
    skills: ["HTML", "CSS", "JavaScript", "React.js"]
  },
  {
    id: 3,
    role: "Java Developer Intern",
    company: "CodSoft",
    period: "Jun 2024 - Jul 2024",
    description: "Enhanced Java programming skills through practical project development and implementation.",
    skills: ["Java", "OOP", "Data Structures"]
  },
  {
    id: 4,
    role: "Mentee",
    company: "W3grads",
    period: "Jun 2025 - Present",
    description: "Learning intensive full-stack web development covering frontend, backend, database management, and deployment.",
    skills: ["Full Stack", "Version Control", "API Integration"]
  }
];

export const projects = [
  {
    id: 1,
    title: "UrbanTales E-Commerce",
    description: "A full-featured supermarket e-commerce platform with user and seller functionalities. Complete shopping experience with cart, checkout, and order management.",
    image: "https://images.unsplash.com/photo-1557821552-17105176677c?w=800&q=80",
    technologies: ["React.js", "Node.js", "MongoDB", "Express.js", "Tailwind CSS"],
    liveLink: "https://urbantales.netlify.app/",
    githubLink: "https://github.com/Arpan-jain001",
    featured: true
  },
  {
    id: 2,
    title: "Quiz Application",
    description: "Interactive quiz application with multiple categories, timer functionality, and score tracking system. Built with vanilla JavaScript for optimal performance.",
    image: "https://images.unsplash.com/photo-1606326608606-aa0b62935f2b?w=800&q=80",
    technologies: ["HTML5", "CSS3", "JavaScript", "Local Storage"],
    liveLink: "https://arpan-jain001.github.io/special_quiz_session/",
    githubLink: "https://github.com/Arpan-jain001/special_quiz_session",
    featured: true
  },
  {
    id: 3,
    title: "Weather App with React",
    description: "Real-time weather application using OpenWeather API. Displays current weather, forecasts, and location-based data with beautiful UI.",
    image: "https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?w=800&q=80",
    technologies: ["React.js", "OpenWeather API", "CSS3"],
    liveLink: "#",
    githubLink: "https://github.com/Arpan-jain001",
    featured: false
  },
  {
    id: 4,
    title: "Spring Boot Application",
    description: "First application built with Spring Boot and Thymeleaf. Demonstrates backend development skills with Java ecosystem.",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&q=80",
    technologies: ["Spring Boot", "Thymeleaf", "Java", "Maven"],
    liveLink: "#",
    githubLink: "https://github.com/Arpan-jain001",
    featured: false
  }
];

export const achievements = [
  {
    id: 1,
    title: "Google Cloud Arcade LEGEND Tier",
    organization: "Google Cloud",
    date: "2025",
    description: "Achieved Legend Tier in Google Cloud Skills Boost Arcade with 434 hands-on labs, 72 courses, 81 quizzes, and 31 games completed.",
    image: "https://media.licdn.com/dms/image/v2/D5622AQGcKh12BJTg0A/feedshare-shrink_2048_1536/B56Znx1QvBJsAw-/0/1760698952883",
    highlights: [
      "434 Hands-on Labs Completed",
      "72 Courses Finished",
      "81 Quizzes Passed",
      "31 Games Developed"
    ]
  },
  {
    id: 2,
    title: "GSSoC 2025 Campus Ambassador",
    organization: "GirlScript Foundation",
    date: "2025",
    description: "Selected as Campus Ambassador for GirlScript Summer of Code 2025. Promoting open-source awareness and mentoring students.",
    image: "https://media.licdn.com/dms/image/v2/D5622AQGVyfw3bUlO0g/feedshare-shrink_800/B56Ze.3SkUHoAk-/0/1751253860700",
    highlights: [
      "Campus Ambassador",
      "Open Source Mentorship",
      "Community Building"
    ]
  },
  {
    id: 3,
    title: "SSOC'4 Contributor",
    organization: "Social Summer of Code",
    date: "2025",
    description: "Contributing to open-source projects and engaging with cutting-edge technologies.",
    image: "/certificates/contributor ssoc.jpeg",
    highlights: [
      "Open Source Contributions",
      "Technical Collaboration"
    ]
  },
  {
    id: 4,
    title: "NCAT 2025 - Top 96.35 Percentile",
    organization: "Naukri Campus",
    date: "May 2025",
    description: "Scored 48/60 overall in India's Biggest Career Aptitude Test with 93.21% in Quantitative Aptitude and 92.16% in Data Interpretation.",
    image: "/certificates/certificate of participation naukari campus.jpeg",
    highlights: [
      "Overall Score: 48/60",
      "96.35% in Engineering 2027",
      "93.21% in Quantitative Aptitude"
    ]
  },
  {
    id: 5,
    title: "IIT Roorkee Cognizance 2025",
    organization: "IIT Roorkee",
    date: "March 2025",
    description: "Participated in multiple tech events including Blockathon, BitByBit, Codify Rumble, and Cosmic Classifier at IIT Roorkee's tech fest.",
    image: "/certificates/articipation of Workshop on Blockchain cognizance 2025 iit roorkee.jpeg",
    highlights: [
      "Blockchain Workshop",
      "Multiple Hackathons",
      "Team Leadership"
    ]
  }
];

export const certificates = [
  { id: 1, name: "AWS Solutions Architecture Job Simulation", image: "/certificates/AWS APAC - Solutions Architecture Job Simulation certificate.jpeg", issuer: "AWS", date: "2025" },
  { id: 2, name: "Accenture Software Engineering Simulation", image: "/certificates/Accenture Nordics - Software Engineering Job Simulation.jpeg", issuer: "Accenture", date: "2025" },
  { id: 3, name: "Weather App with React & OpenWeather API", image: "/certificates/Build a Weather App with React & OpenWeather API.jpeg", issuer: "SkillEcted", date: "2025" },
  { id: 4, name: "Deloitte Technology Job Simulation", image: "/certificates/Deloitte Australia - Technology  Job Simulation.jpeg", issuer: "Deloitte", date: "2025" },
  { id: 5, name: "Spring Boot & Thymeleaf", image: "/certificates/First app with Spring Boot & Thymeleaff.png", issuer: "SkillEcted", date: "2025" },
  { id: 6, name: "Google AI Workshop", image: "/certificates/Google workshop certificat_.jpeg", issuer: "Google", date: "2025" },
  { id: 7, name: "Learning Data Analytics", image: "/certificates/Learning Data Analytics.jpeg", issuer: "LinkedIn", date: "2025" },
  { id: 8, name: "JavaScript Bootcamp", image: "/certificates/Lets upgrade certified Javascript Bootcamp.jpeg", issuer: "LetsUpgrade", date: "2024" },
  { id: 9, name: "Environmental Engineering - NPTEL", image: "/certificates/Nptel certificate.jpeg", issuer: "IIT Kharagpur", date: "2025" },
  { id: 10, name: "W3grads Internship", image: "/certificates/certificate of internship in w3grades.jpeg", issuer: "W3grads", date: "2025" },
  { id: 11, name: "IIT Roorkee - BitByBit", image: "/certificates/certificate of participation bitbybit iit roorkee.jpeg", issuer: "IIT Roorkee", date: "2025" },
  { id: 12, name: "IIT Roorkee - Blockathon", image: "/certificates/certificate of participation blocjkathon iit roorkee.jpeg", issuer: "IIT Roorkee", date: "2025" },
  { id: 13, name: "IIT Roorkee - Codify Rumble", image: "/certificates/certificate of participation codify rumble iit roorkee.jpeg", issuer: "IIT Roorkee", date: "2025" },
  { id: 14, name: "IIT Roorkee - Cosmic Classifier", image: "/certificates/certificate of participation cosmic classifier iit roorkee.jpeg", issuer: "IIT Roorkee", date: "2025" },
  { id: 15, name: "Common Internship Test", image: "/certificates/common internship test at internship studio.jpeg", issuer: "Internship Studio", date: "2024" },
  { id: 16, name: "Java Developer Internship", image: "/certificates/internship java.jpeg", issuer: "CodSoft", date: "2024" },
  { id: 17, name: "Master Diploma in Computer Application", image: "/certificates/master deploma in computer application.jpeg", issuer: "JKS Institute", date: "2024" },
  { id: 18, name: "Student Ambassador - LetsUpgrade", image: "/certificates/student ambasador at lets upgrade.jpeg", issuer: "LetsUpgrade", date: "2025" },
  { id: 19, name: "GSSoC Campus Ambassador", image: "/certificates/campus ambasaddor at GSSoC 25.jpeg", issuer: "GirlScript", date: "2025" },
  { id: 20, name: "Google Cloud Legend Prize", image: "/certificates/google cloud swag tier legend prize counter.jpeg", issuer: "Google Cloud", date: "2025" },
];

export const contactFormMock = {
  submitForm: async (formData) => {
    // Mock API call - will be replaced with actual backend
    return new Promise((resolve) => {
      setTimeout(() => {
        console.log("Mock form submission:", formData);
        resolve({ success: true, message: "Message sent successfully!" });
      }, 1500);
    });
  }
};