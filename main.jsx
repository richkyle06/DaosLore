import React from "react";
import { createRoot } from "react-dom/client";
import LoreCard from "./lorecard";
import { loreData } from "./data";

const App = () => (
  <section className="dao-grid">
    {loreData.map((dao) => (
      <LoreCard key={dao.name} data={dao} />
    ))}
  </section>
);

createRoot(document.getElementById("root")).render(<App />);
