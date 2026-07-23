export const mockUser = {
  id: "user-1",

  basicInfo: {
    firstName: "George",
    lastName: "Saad",
    fullName: "George Saad",
    location: "Trollhättan",
    avatar: require("@/assets/GSIcon.png"),
  },

  preferences: {
    fieldOfStudy: "Computer Science",
    areaOfInterest: ["Frontend", "Backend", "Mobile Development"],
    availability: "Fall 2026",
    preferredLocations: ["Gothenburg", "Stockholm"],
    preferredWorkSetup: ["On-site", "Hybrid", "Remote"],
  },

  profile: {
    title: "Computer Science Student",
    aboutMe:
      "I am a System Development student with a strong analytical mindset and a structured approach to problem-solving. With experience across retail, hospitality, security, and logistics, I have developed adaptability, responsibility, and a solid understanding of operational efficiency.",

    education: [
      {
        id: "edu-1",
        school: "University West",
        degree: "BSc in Informatics",
        graduation: "Expected graduation 2026",
      },
    ],

    projects: [
      {
        id: "project-1",
        title: "OpenLab",
        subtitle: "Research & Prototyping in VR & AR",
        description:
          "Streamlined OpenLab's equipment tracking and booking process by replacing manual record-keeping with a database-driven solution.",
      },

      {
        id: "project-2",
        title: "Kindle",
        subtitle: "Course Literature Review",
        description:
          "A platform for university students and teachers to share and read reviews of textbooks and academic materials.",
      },
    ],

    skills: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "JavaScript",
      "HTML5",
      "CSS",
      "Git",
    ],

    experience: [
      {
        id: "exp-1",
        role: "Frontend Developer",
        company: "Plejd",
        type: "Internship",
        employmentType: "Full-time",
        duration: "1 year",
      },
      {
        id: "exp-2",
        role: "Fullstack Developer",
        company: "H&M",
        type: "Employment",
        employmentType: "Full-time",
        duration: "1 year",
      },
    ],

    documents: {
      resume: {
        fileName: "Resume - George Saad.pdf",
        uri: null,
      },
      coverLetter: {
        fileName: "Cover Letter - George Saad.pdf",
        uri: null,
      },
    },
  },
};
