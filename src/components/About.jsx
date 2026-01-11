import React, { useEffect, useRef, useState } from "react";
import { Typewriter } from "react-simple-typewriter";

function AnimatedCard({ title, subtitle, points }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div name="About"
      ref={ref}
      className={`relative overflow-hidden rounded-2xl p-6 border
      backdrop-blur-xl bg-white/70
      transition-all duration-700
      ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}
      hover:shadow-2xl hover:scale-[1.02]`}
    >
      {/* glowing border */}
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-green-400 via-blue-400 to-purple-400 opacity-0 hover:opacity-20 transition duration-500" />

      <h2 className="text-lg font-semibold text-black relative z-10">
        {visible && (
          <Typewriter words={[title]} typeSpeed={40} cursor={false} />
        )}
      </h2>

      <p className="text-sm text-gray-700 mt-1 relative z-10">
        {visible && (
          <Typewriter
            words={[subtitle]}
            typeSpeed={30}
            delaySpeed={500}
            cursor={false}
          />
        )}
      </p>

      <ul className="mt-4 space-y-2 text-black relative z-10">
        {visible &&
          points.map((point, i) => (
            <li
              key={i}
              className="flex items-start gap-2 animate-fadeIn"
              style={{ animationDelay: `${i * 0.2}s` }}
            >
              <span className="text-green-500">▹</span>
              {point}
            </li>
          ))}
      </ul>
    </div>
  );
}

function About() {
  return (
    <div className="max-w-screen-2xl mx-auto px-4 md:px-20 my-24">
      <h1 className="text-3xl font-bold mb-10 text-black">
        Virtual Experiences
      </h1>

      <div className="grid md:grid-cols-2 gap-8">

        <AnimatedCard
          title="Power BI Data Analyst"
          subtitle="Saiket Systems | Virtual Experience | 2025"
          points={[
            "Built interactive Power BI dashboards for customer churn analysis",
            "Identified churn risk factors using customer & sales data",
            "Created KPIs, filters, and dynamic visuals for business insights",
            "Delivered data-driven recommendations for decision-making",
          ]}
        />

        <AnimatedCard
          title="Data Analytics Job Simulation"
          subtitle="Deloitte | Forage | 2025"
          points={[
            "Cleaned and preprocessed datasets for analysis",
            "Visualized trends to solve real client problems",
            "Translated data findings into business-focused insights",
            "Presented insights clearly for stakeholder understanding",
          ]}
        />

      </div>
    </div>
  );
}

export default About;
