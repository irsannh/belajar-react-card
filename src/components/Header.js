import React from "react";
import SocialButton from "./SocialButton";
import socialMedia from "../socialMedia";

function Header() {
  const middleIndex = Math.floor(socialMedia.length / 2);
  const socialLeft = socialMedia.slice(0, middleIndex);
  const socialRight = socialMedia.slice(middleIndex);
  return (
    <React.Fragment>
      <div className="social-buttons">
        {socialLeft.map((data, index) => (
          <SocialButton key={index} icon={data.icon} link={data.href} />
        ))}
      </div>
      <div className="social-buttons right">
        {socialRight.map((data, index) => (
          <SocialButton key={index} icon={data.icon} link={data.href} />
        ))}
      </div>
    </React.Fragment>
  );
}

export default Header;
