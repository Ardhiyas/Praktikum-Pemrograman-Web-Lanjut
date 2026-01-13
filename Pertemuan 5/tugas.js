function minimal(a, b) {
  if (a < b) {
    return a;
  } else if (b < a) {
    return b;
  } else {
    return a; // Jika a dan b sama
  }
}
function findIndex(array, number) {
  for (let i = 0; i < array.length; i++) {
    if (array[i] === number) {
      return i;
    }
  }
  return -1;
}
console.log(minimal(3, 7));
console.log(minimal(5, 5));

console.log(findIndex([10, 20, 30], 20));
console.log(findIndex([1, 2, 3], 4));
