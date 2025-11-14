import React, { useState } from "react";

export default function FetchWithPromise() {
  const [message, setMessage] = useState("");

  const handleClick = () => {
    fetch("https://jsonplaceholder.typicode.com/posts/1")
      .then(res => res.json())
      .then(data => {
        setMessage(`Promise Fetch Success: ${data.title}`);
      })
      .catch(err => {
        setMessage("Promise Fetch Failed");
      });
  };

  return (
    <div style={{ marginBottom: "20px" }}>
      <button onClick={handleClick}>Click to Fetch (.then Promises)</button>
      <p>{message}</p>
    </div>
  );
}
