import React from "react";

function Experiance() {
  const cardItem = [
    // Programming & Data
    { id: 1, logo: "/python.webp", name: "Python (Pandas, NumPy)" },
    { id: 2, logo: "/oracle.png", name: "SQL / Oracle (PL-SQL)" },

    // Data Analytics & BI
    { id: 3, logo: "/excel.webp", name: "Excel (Pivot, XLOOKUP)" },
    { id: 4, logo: "/powerbi.png", name: "Power BI (Dashboards)" },
    { id: 5, logo: "/Tableau.png", name: "Tableau" },

    // Web Basics
    { id: 6, logo: "/html.png", name: "HTML" },
    { id: 7, logo: "/css.jpg", name: "CSS" },
    { id: 8, logo: "/javascript.png", name: "JavaScript" },
    { id: 9, logo: "/reactjs.png", name: "React JS" },
    { id: 10, logo: "/node.png", name: "Node JS" },
  ];

  return (
    <div
      name="Experience"
      className="max-w-screen-2xl container mx-auto px-4 md:px-20 my-16"
    >
      <h1 className="text-3xl font-bold mb-3">Experience & Skills</h1>

      <p className="text-gray-700 mb-6">
        Hands-on experience in Data Analytics, Data Visualization, and Web
        Technologies with strong analytical skills.
      </p>

      <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
        {cardItem.map(({ id, logo, name }) => (
          <div
            key={id}
            className="flex flex-col items-center justify-center border-2 rounded-full md:w-[180px] md:h-[180px] shadow-md p-4 hover:scale-110 duration-300 cursor-pointer"
          >
            <img
              src={logo}
              alt={name}
              className="w-[80px] h-[80px] object-contain mb-2"
            />
            <p className="text-sm font-semibold text-center">{name}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Experiance;
