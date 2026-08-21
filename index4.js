const books = [
  {
    title: "The Alchemist",
    price: 500,
    image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400"
  },
  {
    title: "Atomic Habits",
    price: 450,
    image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400"
  }
]
const parent = document.getElementById("root");
books.forEach((book) => {
  const child = document.createElement("div");
  child.setAttribute("class", "card");
  const image = document.createElement("img");
  image.setAttribute("src", book.image);
  image.setAttribute("alt", book.title);
  const h2 = document.createElement("h2");
  h2.innerText = book.title;
  const price = document.createElement("p");
  price.innerText = `Price: ₹${book.price}`;
  child.appendChild(image);
  child.appendChild(h2);
  child.appendChild(price);
  parent.appendChild(child);
});