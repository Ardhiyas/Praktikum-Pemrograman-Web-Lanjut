// // //pure function
// const hitungLuasLingkaran = (jariJari) => {
//   return 3.14 * jariJari * jariJari;
// };

// console.log(hitungLuasLingkaran(5));
// console.log(hitungLuasLingkaran(10));
// console.log(hitungLuasLingkaran(15));
// console.log(hitungLuasLingkaran(20));

// const createPersonWithAge = (age, person) => {
//   return { ...person, age };
// };

// const person = { name: "Wahyu Ardhiyas" };

// const newPerson = createPersonWithAge(22, person);
// console.log({ person, newPerson });

// // //immutability
// const user = {
//   firstName: "Wahyu",
//   lastName: "Ardhiyas",
// };
// const CreateUserWithNewLastName = (newLastName, user) => {
//   return {
//     ...user,
//     lastName: newLastName,
//   };
// };
// const newUser = CreateUserWithNewLastName("Ardhiyas", user);
// console.log(newUser);

// // //rekursif
const countDown = (start) => {
  do {
    console.log(start);
    start -= 1; // harus mengurangi nilai start
  } while (start >= 0);
};

countDown(10);
const CountDown = (start) => {
  console.log(start);
  if (start > 0) {
    CountDown(start - 1); // panggil diri sendiri dengan nilai lebih kecil
  }
};

CountDown(10);
