import React, { useState } from "react";
import Button from "./Button";

const ClickTracker = () => {
  const [count, setCount] = useState(0);
  const [countOfLSS, setCountOfLSS] = useState(0);
  function handlecount() {
    setCount(count + 1);
  }
  function handleallcount() {
    setCountOfLSS(countOfLSS + 1);
  }
  return (
    <div className="flex px-10 py-10">
      <div className="w-[50%] m-auto px-3 py-2 flex flex-col items-center gap-5 bg-white ">
        <h1 className="text-2xl font-bold">Check Counting</h1>
        <p>Count: {count}</p>
        <Button onclick={handlecount} text={"Click Me"} />
      </div>
      <div className="w-[50%] flex flex-col items-center gap-5 bg-white">
        <h1 className="text-2xl font-bold">Check Total Counting</h1>
        <p>Total clicks: {countOfLSS}</p>
        <div className="flex gap-4">
          <Button onclick={handleallcount} text={"Like"} />
          <Button onclick={handleallcount} text={"Share"} />
          <Button onclick={handleallcount} text={"Subscribe"} />
        </div>
      </div>
    </div>
  );
};

export default ClickTracker;
