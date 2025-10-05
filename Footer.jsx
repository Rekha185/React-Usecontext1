import React from "react";

function Footer() {
  let date = new Date();
  let year=2025
  return (
    <div className="footer-container">
      <h2>Footer</h2>
      {/*p>{year}</p>*/}
    <p>Copyright &copy; {date.getFullYear()}</p>
  </div>
  );
}

export default Footer;
