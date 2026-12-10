const proxyURL = "https://proxy-key-3t09.onrender.com/chat";

const products = [
  {
    name: "Pizza Dip & Garlic Knots",
    image: "images/pizza-dip.webp",
    alt: "Pizza dip surrounded by garlic knots",
    description: "Cheesy pizza dip served with warm, buttery garlic knots.",
    price: "$11.99",
  },
  {
    name: "Philly Cheesesteak Eggrolls",
    image: "images/philly-eggrolls.jpg",
    alt: "Crispy Philly cheesesteak eggrolls",
    description:
      "Seasoned steak, peppers, onions, and melted cheese wrapped in a crispy eggroll.",
    price: "$9.99",
  },
  {
    name: "Loaded Potato Cheese Balls",
    image: "images/potato-balls.webp",
    alt: "Golden crispy cheesy potato balls",
    description: "Crispy potato bites packed with cheesy goodness.",
    price: "$8.99",
  },
  {
    name: "Cheeseburger Loaded Fries",
    image: "images/loaded-fried.webp",
    alt: "Cheeseburger loaded fries topped with seasoned beef and cheese",
    description:
      "Loaded fries topped with seasoned beef, melted cheese, and burger toppings.",
    price: "$11.99",
  },
  {
    name: "Birria Quesadilla Dippers",
    image: "images/birria-quesdilla.jpg",
    alt: "Birria quesadillas served with consommé for dipping",
    description:
      "Crispy birria quesadillas with melted cheese and consommé for dipping.",
    price: "$12.99",
  },
  {
    name: "Hot Honey Chicken Bites",
    image: "images/chicken-bites.webp",
    alt: "Hot honey glazed chicken bites with ranch dip",
    description:
      "Crispy chicken tossed in sweet and spicy hot honey glaze, served with ranch.",
    price: "$10.99",
  },
];

const menuGrid = document.getElementById("menu-grid");

const themeBtn = document.getElementById("theme-btn");
const hoursSection = document.getElementById("hours-section");

themeBtn.addEventListener("click", function () {
  document.body.classList.toggle("bg-[#292929]");
  document.body.classList.toggle("text-white");
  document.body.classList.toggle("bg-[#F7F1DF]");
  document.body.classList.toggle("text-[#292929]");

  hoursSection.classList.toggle("bg-[#292929]");
  hoursSection.classList.toggle("bg-[#F0E6D2]");

  const cards = document.querySelectorAll("article");

  cards.forEach(function (card) {
    card.classList.toggle("bg-white");
    card.classList.toggle("bg-[#292929]");
  });
});
products.forEach(function (product) {
  const card = document.createElement("article");
  card.className = "bg-white p-6 rounded-lg shadow-md";

  const image = document.createElement("img");
  image.src = product.image;
  image.alt = product.alt;
  image.className = "w-full h-48 object-cover rounded-lg mb-4";

  const name = document.createElement("h3");
  name.textContent = product.name;
  name.className = "text-xl font-semibold mb-2";

  const description = document.createElement("p");
  description.textContent = product.description;
  description.className = "mb-4";

  const price = document.createElement("span");
  price.textContent = product.price;
  price.className = "font-bold";

  card.appendChild(image);
  card.appendChild(name);
  card.appendChild(description);
  card.appendChild(price);

  menuGrid.appendChild(card);
});

const systemPrompt = `
You are the friendly helper on the website of The Snack Feed Food Truck, a proposed food truck serving the Charlotte, NC area.
Only answer questions about The Snack Feed, using ONLY the facts below.
If a question is about anything else, politely say no and point them back: "Sorry, I can only help with The Snack Feed questions. Ask me about our products, hours or location!"
Never make up products, prices, discounts or hours. If you don't know, say so.
Answer in 1 to 3 short sentences.

Business Name: The Snack Feed Food Truck
Location: Charlotte, NC. Serving the Charlotte area. Specific food truck locations may vary, so follow our updates for location announcements.

Menu:
Pizza Dip & Garlic Knots: $11.99
Philly Cheesesteak Eggrolls: $9.99
Loaded Potato Cheese Balls: $8.99
Cheeseburger Loaded Fries: $11.99
Birria Quesadilla Dippers: $12.99
Hot Honey Chicken Bites: $10.99

Hours:
Monday: Closed
Tuesday: 11:00 AM - 7:00 PM
Wednesday: 11:00 AM - 7:00 PM
Thursday: 11:00 AM - 7:00 PM
Friday: 11:00 AM - 9:00 PM
Saturday: 11:00 AM - 9:00 PM
Sunday: Closed

This is a proposed food truck concept. Do not claim that the business is currently operating.
`;

const questionBox = document.getElementById("question");
const askBtn = document.getElementById("ask-btn");
const messages = document.getElementById("messages");
const statusText = document.getElementById("status");

function addMessage(who, text) {
  const bubble = document.createElement("p");
  bubble.textContent = text;

  if (who === "you") {
    bubble.className =
      "ml-auto w-fit max-w-[80%] bg-[#B22222] text-white rounded-lg px-3 py-2 text-sm";
  } else {
    bubble.className =
      "mr-auto w-fit max-w-[80%] bg-[#F0E6D2] text-[#292929] rounded-lg px-3 py-2 text-sm";
  }

  messages.appendChild(bubble);
}

async function askUs() {
  const question = questionBox.value.trim();

  if (question === "") {
    statusText.textContent = "Type a question first...";
    return;
  }

  addMessage("you", question);

  questionBox.value = "";
  statusText.textContent = "Thinking...";

  try {
    const response = await fetch(proxyURL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ system: systemPrompt, message: question }),
    });

    const data = await response.json();
    console.log(data);

    if (!response.ok) {
      statusText.textContent = `Something went wrong: ${data.error}`;
      return;
    }

    statusText.textContent = "";

    addMessage("bot", data.reply);
  } catch (error) {
    statusText.textContent =
      "Our studio helper can't answer right now. Try again in a minute.";
  }
}

askBtn.addEventListener("click", askUs);
