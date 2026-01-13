// object
const spaceShip = {
  name: "Space Explorer",
  manufacturer: "SpaceX",
  maxSpeed: 1000,
  type: "Explorer",
  color: "Black",
};

spaceShip.color = "White";
spaceShip["maxSpeed"] = 1300;
delete spaceShip.manufacturer;
console.log(spaceShip);

//array
let myArray = ["Cokelat", 42.5, 22, true, "Programming"];
console.log(myArray[0]);
console.log(myArray[1]);
console.log(myArray[2]);
console.log(myArray[3]);
console.log(myArray[4]);
console.log("Panjang Array: " + myArray.length);
