import React from "react";
import "./Contact.css";
export default function Contact({ conIcon, cont, conLink }) {
  return (
    <div className="con-item">
      <a href={conLink}>
        <div className="con-icon">{conIcon}</div>
      </a>
      <a href={conLink}>
        <p>{cont}</p>
      </a>
    </div>
  );
}
