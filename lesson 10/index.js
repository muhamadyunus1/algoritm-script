// let count1 = 1;
// while (count1 <= 5) {
//   console.log(count1);
//   count1++;
// }

// let counter = 1;
// while (counter <= 10) {
//   if (counter % 2 === 0) console.log(counter);
//   counter++;
// }

// let repeat = 0;
// while (repeat < 5) {
//   console.log("Salom");
//   repeat++;
// }

// let value = 10;
// while (value !== 0) {
//   console.log("Hozirgi n:", value);
//   value--;
// }

// let index = 1;
// let totalOdd = 0;
// while (index <= 100) {
//   if (index % 2 === 1) totalOdd += index;
//   index++;
// }
// console.log("Toq sonlar yig'indisi:", totalOdd);


// // ==========================================================


// let loopA = 1;
// do {
//   console.log(loopA);
//   loopA++;
// } while (loopA <= 5);

// let loopB = 1;
// do {
//   if (loopB % 2 === 0) console.log(loopB);
//   loopB++;
// } while (loopB <= 10);

// let repeatMsg = 0;
// do {
//   console.log("Hello, my friend!");
//   repeatMsg++;
// } while (repeatMsg < 3);

// let countdown = 10;
// do {
//   console.log(countdown);
//   countdown--;
// } while (countdown >= 1);

// let num = 1;
// let totalSum = 0;
// do {
//   totalSum += num;
//   console.log("e =", num, "sum =", totalSum);
//   num++;
// } while (totalSum <= 50);























// let a = +prompt("1-sonni kiriting:");
// let b = +prompt("2-sonni kiriting:");

// function qoshish(birinchiSon, ikkinchiSon) {
//     console.log("Natija:", birinchiSon + ikkinchiSon);
// }

// qoshish(a, b);

// let ism = "Ilhom";
// function salomBer(ism) {
//     console.log("Salom " + ism);
// }
// salomBer(ism);



// let a = +prompt('1son kriting')
// let b = +prompt('2son kriting')

// function qushish(birinchiSon,ikkinchiSon){
//     if (birinchiSon>ikkinchiSon)
//         console.log('birinchiSon kata');
//     else{
//         console.log('ikkinchiSon katta');
        
//     }
// }

 




let myName ='Ibrokhm'

function salomBer(ism){
    console.log("salom" + ism)
    salomBer(myName)
}
salomBer(myName)