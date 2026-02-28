import React, { useState } from "react";
import LightSwitch from "./child";   // import child component

function App() {
  const [isLightOn, setIsLightOn] = useState(false);

  function toggleLight() {
    setIsLightOn(!isLightOn);
  }

  return (
    <div
      className="d-flex justify-content-center align-items-center vh-100"
      style={{
        backgroundColor: isLightOn ? "#fff3cd" : "#343a40",
        transition: "0.4s"
      }}
    >
      <div className="card text-center p-4 shadow" style={{ width: "350px" }}>
        <h3 className={isLightOn ? "text-dark" : "text-dark"}>
          {isLightOn ? "The room is bright" : "The room is dark"}
        </h3>

        <div className="mt-3">
          <LightSwitch 
            isOn={isLightOn} 
            toggleLight={toggleLight} 
          />
        </div>
      </div>
    </div>
  );
}

export default App;