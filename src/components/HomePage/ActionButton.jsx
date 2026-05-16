import React from "react";
import { Link } from "react-router-dom";

const ActionButton = (props) => {
  let buttonText = props.buttonText;
  let buttonIcon = props.buttonIcon;
  let buttonPath = props.buttonPath;

  return (
    <Link to={buttonPath} className="bg-brand-blue text-white px-6 py-2.5 rounded-md text-sm font-medium flex items-center gap-2  shadow-sm  hover:bg-brand-blue/90 transition-colors duration-300">
      <span>{buttonIcon}</span>
      <span>{buttonText}</span>
    </Link>
  );
};

export default ActionButton;
