/* Portfolio Configuration */

import emoji from "react-easy-emoji";
import splashAnimation from "./assets/lottie/splashAnimation";

/* =======================
   SPLASH SCREEN
======================= */

const splashScreen = {
  enabled: false,
  animation: splashAnimation,
  duration: 1000
};

/* =======================
   ILLUSTRATION
======================= */

const illustration = {
  animated: true
};

/* =======================
   GREETING
======================= */

const greeting = {
  username: "Varnikhaa",
  title: "Hi, I'm Varnikhaa D",
  subTitle: emoji(
    "Final-year Information Technology student passionate about building user-friendly web applications using JavaScript, React, Java, and SQL."
  ),

  resumeLink:
    "https://drive.google.com/file/d/1O8vuJb9UkHRhnw0X4nHR-oLdsbusdL_k/view?usp=drivesdk7",

  displayGreeting: true
};

/* =======================
   SOCIAL MEDIA
======================= */

const socialMediaLinks = {
  github: "https://github.com/varnikhaa07",

  linkedin:
    "https://www.linkedin.com/in/varnikhaa-dhanabalan-778719297",

  gmail: "varnikhaadhanabalan2006@gmail.com",

  leetcode: "https://leetcode.com/u/varnikhaa/",

  display: true
};

/* =======================
   SKILLS
======================= */

const skillsSection = {
  title: "What I Do",

  subTitle:
    "FINAL-YEAR INFORMATION TECHNOLOGY STUDENT INTERESTED IN SOFTWARE DEVELOPMENT AND BUILDING USER-CENTRIC WEB APPLICATIONS.",

  skills: [
    emoji(
      "⚡ Develop responsive web applications using React, JavaScript, HTML, and CSS."
    ),

    emoji(
      "⚡ Build interactive user interfaces and Progressive Web Applications with a focus on usability."
    ),

    emoji(
      "⚡ Work with Java, SQL, Git/GitHub, and REST APIs to develop practical software solutions."
    )
  ],

  softwareSkills: [
    {
      skillName: "Java",
      fontAwesomeClassname: "fab fa-java"
    },

    {
      skillName: "JavaScript",
      fontAwesomeClassname: "fab fa-js"
    },

    {
      skillName: "React",
      fontAwesomeClassname: "fab fa-react"
    },

    {
      skillName: "HTML5",
      fontAwesomeClassname: "fab fa-html5"
    },

    {
      skillName: "CSS3",
      fontAwesomeClassname: "fab fa-css3-alt"
    },

    {
      skillName: "SQL",
      fontAwesomeClassname: "fas fa-database"
    },

    {
      skillName: "Git",
      fontAwesomeClassname: "fab fa-git-alt"
    },

    {
      skillName: "GitHub",
      fontAwesomeClassname: "fab fa-github"
    }
  ],

  display: true
};

/* =======================
   EDUCATION
======================= */

const educationInfo = {
  display: true,

  schools: [
    {
      schoolName:
        "Dr. Mahalingam College of Engineering and Technology",

      // Temporary existing asset.
      // Replace with college logo after submission.
      //logo: require("./assets/images/harvardLogo.png"),

      subHeader:
        "Bachelor of Technology in Information Technology",

      duration: "2023 - 2027",

      descriptions: [
        "⚡ CGPA: 8.45",
        "⚡ Building skills in Java, JavaScript, React, SQL and software development.",
        "⚡ Active participant in technical events, hackathons and project development."
      ]
    },

    {
      schoolName: "ONGC Public School",

      //logo: require("./assets/images/stanfordLogo.png"),

      subHeader:
        "Higher Secondary Certificate (HSC)",

      duration: "2022 - 2023",

      descriptions: [
        "⚡ Completed Higher Secondary Education with 71%."
      ]
    },

    {
      schoolName: "ONGC Public School",

      //logo: require("./assets/images/stanfordLogo.png"),

      subHeader:
        "Secondary School Leaving Certificate (SSLC)",

      duration: "2020 - 2021",

      descriptions: [
        "⚡ Completed Secondary School Education with 89%."
      ]
    }
  ]
};

/* =======================
   PROFICIENCY
======================= */

const techStack = {
  viewSkillBars: false,
  experience: [],
  displayCodersrank: false
};

/* =======================
   EXPERIENCE
======================= */

const workExperiences = {
  display: true,

  experience: [
    {
      role: "Data Analyst Intern",

      company: "Profenaa Technologies",

      date: "June 2025",

      desc:
        "Worked on data visualization and business intelligence solutions.",

      descBullets: [
        "Built interactive Power BI dashboards to analyze business data.",

        "Applied data cleaning and visualization techniques to generate meaningful business insights."
      ]
    }
  ]
};

/* =======================
   OPEN SOURCE
======================= */

const openSource = {
  showGithubProfile: "true",
  display: true
};

/* =======================
   PROJECTS
======================= */

const bigProjects = {
  title: "Projects",

  subtitle:
    "PROJECTS WHERE I APPLIED SOFTWARE DEVELOPMENT AND PROBLEM-SOLVING SKILLS.",

  projects: [
    {
      /*
       Temporary image from existing template.
       Replace later with EcoMemory screenshot.
      */


      projectName: "EcoMemory",

      projectDesc:
        "A Progressive Web Application built using React and JavaScript for tracking daily carbon emissions and encouraging sustainable habits through gamification, Green Points, a memory game and virtual forest visualization.",

      footerLink: [
        {
          name: "GitHub",

          url:
            "https://github.com/varnikhaa07/carbon-footprint"
        }

        /*
        ADD YOUR REAL VERCEL LINK HERE LATER:

        ,
        {
          name: "Live Demo",
          url: "YOUR LINK"
        }

        */
      ]
    },

    {

      projectName: "ResuMatch",

      projectDesc:
        "A resume screening application designed to analyze resumes and support candidate evaluation through an interactive web-based workflow.",

      footerLink: [
        {
          name: "GitHub",

          url:
            "https://github.com/varnikhaa07/Resumatch"
        }
      ]
    },

    {

      projectName:
        "Diabetes Prediction using Machine Learning",

      projectDesc:
        "Developed a diabetes prediction model using Decision Tree and Random Forest algorithms with data preprocessing, feature analysis and model evaluation.",

      footerLink: []
    }
  ],

  display: true
};

/* =======================
   ACHIEVEMENTS
======================= */

const achievementSection = {
  title: emoji(
    "Achievements & Certifications 🏆"
  ),

  subtitle:
    "CERTIFICATIONS, TECHNICAL EVENTS AND ACHIEVEMENTS FROM MY LEARNING JOURNEY.",

  achievementsCards: [
    {
      title:
        "TCS iON National Qualifier Test (NQT) - IT",

      subtitle:
        "Successfully completed the TCS iON National Qualifier Test in the IT domain.",



      footerLink: []
    },

    {
      title:
        "Infosys Springboard Certifications",

      subtitle:
        "Completed Generative Models for Developers and Prompt Engineering courses through Infosys Springboard.",


      footerLink: []
    },

    {
      title:
        "TNWISE Women's Hackathon",

      subtitle:
        "Participated in the TNWISE Women's Hackathon and contributed to technical solutions as part of a team.",

      

      footerLink: []
    },

    {
      title:
        "Code Rewind",

      subtitle:
        "Secured a prize in Code Rewind, a technical coding event.",


      footerLink: []
    }
  ],

  display: true
};

/* =======================
   BLOGS
======================= */

const blogSection = {
  title: "Blogs",

  subtitle: "",

  displayMediumBlogs: "false",

  blogs: [],

  display: false
};

/* =======================
   TALKS
======================= */

const talkSection = {
  title: "Talks",

  subtitle: "",

  talks: [],

  display: false
};

/* =======================
   PODCAST
======================= */

const podcastSection = {
  title: "Podcast",

  subtitle: "",

  podcast: [],

  display: false
};

/* =======================
   RESUME
======================= */

const resumeSection = {
  title: "Resume",

  subtitle:
    "View my resume to learn more about my education, skills, projects and experience.",

  display: true
};

/* =======================
   CONTACT
======================= */

const contactInfo = {
  title: emoji("Let's Connect 🤝"),

  subtitle:
    "I'm open to internship opportunities, collaborations and conversations about software development and technology.",

  number: "+91 6381105057",

  email_address:
    "varnikhaadhanabalan2006@gmail.com"
};

/* =======================
   TWITTER
======================= */

const twitterDetails = {
  userName: "",
  display: false
};

/* =======================
   HIRING
======================= */

const isHireable = true;

/* =======================
   EXPORTS
======================= */

export {
  illustration,
  greeting,
  socialMediaLinks,
  splashScreen,
  skillsSection,
  educationInfo,
  techStack,
  workExperiences,
  openSource,
  bigProjects,
  achievementSection,
  blogSection,
  talkSection,
  podcastSection,
  contactInfo,
  twitterDetails,
  isHireable,
  resumeSection
};