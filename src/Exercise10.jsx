import React, { useState } from "react";

function Exercise10() {
  const [result, setResult] = useState("");

  const generateRandomNumber = () => {
    const promise = new Promise((resolve, reject) => {
      const randomNum = Math.floor(Math.random() * 10) + 1; // 1 → 10
      setTimeout(() => {
        if (randomNum > 5) {
          resolve(randomNum);
        } else {
          reject("Error");
        }
      }, 500);
    });

    promise
      .then((num) => setResult(`Random number > 5: ${num}`))
      .catch((err) => setResult(err));
  };

  return (
    <div>
      <h2>Exercise 10 - Promises</h2>
      <button onClick={generateRandomNumber}>Generate Random Number</button>
      <p>{result}</p>
    </div>
  );
}

export default Exercise10;
