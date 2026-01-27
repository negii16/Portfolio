import React from "react";
import { IoMail, IoCall } from "react-icons/io5";
import { FaLinkedin } from "react-icons/fa";
import "./Contact.css";

import Contact from "./Contact";

export default function Contacts() {
  const contact = [
    {
      conIcon: <IoMail />,
      cont: "plknegi1004@gmail.com",
      conLink: "mailto:plknegi1004@gmail.com",
    },
    {
      conIcon: <IoCall />,
      cont: "9058899815",
      conLink: "tel:+919058899815",
    },
    {
      conIcon: <FaLinkedin />,
      cont: "linkedin.com/in/palak-negi",
      conLink: "www.linkedin.com/in/palak-negi-03374a308",
    },
  ];
  return (
    <>
      <div className="contact">
        <h1>Contact Me</h1>
        <div>
          {contact.map((contact, index) => (
            <Contact
              key={index}
              conIcon={contact.conIcon}
              cont={contact.cont}
              conLink={contact.conLink}
            />
          ))}
        </div>
      </div>
    </>
  );
}
