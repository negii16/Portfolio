import React from "react";
import "./Profile.css";
import img from "../assets/imgs/img.png";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { IoCall } from "react-icons/io5";
import { IoMdMail } from "react-icons/io";

export default function Profile() {
  return (
    <>
      <div className="picture">
        <img className="img" src={img} />
      </div>
      <div className="connection">
        <a href="www.linkedin.com/in/palak-negi-03374a308">
          <FaLinkedin />
        </a>
        <a href="https://github.com/negii16">
          <FaGithub />
        </a>

        <a href="mailto:plknegi1004@gmail.com">
          <IoMdMail />
        </a>
        <a href="tel:+919058899815">
          <IoCall />
        </a>
      </div>

      <div className="intro">
        <h1>Hi, I'm Palak Negi</h1>
        <p>
          On a journey to master web development and build impactful projects
          that inspire and connect.
        </p>
      </div>
    </>
  );
}
