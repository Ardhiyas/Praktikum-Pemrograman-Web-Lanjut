// CONSTRUKTOR FUNCTION
// function Car(brand, color, maxSpeed, classicNumber) {
//   this.brand = brand;
//   this.color = color;
//   this.maxSpeed = maxSpeed;
//   this.classicNumber = classicNumber;
// }
// Car.prototype.drive = function () {
//   console.log(`${this.brand} ${this.color} is driving`);
// };
// Car.prototype.reverse = function () {
//   console.log(`${this.brand} ${this.color} is reversing`);
// };
// Car.prototype.turning = function () {
//   console.log(`${this.brand} ${this.color} is turning`);
// };

// const car1 = new Car("Toyota", "Red", 200, "1234");
// const car2 = new Car("Honda", "Blue", 180, "5678");
// const car3 = new Car("Mitsubishi", "Black", 220, "9012");

// console.log(car1);
// console.log(car2);
// console.log(car3);

// car1.drive();
// car2.reverse();
// car3.turning();

//PROPERTI
// class Car {
//   constructor(brand, color, maxSpeed, classicNumber) {
//     this.brand = brand;
//     this.color = color;
//     this.maxSpeed = maxSpeed;
//     this.classicNumber = classicNumber;
//   }
// }

// const car1 = new Car("Toyota", "Red", 200, "1234");
// const car2 = new Car("Honda", "Blue", 180, "5678");
// const car3 = new Car("Mitsubishi", "Black", 220, "9012");

// console.log(car1);
// console.log(car2);
// console.log(car3);

// METHOD
// class Car {
//   constructor(brand, color, maxSpeed) {
//     this.brand = brand;
//     this.color = color;
//     this.maxSpeed = maxSpeed;
//     this._chassisNumber = this._generateChassisNumber();
//   }

//   get chassisNumber() {
//     return this._chassisNumber;
//   }
//   set chassisNumber(chassisNumber) {
//     console.log("You are not allowed to change the chassis number directly.");
//   }

//   // Method
//   drive() {
//     console.log(`${this.brand} ${this.color} is driving`);
//   }

//   reverse() {
//     console.log(`${this.brand} ${this.color} is reversing`);
//   }

//   turn(direction) {
//     console.log(`${this.brand} ${this.color} is turning ${direction}`);
//   }

//   _generateChassisNumber() {
//     return `${this.brand}-${Math.floor(Math.random() * 1000)}`;
//   }
// }

// const car = new Car("Toyota", "Red", 200);
// console.log("Nomor Sasis Awal:", car.chassisNumber);
// car.chassisNumber = "Toyota";
// console.log("Nomor Sasis Setelah Dicoba Diubah:", car.chassisNumber);
// // console.log(car._generateChassisNumber());

// INHERITANCE;
function MailService() {
  this.sender = "sender"; // Default sender
}

MailService.prototype.sendMessage = function (message, receiver) {
  console.log(`${this.sender} sent ${message} to ${receiver}`);
};

function WhatsAppService(sender) {
  MailService.call(this);
  this.sender = sender;
}

// Mewarisi prototype dari MailService
WhatsAppService.prototype = Object.create(MailService.prototype);
WhatsAppService.prototype.constructor = WhatsAppService;
WhatsAppService.prototype.sendBroadcast = function (message, receivers) {
  for (const receiver of receivers) {
    // Menggunakan 'receiver' untuk setiap elemen di array 'receivers'
    this.sendMessage(message, receiver);
  }
};

function EmailService(sender) {
  MailService.call(this);
  this.sender = sender;
}

EmailService.prototype = Object.create(MailService.prototype);
EmailService.prototype.constructor = EmailService;

EmailService.prototype.sendDelayMessage = function (message, receiver, delay) {
  setTimeout(() => {
    this.sendMessage(message, receiver);
  }, delay);
};

// --- Inisialisasi dan Pengujian ---
const whatsapp = new WhatsAppService("+6203852240499");
const email = new EmailService("ardhiyasss88gmail.com");

whatsapp.sendMessage("Halo", "Ardhiyas");
whatsapp.sendBroadcast("Halo, ini pesan siaran!", [
  "+6281234567890",
  "+6282345678901",
]);

email.sendMessage("Halo", "Ardhiyas");
email.sendDelayMessage(
  "Halo, ini pesan tertunda!",
  "penerima_email@contoh.com",
  3000
);
