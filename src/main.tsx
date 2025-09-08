// main.tsx — точка входа приложения React
import React from "react";
import ReactDOM from "react-dom/client";

import App from "./App";
import "./styles/App.css";
import "./styles/Features.css";
import "./styles/Footer.css";
import "./styles/GamePreview.css";
import "./styles/Header.css";
import "./styles/Hero.css";
import "./styles/Courses.css";


const root = ReactDOM.createRoot(document.getElementById("root") as HTMLElement);

root.render(
    <React.StrictMode>
        <App />
    </React.StrictMode>
);
