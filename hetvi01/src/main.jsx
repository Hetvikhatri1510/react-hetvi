import React from "react";
import ReactDOM from "react-dom/client";
import { StrictMode } from "react";
import StudentInfo from "./App.jsx";

ReactDOM.createRoot(document.getElementById("root")).render(
  <StrictMode>
    <StudentInfo name="Hetvi Khatri" course="Web Technology" />
  </StrictMode>
);
