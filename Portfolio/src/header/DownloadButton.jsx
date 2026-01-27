import Button from "react-bootstrap/Button";
import "./Header.css"

export default  function DownloadButton() {
  return (
    <>
      <Button className="header-button" variant="warning"   as="a"
      href="/PALAK NEGI.pdf"
      download>Download CV</Button>
    </>
  );
}


