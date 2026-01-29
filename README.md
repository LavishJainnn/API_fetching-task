# 🛍️ Product Listing App (React + Custom Hook)

A clean and beginner-friendly React project that demonstrates how to fetch and display data from an external API using a **custom React hook (`useFetch`)**.  
This app retrieves products from the Fake Store API (EscuelaJS) and displays them in a responsive grid layout with loading and error handling.
Live demmo: https://apifetchingsite.netlify.app/

---

## 🚀 Features

- 📡 Fetches real-time product data from an external API  
- 🔁 Reusable custom hook for data fetching (`useFetch`)  
- ⏳ Loading state handling  
- ❌ Error state handling  
- 🖼️ Product image preview  
- ✂️ Truncated description for better UI  
- 📱 Responsive grid layout  
- 🎨 Tailwind CSS for styling (optional but recommended)

---

## 🧠 Project Structure

<img width="503" height="212" alt="image" src="https://github.com/user-attachments/assets/79744138-e920-406b-88b9-8328632a4c95" />


---

## 📦 Installation & Setup

1. Clone the repository:
terminal:
git clone [https://github.com/your-username/product-listing-app.git](https://github.com/LavishJainnn/API_fetching-task.git)
cd product-listing-app
npm install
npm run dev

---

🔗 API Used: https://api.escuelajs.co/api/v1/products

---

Custom Hook: useFetch
The useFetch hook is responsible for:
Making the API request,
Managing loading, data, and error states,
Returning structured response for easy usage
  "const { data, loading, error } = useFetch(url);"
This makes your component cleaner and more maintainable.

---

🖥️ UI Logic

In App.jsx:
Shows Loading... while fetching data
Shows Error message if fetch fails
Displays product cards when data is available

Each card shows:
Product image
Title
Short description
Price

🎨 Styling

This project uses Tailwind CSS utility classes:
Example:
<div className="grid grid-cols-4 gap-4 p-4">

If Tailwind is not installed, you can replace classes with your own CSS.

🛠️ Tech Stack

React
JavaScript (ES6+)
Fetch API
Tailwind CSS (for styling)
Vite (recommended)

📌 Learning Outcome
This project helps you understand:
How to create and use custom hooks
API integration in React
State and side-effect management
Professional project structuring
Clean UI rendering logic

Perfect for:
Frontend beginners, React learners, and portfolio projects.

📄 License: This project is open-source and free to use for learning and personal projects.

✨ Author: Lavish Jain (Full Stack Developer)
