import React from "react";
import "./Skills.css";

export default function Card({sName, icon, iconStyle }) {
  return (
    <>
      <div className="skill-card">
        <div className="icon" style={iconStyle}>{icon}</div>
        <h5>{sName}</h5>
      </div>
    </>
  );
}
