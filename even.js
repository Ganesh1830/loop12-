// ******fizz buzz******* ##for loop## - exact number of iteration
// for (let i = 1; i <= 100; i++) {

//     if (i % 15 === 0) {
//         console.log("FizzBuzz");
//     } 
//     else if (i % 3 === 0) {
//         console.log("Fizz");
//     } 
//     else if (i % 5 === 0) { 
//         console.log("Buzz");
//     } 
//     else {
//         console.log(i);
//     }

// }
 
// ******EVEN ODD************
// for ( let num =1; num <= 20; num =num +1){

//     console.log (num);}
// for (let i = 1; i <= 20; i++) {
//     if (i % 2 === 0) {
//         console.log(i);
//     }
// }// in this code will run 20 times
// for (let i = 1; i <= 20; i= i+2){
//     console.log(i);


// }

//****** */ Prime num*****

// let num = Number(prompt("Enter the number"));
// let p = num > 1;

// for (let i = 2; i <= Math.sqrt(num) && p; i++) {
//     if (num % i === 0) {
//         p = false;
//     }
// }

// console.log(p ? "Prime" : "Not Prime");


// ***** prime 2 *****
let num = 16 ;
let count = 0;
for (let i =1; i<= num ;i++){
    if ( num % i ==0){
        count++;
    }
}
if (count ==2){
    console.log ("prime")
}
else {
    console.log ("not prime ")
}

// ***** prime 3*****

//   *** while loop*******(when you dont know exact number of iteration)

// let i =1 
// while (i<=10){
//     console.log(i);
//     i++;
// }

// ***** DO WHILE ******
// let i =1
// do{ 
//     console.log()
// // }
// function isPrime(num) {
//     if (num <= 1) {
//         return "Not Prime";
//     }

//     for (let i = 2; i <= Math.sqrt(num); i++) {
//         if (num % i === 0) {
//             return "Not Prime";
//         }
//     }

//     return "Prime";
// }

// // Example
// let number = 17;
// console.log(isPrime(number));
