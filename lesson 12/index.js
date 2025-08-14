// 1. Function Declaration

// let firstName = "Eshmat";
// let lastName = "Toshmatov";

// getFullName(firstName, lastName)
// function getFullName(a, b) {
//     console.log(a, b);
// }

// 2. Function Expression

// let getFullName2 = function () {
//     console.log("Ali Valiyev");
// }
// getFullName2();

// 3. Arrow Function

// let getFullName3 = () => {
//     console.log("Soliin Salimov");
// }
// var getFullName3();



// let person = {
//     name: "Eshmat",
//     age: 20,
//     status: "Student",
//     address: "Namangan shahar"
// };

// for (let key in person) {
//     console.log(person[key]);
// }

// console.log(person.name);
// console.log(person.age);

// let age = "age";
// let status = "status";

// console.log(person[age]);
// console.log(person[status]);




// const run = () => {
//     requestAnimationFrame(run);
//     let e = elems[0];
//     const ax = (Math.cos(3 * frm) * rad * width) / height;
//     const ay = (Math.sin(4 * frm) * rad * height) / width;
//     e.x += (ax + pointer.x - e.x) / 
    
    
    
//     10;
//     e.y += (ay + pointer.y - e.y) / 10;
//     for (let i = 1; i < N; i++) {
//       let e = elems[i];
//       let ep = elems[i - 1];
//       const a = Math.atan2(e.y - ep.y, e.x - ep.x);
//       e.x += (ep.x - e.x + (Math.cos(a) * (100 - i)) / 5) / 4;
//       e.y += (ep.y - e.y + (Math.sin(a) * (100 - i)) / 5) / 4;
//       const s = (162 + 4 * (1 - i)) / 50;
//       e.use.setAttributeNS(
//         null,
//         "transform",
//         `translate(${(ep.x + e.x) / 2},${(ep.y + e.y) / 2}) rotate(${(180 / Math.PI) * a})`
//       );
//     }
//   };
  








// let student = {
//   firstName: "Eshmat",
//   lastName: "Toshmatov",
//   age: 20,
//   course: "Frontend"
// };

// console.log(student.firstName + " " + student.lastName + " " + student.age);

// // =================================================================================

// let data = {
//   name: "Phone",
//   model: "iPhone",
//   price: 700,
//   quantity: 8
// };

// let total = data.price * data.quantity;
// console.log("Umumiy narx: $" + total);

// // =========================================================

function pow(x, n) {
  let result = 1;
  for (let i = 0; i < n; i++) {
    result *= x;
  }
  return result;
}

console.log(pow(3, 2));
console.log(pow(3, 3)); 
console.log(pow(1, 100)); 

// ======================================

function min(a, b) {
  return a < b ? a : b;
}
console.log(`min(2, 5) == ${min(2, 5)}`);
console.log(`min(3, -1) == ${min(3, -1)}`);
console.log(`min(1, 1) == ${min(1, 1)}`);