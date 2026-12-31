import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import CloudSaveGate from "./learning/CloudSaveGate";
import "./style.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <CloudSaveGate renderGame={(open,status)=><App onCloud={open} cloudStatus={status}/>}/>
  </React.StrictMode>
);