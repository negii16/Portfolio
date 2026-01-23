import React from "react";
import "./Header.css";
import DownloadButton from "./DownloadButton";
import Navbar from "./Navbar";

export default function Header() {
  return (
    <>
      <div className="header">
        <h1>PALAK NEGI</h1>
        <p>Frontend Developer</p>
        <DownloadButton />
      </div>
      <div className="nav">
        <Navbar />
      </div>
    </>
  );
}
