import React, { useState } from "react";
import "./App.css";

function App() {
  const [isOn, setIsOn] = useState(false);

  const toggleBulb = () => {
    setIsOn(!isOn);
  };

  return (
    <div className="App">
      <h1>💡 Bulb Toggle</h1>
      <div className={`bulb ${isOn ? "on" : "off"}`}>
        <div className="bulb-glow"></div>
        <div className="bulb-base"></div>
      </div>
      <button onClick={toggleBulb}>
        {isOn ? "Turn Off" : "Turn On"}
      </button>
    </div>
  );
}

export default App;
