const numbers = [5, 10, 15, 20, 25];

const squaredNumbers = numbers.map(n => n ** 2);
console.log("Squared Numbers:", squaredNumbers);

const evenNumbers = numbers.filter(n => n % 2 === 0);
console.log("Even Numbers:", evenNumbers);

const sumNumbers = numbers.reduce((sum, n) => sum + n, 0);
console.log("Sum:", sumNumbers);

const students = [
  { id: 1, name: 'Alice', grade: 85 },
  { id: 2, name: 'Bob', grade: 75 },
  { id: 3, name: 'Charlie', grade: 95 },
  { id: 4, name: 'David', grade: 60 }
];

const studentNames = students.map(s => s.name);
console.log("Student Names:", studentNames);

const passedStudents = students.filter(s => s.grade >= 70);
console.log("Passed Students:", passedStudents);

const averageGrade =
  students.reduce((sum, s) => sum + s.grade, 0) / students.length;
console.log("Average Grade:", averageGrade);

const products = [
  { id: 1, name: 'Laptop', price: 800 },
  { id: 2, name: 'Mouse', price: 20 },
  { id: 3, name: 'Keyboard', price: 50 },
  { id: 4, name: 'Monitor', price: 150 }
];

const totalPrice = products
  .filter(p => p.price < 100)
  .map(p => ({ ...p, price: p.price * 2 }))
  .reduce((sum, p) => sum + p.price, 0);

console.log("Total Price:", totalPrice);
