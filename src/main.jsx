import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Provider } from "react-redux";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { store } from "./store";
import FormInventory from "./FormInventory";
import DataInventory from "./DataInventory";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Provider store={store}>
      <FormInventory />
      <DataInventory />
    </Provider>
  </StrictMode>,
);
