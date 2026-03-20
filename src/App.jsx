import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import "./App.css";
import ClickTracker from "./Components/ClickTracker";
import ColorChanger from "./Components/ColorChanger";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="bg-gray-100">
      <ClickTracker />
      <ColorChanger />
    </div>
  );
}

export default App;
