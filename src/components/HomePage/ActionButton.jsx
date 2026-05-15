import React from "react";

const ActionButton = (props) => {
  let buttonText = props.buttonText;
  let buttonIcon = props.buttonIcon;

  return (
    <div className="flex gap-4 mt-8">
      <button className="bg-brand-blue text-white px-6 py-2.5 rounded-md text-sm font-medium flex items-center gap-2 hover:bg-blue-800 transition-colors shadow-sm">
        {buttonIcon && <span>{buttonIcon}</span>}
        {buttonText}
      </button>
    </div>
  );
};

export default ActionButton;
