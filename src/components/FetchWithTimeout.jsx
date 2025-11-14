import React, { useState } from "react";

export default function FetchWithTimeout() {
  const [message, setMessage] = useState("");

  const fetchWithTimeout = async (url, timeout = 2000) => {
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        reject(new Error("Request Timeout"));
      }, timeout);

      fetch(url)
        .then(res => res.json())
        .then(data => {
          clearTimeout(timer);
          resolve(data);
        })
        .catch(err => reject(err));
    });
  };

  const handleClick = async () => {
    try {
      const data = await fetchWithTimeout(
        "https://jsonplaceholder.typicode.com/posts/1",
        2000
      );
      setMessage(`Timeout Fetch Success: ${data.title}`);
    } catch (err) {
      setMessage("Timeout Fetch Failed: " + err.message);
    }
  };

  return (
    <div style={{ marginBottom: "20px" }}>
      <button onClick={handleClick}>Click to Fetch (With Timeout)</button>
      <p>{message}</p>
    </div>
  );
}
