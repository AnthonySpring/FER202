import React from "react";

function Exercise7() {
  const array = [1, 2, 3, 4];

  // Sum using reduce
  const sum = array.reduce((acc, val) => acc + val, 0);

  // Product using reduce
  const product = array.reduce((acc, val) => acc * val, 1);

  // Same but using arrow functions makes it shorter
  const sumArrow = array.reduce((a, b) => a + b, 0);
  const productArrow = array.reduce((a, b) => a * b, 1);

  return (
    <div>
      <h2>Exercise 7</h2>
      <p>Array: {array.join(", ")}</p>
      <p>Sum: {sum}</p>
      <p>Product: {product}</p>
      <p>Sum (arrow): {sumArrow}</p>
      <p>Product (arrow): {productArrow}</p>
    </div>
  );
}

export default Exercise7;
