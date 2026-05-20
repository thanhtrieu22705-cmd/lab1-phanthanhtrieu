import React from "react";
import { createRoot } from "react-dom/client";
import App from "./components/App.js";

// React 18 cú pháp mới (lab dùng cú pháp cũ bị lỗi)
const root = createRoot(document.getElementById("root"));
root.render(<App />);
