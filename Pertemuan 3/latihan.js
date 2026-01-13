// block statement
// let x = 10;
// if (x > 5) {
//   let y = x * 2;
//   console.log(y);
// } else {
//   let z = x + 2;
//   console.log(z);
// }

// conditional expression
//if else statement
// let language = "French";
// let greeting = "Selamat Pagi";
// if (language === "English") {
//   greeting = "Good Morning";
// } else if (language === "French") {
//   greeting = "Bonjour";
// } else if (language === "Japanese") {
//   greeting = "Ohayou Gozaimasu";
// }
// console.log(greeting);

//switch case statement
let language = "Javanese";
let greeting = null;
switch (language) {
  case "English":
    greeting = "Good Morning";
    break;
  case "French":
    greeting = "Bonjour";
    break;
  case "Javanese":
    greeting = "Sugeng enjing";
    break;
  default:
    greeting = "Selamat Pagi";
}
console.log(greeting);
