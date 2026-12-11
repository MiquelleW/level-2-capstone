# The Snack Feed Food Truck Site

The Snack Feed is a food truck concept based in Charlotte, NC. The website features a savory snack menu, business information, and an AI chatbot to help visitors learn more about the food truck.

- **Live Site** [The Snack Feed Food Truck Site](https://miquellew.github.io/level-2-capstone/)
- **Repo** [github.com/MiquelleW/level-2-capstone](https://github.com/MiquelleW/level-2-capstone)

![The Snack Feed Food Truck home page](images/hero.png)

## Theme

The Snack Feed is a food truck in Charlotte, NC, offering creative savory snacks inspired by popular food trends. The menu features six items, including Philly Cheesesteak Eggrolls, Birria Quesadilla Dippers, and Hot Honey Chicken Bites

The page shows:

- 6 menu items with descriptions and prices
- Business hours and location information.
- An AI chatbot helper that answers questions about the food truck.

## How the chatbot works

1. The user asks a question and clicks **Ask Us**.
2. `script.js` sends the question and system prompt to the **proxy-key** server on Render.
3. **proxy-key** adds my Gemini key and asks Gemini.
4. The answer comes back and shows up in the message bubble.

> My API key is not in my repo. It only lives on Render.

## System Prompt

- Answers **only** questions about The Snack Feed Food Truck.
- Use only facts that I gave it, never makes up prices or locations.
- Politely says no to anything else.

## My Challenges

| Challenge | What it does               | Where the code is             |
| --------- | -------------------------- | ----------------------------- |
| A         | Builds product cards w/ JS | `showProducts(list)`          |
| G         | Theme Button               | A button swaps light and dark |

## Built With

- HTML
- Tailwind CSS
- Javascript (`fetch`, `async/await`)
- My proxy-key server on Render + Gemini
