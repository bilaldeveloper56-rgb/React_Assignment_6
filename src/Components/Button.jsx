import React from "react";

const Button = ({ onclick, text }) => {
  return (
    <button
      className="border w-fit h-fit bg-blue-700 px-3 py-1 rounded text-white hover:bg-blue-800 hover:cursor-pointer"
      onClick={onclick}
    >
      {text}
    </button>
  );
};

export default Button;
