import React from "react";
import "./footer.css";

const Footer = () => {
  return (
    <footer className="steam-footer">
      <div className="footer-top">
        <div className="footer-valve">
          <img src="https://store.fastly.steamstatic.com/public/images/footerLogo_valve_new.png" alt="Valve" className="valve-logo" onClick={() => window.location.href = "https://www.valvesoftware.com/ru/"} />
          <p>
            © 2025 Valve Corporation. All rights reserved. All trademarks are property
            of their respective owners in the US and other countries. VAT included
            where applicable.
          </p>
          <div className="footer-links">
            <a href="https://store.steampowered.com/privacy_agreement/">Privacy Policy</a> |{" "}
            <a href="https://store.steampowered.com/legal/">Legal Information</a> | <a href="https://store.steampowered.com/subscriber_agreement/">Steam Subscriber Agreement</a> |
            <a href="https://store.steampowered.com/subscriber_agreement/"> Steam Support</a>
          </div>
        </div>
        <img src="https://store.fastly.steamstatic.com/public/images/v6/logo_steam_footer.png" alt="Steam" className="steam-logo"  onClick={() => window.location.href = "/"} />
      </div>

      <div className="footer-bottom">
        <a href="https://www.valvesoftware.com/ru/about">About Valve</a> | <a href="https://www.valvesoftware.com/ru/">Jobs</a> | <a href="https://partner.steamgames.com/">Steamworks</a> |{" "}
        <a href="https://partner.steamgames.com/steamdirect">Steam Distribution</a> | <a href="#">Support</a> |{" "}
        <a href="https://help.steampowered.com/ru/?snr=1_44_44_">Gift Cards</a> |{" "}
        <a href="#" className="social-icon">
          <i className="fab fa-facebook-f"></i>
        </a>{" "}
        <a href="#" className="social-icon">
          <i className="fab fa-twitter"></i>
        </a>{" "}
        <a href="#" className="social-icon">
          <i className="fab fa-instagram"></i>
        </a>
      </div>
    </footer>
  );
};

export default Footer;
