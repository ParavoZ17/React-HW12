import React, { useState } from "react";
import './App.css'
import ValueDisplay from "./components/ValueDisplay.jsx";


function App() {
  const [value, setValue] = useState("");


  return (
    <div>
      <input 
      type="text"
      placeholder="Text..."
      value={value}
      onChange={(e) => setValue(e.target.value)}>
      </input>
      <ValueDisplay value={value} />
    </div>
  )
}

export default App