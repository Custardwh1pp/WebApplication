import React from "react";
import './SidebarOption.css';

function SidebarOption({ text, Icon }) {
  return (
    <div className="sidebarOption">
      <Icon className="sidebarOption_icon" />
      <h2 className="sidebarOption_text">{text}</h2>
   </div>
  );
}

export default SidebarOption;
