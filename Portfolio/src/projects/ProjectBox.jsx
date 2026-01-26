import React from "react";
import './Project.css';


export default function ProjectBox({projName, projDesc, projImg, projLink}) {
  return (
    <>
      <div className="project-box">
        <a href={projLink} target="_blank">
             <img src={projImg} />
        </a>
       
        <h5>{projName}</h5>
        <p>{projDesc}</p>
      </div>
    </>
  );
}
