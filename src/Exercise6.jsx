import React from 'react';

const people = [
  { name: 'Jack', age: 50 },
  { name: 'Michael', age: 9 },
  { name: 'John', age: 40 },
  { name: 'Ann', age: 19 },
  { name: 'Elisabeth', age: 16 }
];

const Exercise6 = () => {

  // Find the first person who is a teenager (age between 10 and 20)
  const firstTeenager = people.find(person => person.age >= 10 && person.age <= 20);

  // Find all people who are teenagers
  const allTeenagers = people.filter(person => person.age >= 10 && person.age <= 20);

  // Check if every person in the array is a teenager
  const areAllTeenagers = people.every(person => person.age >= 10 && person.age <= 20);

  // Check if any person in the array is a teenager
  const isAnyTeenager = people.some(person => person.age >= 10 && person.age <= 20);

  return (
    <div>
      <h2>Exercise 6: Array Operations</h2>
      
      <p>
        <strong>First Teenager Found:</strong> {firstTeenager ? firstTeenager.name : 'None found'}
      </p>

      <div>
        <strong>All Teenagers:</strong>
        <ul>
          {allTeenagers.map((person, index) => (
            <li key={index}>{person.name} ({person.age})</li>
          ))}
        </ul>
      </div>
      
      <p>
        <strong>Is every person a teenager?</strong> {String(areAllTeenagers)}
      </p>

      <p>
        <strong>Is any person a teenager?</strong> {String(isAnyTeenager)}
      </p>
    </div>
  );
};

export default Exercise6;