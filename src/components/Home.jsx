import React from "react";
import pic from "../../public/me.jpg";
import { FaGithub, FaInstagram, FaPhone } from "react-icons/fa6";
import { FaLinkedin, FaMailBulk } from "react-icons/fa";
import { FaTelegram } from "react-icons/fa6";
import { ReactTyped } from "react-typed";

function Home() {
  return (
    <>
      <div
        name="Home"
        className="max-w-screen-2xl container mx-auto px-4 md:px-20 my-28"
      >
        <div className="flex flex-col md:flex-row">
          {/* Left Side: Text */}
          <div className="md:w-1/2 mt-12 md:mt-24 space-y-4 order-2 md:order-1">
            <span className="text-xl">Welcome In My Feed</span>

            <div className="flex space-x-1 text-2xl md:text-4xl">
              <h1>Hello, I'm a</h1>
              <ReactTyped
                className="text-red-700 font-bold"
                strings={["Data Analytics", "Data Science", "Frontend Developer"]}
                typeSpeed={40}
                backSpeed={50}
                loop={true}
              />
            </div>

            <p className="text-sm md:text-md text-justify mt-2">
              I am an MCA student passionate about Data Analytics, Data Science, and Frontend Development. I use Python, SQL, Excel, Power BI, Tableau, and frontend technologies to explore data, create insights, and develop interactive, user-friendly solutions.
            </p>

            {/* Available + Social + CV */}
            <div className="flex flex-col items-center md:items-start mt-6 space-y-4">
              {/* Heading */}
              <h1 className="font-bold text-center md:text-left text-lg">Available on</h1>

              {/* Social Icons */}
              <ul className="flex space-x-5 mt-2">
                <li>
                  <a href="https://www.linkedin.com/in/rani-gupta-813a70273/" target="_blank">
                    <FaLinkedin className="text-2xl cursor-pointer hover:scale-110 transition-transform duration-300" />
                  </a>
                </li>
                <li>
                  <a href="https://web.telegram.org/k/" target="_blank">
                    <FaTelegram className="text-2xl cursor-pointer hover:scale-110 transition-transform duration-300" />
                  </a>
                </li>
                <li>
                  <a href="https://www.instagram.com/_raniiii_gupta_/" target="_blank">
                    <FaInstagram className="text-2xl cursor-pointer hover:scale-110 transition-transform duration-300" />
                  </a>
                </li>
                <li>
                  <a href="https://github.com/code-with-rani" target="_blank">
                    <FaGithub className="text-2xl cursor-pointer hover:scale-110 transition-transform duration-300" />
                  </a>
                </li>
                
              </ul>

              {/* CV Button after social icons */}
              <a
                href="/RaniCV.pdf" // Make sure your CV is in public folder
                download="RaniCV.pdf"
                className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 hover:scale-105 transition-transform duration-300 mt-3"
              >
                Download CV
              </a>
            </div>
          </div>

          {/* Right Side: Image */}
          <div className="md:w-1/2 md:ml-48 md:mt-20 mt-8 order-1 flex justify-center">
            <img
              src={pic}
              className="rounded-full md:w-[450px] md:h-[450px] w-64 h-64 object-cover"
              alt="Profile"
            />
          </div>
        </div>
      </div>

      <hr />
    </>
  );
}

export default Home;
