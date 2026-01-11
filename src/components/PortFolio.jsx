import React from "react";
import { FaGithub } from "react-icons/fa";

function PortFolio() {
  const projects = [
    {
      id: 1,
      title: "Finance Analytics Dashboard",
      description:
        "Power BI dashboard analyzing financial KPIs, trends, and performance metrics.",
      tech: ["Power BI", "DAX", "Excel"],
      github: "https://github.com/code-with-rani/Finance-Analytics-Dashboard",
    },
    {
      id: 2,
      title: "Ecommerce Sales Dashboard",
      description:
        "Sales analysis dashboard to track revenue trends and customer behavior.",
      tech: ["Power BI", "SQL", "Excel"],
      github: "https://github.com/code-with-rani/Ecommerce_Sales_Dashboard",
    },
    {
      id: 3,
      title: "Movie Recommendation System",
      description:
        "Content-based recommendation system using similarity algorithms.",
      tech: ["Python", "Pandas", "Machine Learning"],
      github: "https://github.com/code-with-rani/Movie_Recommendation_System",
    },
    {
      id: 4,
      title: "Sales Analysis",
      description:
        "Exploratory data analysis to uncover patterns and insights.",
      tech: ["Python", "Pandas", "Matplotlib"],
      github: "https://github.com/code-with-rani/Sales_Analysis",
    },
    {
      id: 5,
      title: "Coffee Website",
      description:
        "Responsive coffee website built with React and Tailwind CSS.",
      tech: ["React", "Tailwind CSS"],
      github: "https://github.com/code-with-rani/Coffee_Website",
    },
   {
    id: 6,
    title: "Portfolio Website",
    description: "Responsive portfolio website built with React and Tailwind CSS.",
    tech: ["React", "Tailwind CSS"],
    github: "https://github.com/code-with-rani/Portfolio_Website",
  },
  {
    id: 7,
    title: "SMS Spam Classifier",
    description:
      "Machine learning project to classify SMS messages as spam or ham using Python and scikit-learn.",
    tech: ["Python", "scikit-learn", "Pandas", "NumPy"],
    github: "https://github.com/code-with-rani/SMS_Spam_Classifier",
  },
  {
    id: 38,
    title: "WhatsApp Chat Analyzer",
    description:
      "Analyzes WhatsApp chat exports to generate statistics like most active users, word clouds, and emoji usage.",
    tech: ["Python", "Pandas", "Matplotlib", "Seaborn"],
    github: "https://github.com/code-with-rani/WhatsApp_Chat_Analyzer",
  },
  {
    id: 9,
    title: "Chatbot",
    description:
      "Conversational AI chatbot built with NLP techniques to answer queries and interact with users.",
    tech: ["Python", "NLTK", "TensorFlow", "Flask"],
    github: "https://github.com/code-with-rani/Chatbot",
  },
  ];

  return (
    <div 
    name="PortFolio" 
    className="max-w-screen-2xl mx-auto px-4 md:px-20 mt-20">
      {/* LEFT-ALIGNED HEADING */}
      <h1 className="text-3xl font-bold mb-10 text-left">
        Projects
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {projects.map((project) => (
          <div
            key={project.id}
            className="group rounded-xl border p-6 bg-white
            hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
          >
            <h3 className="text-xl font-semibold mb-2 group-hover:text-green-700 transition">
              {project.title}
            </h3>

            <p className="text-sm text-gray-600 mb-4">
              {project.description}
            </p>

            <div className="flex flex-wrap gap-2 mb-4">
              {project.tech.map((item, i) => (
                <span
                  key={i}
                  className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded"
                >
                  {item}
                </span>
              ))}
            </div>

            <a
              href={project.github}
              target="_blank"
              className="inline-flex items-center gap-2 text-sm font-medium
              text-gray-700 hover:text-green-600 transition"
            >
              <FaGithub className="text-lg" />
              View Code on GitHub
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}

export default PortFolio;
