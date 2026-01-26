import React from "react";
import ProjectBox from "./ProjectBox";
import "./Project.css";
import temp from "../assets/imgs/temp.png";
import calculator from "../assets/imgs/calculator.png";
import ecommerce from "../assets/imgs/ecommerce.png";
import landing_page from "../assets/imgs/landing_page.png";
import todo from "../assets/imgs/todo.png";

export default function Projects() {
  const projList = [
    {
      projName: "E-Commerce Website (Inspired by Amazon) ",
      projDesc: "E-Commerce Website (Inspired by Amazon)",
      projImg: ecommerce,
      projLink: "",
    },
    {
      projName: "Calculator ",
      projDesc: "JS calculator practicing DOM/events and clean UI.",
      projImg: calculator,
      projLink: "",
    },

    {
      projName: "Landing Page + Login Authentication",
      projDesc: "Modern responsive landing page layout.",
      projImg: temp,
      projLink: "",
    },
    {
      projName: "Temperature Converter ",
      projDesc:
        "A simple and interactive tool built with HTML, CSS & JavaScript to convert temperatures between Celsius, Fahrenheit, and Kelvin instantly.",
      projImg: landing_page,
      projLink: "",
    },
    {
      projName: "To-Do Web App ",
      projDesc:
        "A task management app built with HTML, CSS & JavaScript. Features adding, editing, deleting, and marking tasks as complete.",
      projImg: todo,
      projLink: "",
    },
  ];

  return (
    <>
      <div className="projects">
        <h1>My Projects</h1>
        <div className="proj">
          {projList.map((proj, index) => (
            <ProjectBox
              key={index}
              projName={proj.projName}
              projDesc={proj.projDesc}
              projImg={proj.projImg}
              projLink={proj.projLink}
            />
          ))}
        </div>
      </div>
    </>
  );
}
