import React from "react";
import ReactDom from "react-dom/client";
import App from "./final_form";

const root = ReactDom.createRoot(document.querySelector(".root"));
root.render(
  <div className="container">
    <App />
  </div>
);
