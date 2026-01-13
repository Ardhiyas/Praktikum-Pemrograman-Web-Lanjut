// // function parameter
// function exponentsFormula(baseNumber, exponents) {
//   const result = baseNumber ** exponents;
//   console.log(`${baseNumber} ^ ${exponents} = ${result}`);
// }
// exponentsFormula(2);

function sum(...numbers) {
  let result = 0;
  for (let num of numbers) {
    result += num;
  }
  return result;
}

console.log(sum(1, 2, 3, 4, 5)); // ✅ Output: 15

// //arrow function
const multiply = (a, b) => a * b;
console.log(multiply(3, 4));
