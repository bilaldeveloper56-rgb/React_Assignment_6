import React, { useState } from "react";
import Button from "./Button";

const ColorChanger = () => {
  const [bgColor, setBgColor] = useState("bg-gray-300");

  return (
    <div className={`${bgColor} h-100 flex justify-center items-center gap-5`}>
      <Button
        onclick={() => {
          setBgColor("bg-red-600");
        }}
        text={"Red"}
      />
      <Button
        onclick={() => {
          setBgColor("bg-blue-600");
        }}
        text={"Blue"}
      />
      <Button
        onclick={() => {
          setBgColor("bg-green-600");
        }}
        text={"Green"}
      />
      <Button
        onclick={() => {
          setBgColor("bg-gray-300");
        }}
        text={"Reset"}
      />
    </div>
  );
};

export default ColorChanger;
