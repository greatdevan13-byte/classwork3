import React from "react";

function LightSwitch({ isOn, toggleLight }) {
  return (
    <button
      className={`btn ${isOn ? "btn-danger" : "btn-success"} px-4`}
      onClick={toggleLight}
    >
      {isOn ? "Turn OFF" : "Turn ON"}
    </button>
  );
}

export default LightSwitch;