import React from "react";
import FetchNoTimeout from "./components/FetchNoTimeout";
import FetchWithTimeout from "./components/FetchWithTimeout";
import FetchWithPromise from "./components/FetchWithPromise";

export default function App() {
  return (
    <div style={{ padding: "30px" }}>
      <h2>Fetch Examples</h2>
      <FetchNoTimeout />
      <FetchWithTimeout />
      <FetchWithPromise />
    </div>
  );
}
