import React from "react";
import ReactDOM from "react-dom/client";
import "./css/index.css";           // <- this pulls in Tailwind styles
import App from "./App";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
