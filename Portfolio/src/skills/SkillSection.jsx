import React from "react";
import "./Skills.css";
import Card from "./Card";
import { FaBootstrap, FaReact, FaGitAlt, FaGithub } from "react-icons/fa";
import { IoLogoJavascript } from "react-icons/io5";

export default function SkillSection() {
  const skills = [
    { sName: "React", icon: <FaReact />,iconStyle: {color:'cyan'} },
    { sName: "JavaScript", icon: <IoLogoJavascript />, iconStyle: {color:'yellow'} },
    { sName: "Bootstrap", icon: <FaBootstrap />, iconStyle: {color:'purple'} },
    { sName: "Git", icon: <FaGitAlt />,iconStyle: {color:'orange'} },
    { sName: "GitHub", icon: <FaGithub />,iconStyle: {color:'black'} },
  ];

  return (
    <>
      <div className="skill-sec">
        <h1>My Skills</h1>
        <div className="skill">
          {skills.map((skill, index) => (
            <Card key={index} sName={skill.sName} icon={skill.icon} iconStyle={skill.iconStyle}  />
          ))}
        </div>
      </div>
    </>
  );
}
