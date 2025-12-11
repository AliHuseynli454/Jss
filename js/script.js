// function maxIndex(arr) {
//   let index = 0;
//   for (let i = 1; i < arr.length; i++) {
//     if (arr[i] > arr[index]) index = i;
//   }
//   return index;
// }

// console.log(maxIndex([2, 4, 5, 9, 1, 8]));

// const students = [
//   { name: "Elvin", grade: 91, age: 19 },
//   { name: "Leyla", grade: 45, age: 21 },
//   { name: "Aysel", grade: 78, age: 17 },
//   { name: "Kamran", grade: 39, age: 18 },
//   { name: "Rəşad", grade: 65, age: 23 }
// ];

// for (let i = 0; i < students.length; i++) {
//   if (students[i].grade > 60) {
//     console.log(students[i].name);
//   }
// }

// let best = students[0];
// for (let i = 1; i < students.length; i++) {
//   if (students[i].grade > best.grade) {
//     best = students[i];
//   }
// }
// console.log(best.name);

// let sum = 0;
// for (let s of students) {
//   sum += s.grade;
// }
// let average = sum / students.length;
// console.log(average);

// for (let s of students) {
//   let result;
//   if (s.grade >= 85) result = "Əla";
//   else if (s.grade >= 50) result = "Yaxşı";
//   else result = "Zəif";
//   console.log(s.name + " - " + result);
// }

// students
//   .filter(s => s.grade > 50 && s.age < 20)
//   .forEach(s => console.log(s.name));

//   let productsList = ["süd", "çörək", "yumurta", "qatıq", "pendir"];

// productsList.push("kərə yağı", "bal");

// productsList.shift();

// productsList.splice(1, 1, "meyvə şirəsi");

// console.log(productsList);

// let nums = [25, 10, 5, 90, 40, 70, 15];

// let maxNum = Math.max(...nums);
// let minNum = Math.min(...nums);

// nums = nums.filter(n => n !== maxNum && n !== minNum);

// nums.sort((a, b) => a - b);

// nums.unshift(3);
// nums.push(99);

// console.log(nums);

// const products = [
//   { name: "Laptop", price: 900 },
//   { name: "Mouse", price: 20 },
//   { name: "Keyboard", price: 50 },
//   { name: "Monitor", price: 120 }
// ];

// const firstExpensive = products.find(p => p.price > 50);
// console.log(firstExpensive);

// const students2 = [
//   { name: "Ali", age: 22 },
//   { name: "Aysu", age: 19 },
//   { name: "Murad", age: 17 },
//   { name: "Zeynəb", age: 21 }
// ];

// students2.sort((a, b) => a.age - b.age);
// console.log(students2);

// const reqemler = [1, 2, 3, 4, 5];

// function tekCem(arr) {
//   let cem = 0;
//   for (let n of arr) {
//     if (n % 2 !== 0) cem += n;
//   }
//   return cem;
// }

// console.log(tekCem(reqemler));

