import React, { useState } from "react";

export default function FetchNoTimeout() {
  const [message, setMessage] = useState("");

  const fetchData = async () => {
    try {
      const res = await fetch("https://jsonplaceholder.typicode.com/posts/1");
      const data = await res.json();
      setMessage(`No Timeout Fetch Success: ${data.title}`);
    } catch (err) {
      setMessage("No Timeout Fetch Failed");
    }
  };

  return (
    <div style={{ marginBottom: "20px" }}>
      <button onClick={fetchData}>Click to Fetch (No Timeout)</button>
      <p>{message}</p>
    </div>
  );
}
