import React from "react";

function Exercise8() {
  const companies = [
    { name: "Company One", category: "Finance", start: 1981, end: 2004 },
    { name: "Company Two", category: "Retail", start: 1992, end: 2008 },
    { name: "Company Three", category: "Auto", start: 1999, end: 2007 },
    { name: "Company Four", category: "Retail", start: 1989, end: 2010 },
    { name: "Company Five", category: "Technology", start: 2009, end: 2014 },
    { name: "Company Six", category: "Finance", start: 1987, end: 2010 },
    { name: "Company Seven", category: "Auto", start: 1986, end: 1996 },
    { name: "Company Eight", category: "Technology", start: 2011, end: 2016 },
    { name: "Company Nine", category: "Retail", start: 1981, end: 1989 },
  ];

  const ages = [33, 12, 20, 16, 5, 54, 21, 44, 61, 13, 15, 45, 25, 64, 32];

  const person = {
    name: "Costas",
    address: {
      street: "Lalaland 12",
    },
  };

  // 1. Print all company names
  const companyNames = [];
  companies.forEach((c) => companyNames.push(c.name));

  // 2. Companies after 1987
  const after1987 = companies.filter((c) => c.start > 1987);

  // 3. Retail companies + start+1
  const retailCompanies = companies
    .filter((c) => c.category === "Retail")
    .map((c) => ({ ...c, start: c.start + 1 }));

  // 4. Sort by end asc
  const sortedCompanies = [...companies].sort((a, b) => a.end - b.end);

  // 5. Sort ages desc
  const sortedAges = [...ages].sort((a, b) => b - a);

  // 6. Sum ages
  const sumAges = ages.reduce((a, b) => a + b, 0);

  // 7. New object from companies[0]
  const { name, category } = companies[0];
  const newObj = {
    name,
    category,
    print() {
      return this.name;
    },
  };

  // 8. Function sumArgs
  const sumArgs = (...nums) => nums.reduce((a, b) => a + b, 0);

  // 9. Function collectArgs
  const collectArgs = (...args) => {
    const arr = [];
    args.forEach((arg) => {
      if (Array.isArray(arg)) arr.push(...arg);
      else arr.push(arg);
    });
    return arr;
  };

  // 10. Destructure street
  const {
    address: { street },
  } = person;

  // 11. Counter closure
  let count = -1;
  const counter = () => {
    count++;
    return count;
  };

  // 12. Parse query
  const parseQuery = (url) => {
    const query = url.split("?")[1];
    if (!query) return {};
    return Object.fromEntries(new URLSearchParams(query));
  };

  return (
    <div>
      <h2>Exercise 8</h2>

      <h3>All Companies:</h3>
      <p>{companyNames.join(", ")}</p>

      <h3>Companies started after 1987:</h3>
      <ul>
        {after1987.map((c, i) => (
          <li key={i}>{c.name} ({c.start})</li>
        ))}
      </ul>

      <h3>Retail Companies (start+1):</h3>
      {retailCompanies.map((c, i) => (
        <div key={i}>
          <p>{c.name}</p>
          <p>{c.category}</p>
          <p>{c.start}</p>
          <p>{c.end}</p>
        </div>
      ))}

      <h3>Companies sorted by End:</h3>
      <p>{sortedCompanies.map((c) => c.name).join(", ")}</p>

      <h3>Ages sorted desc:</h3>
      <p>{sortedAges.join(", ")}</p>

      <h3>Sum of Ages:</h3>
      <p>{sumAges}</p>

      <h3>New Object:</h3>
      <p>{newObj.name} - {newObj.category} - Print(): {newObj.print()}</p>

      <h3>SumArgs(1,2,3,4,5):</h3>
      <p>{sumArgs(1, 2, 3, 4, 5)}</p>

      <h3>CollectArgs:</h3>
      <p>{JSON.stringify(collectArgs(1, "a", [2, 3], true))}</p>

      <h3>Street:</h3>
      <p>{street}</p>

      <h3>Counter:</h3>
      <p>{counter()} | {counter()} | {counter()}</p>

      <h3>Parsed Query:</h3>
      <pre>{JSON.stringify(parseQuery("https://example.com?page=2&limit=10&sort=desc"), null, 2)}</pre>
    </div>
  );
}

export default Exercise8;
