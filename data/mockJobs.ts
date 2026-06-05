import SpotifyIcon from "@/assets/Spotify_icon.svg";
import IkeaIcon from "@/assets/Ikea_logo.svg";
import CloudTechIcon from "@/assets/Cloudtech.svg";

export const mockJobs = [
  {
    id: 1,
    title: "Frontend Developer Intern",
    company: "Spotify",
    location: "Stockholm",
    season: "Fall 2026",
    icon: SpotifyIcon,
    type: "Hybrid",
    description:
      "Vi söker en engagerad Frontend Developer Intern som vill vara med och skapa nästa generations användarupplevelser hos oss på Spotify. Under din praktik kommer du att arbeta nära vårt produkt- och designteam för att utveckla moderna, responsiva och användarvänliga gränssnitt. Du får möjlighet att bidra till riktiga projekt, skriva produktionskod och lära dig av erfarna utvecklare i en snabb och innovativ miljö. Vi värdesätter nyfikenhet, kreativitet och en vilja att utvecklas – både tekniskt och personligt. Detta är en perfekt möjlighet för dig som vill få praktisk erfarenhet och bygga en stark grund inom frontend-utveckling.",
    requirements: ["React", "TypeScript", "Git", "TailwindCSS"],
    salary: "Unpaid internship",
    benefits: ["Free lunch", "Wellness Benefits"],
  },
  {
    id: 2,
    title: "Fullstack Intern",
    company: "IKEA",
    location: "Stockholm",
    season: "Spring 2027",
    icon: IkeaIcon,
    type: "Hybrid",
    description:
      "Vi söker en engagerad Fullstack Intern som vill vara med och skapa nästa generations användarupplevelser hos oss på Spotify. Under din praktik kommer du att arbeta nära vårt produkt- och designteam för att utveckla moderna, responsiva och användarvänliga gränssnitt. Du får möjlighet att bidra till riktiga projekt, skriva produktionskod och lära dig av erfarna utvecklare i en snabb och innovativ miljö. Vi värdesätter nyfikenhet, kreativitet och en vilja att utvecklas – både tekniskt och personligt. Detta är en perfekt möjlighet för dig som vill få praktisk erfarenhet och bygga en stark grund inom frontend-utveckling.",
    requirements: ["React", "Node.js", "MongoDB"],
    salary: "Unpaid internship",
    benefits: ["Free lunch", "Wellness Benefits"],
  },
  {
    id: 3,
    title: "Backend Developer Intern",
    company: "CloudTech",
    location: "Gothenburg",
    season: "Fall 2026",
    icon: CloudTechIcon,
    type: "On-site",
    description:
      "Vi söker en engagerad Backend Developer Intern som vill vara med och skapa nästa generations användarupplevelser hos oss på Spotify. Under din praktik kommer du att arbeta nära vårt produkt- och designteam för att utveckla moderna, responsiva och användarvänliga gränssnitt. Du får möjlighet att bidra till riktiga projekt, skriva produktionskod och lära dig av erfarna utvecklare i en snabb och innovativ miljö. Vi värdesätter nyfikenhet, kreativitet och en vilja att utvecklas – både tekniskt och personligt. Detta är en perfekt möjlighet för dig som vill få praktisk erfarenhet och bygga en stark grund inom frontend-utveckling.",
    requirements: ["Node.js", "SQL", "REST API"],
    salary: "Unpaid internship",
    benefits: ["Free lunch", "Wellness Benefits"],
  },
];
