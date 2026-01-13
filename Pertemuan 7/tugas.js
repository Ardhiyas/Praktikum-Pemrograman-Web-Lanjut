const books = [
  { title: "Harry Potter", author: "J.K. Rowling", sales: 1200000 },
  { title: "The Alchemist", author: "Paulo Coelho", sales: 800000 },
  { title: "Atomic Habits", author: "James Clear", sales: 1500000 },
  { title: "Laskar Pelangi", author: "Andrea Hirata", sales: 600000 },
];

const greatAuthors = books
  .filter((book) => book.sales > 1000000)
  .map(
    (book) =>
      `${book.author} adalah penulis buku ${book.title} yang sangat hebat!`
  );

console.log(greatAuthors);
