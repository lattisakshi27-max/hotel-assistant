const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.post("/chat", (req, res) => {
  const msg = (req.body.message || "").toLowerCase();

  let reply = "Sorry, I didn't understand. Ask about rooms, price, booking, food, location or timings.";

  if (msg.includes("hello") || msg.includes("hi")) {
    reply = "Hello! Welcome to our Hotel Assistant. How can I help you?";
  }

  else if (msg.includes("price") || msg.includes("cost")) {
    reply = "Single Room: ₹1500/night\nDouble Room: ₹2500/night\nDeluxe Room: ₹3500/night";
  }

  else if (msg.includes("available") || msg.includes("room")) {
    reply = "Our demo rooms are Single, Double and Deluxe rooms. Ask about price or booking.";
  }

  else if (msg.includes("book") || msg.includes("reservation")) {
    reply = "For a demo booking, please contact our hotel reception. This chatbot does not make real reservations.";
  }

  else if (msg.includes("food") || msg.includes("restaurant")) {
    reply = "Our hotel provides breakfast, lunch and dinner.";
  }

  else if (msg.includes("location") || msg.includes("address")) {
    reply = "Demo Hotel Location: Bengaluru, Karnataka.";
  }

  else if (msg.includes("check in") || msg.includes("check-in")) {
    reply = "Check-in time is 12:00 PM.";
  }

  else if (msg.includes("check out") || msg.includes("check-out")) {
    reply = "Check-out time is 11:00 AM.";
  }

  else if (msg.includes("contact") || msg.includes("support")) {
    reply = "Please contact the hotel reception for assistance.";
  }

  else if (msg.includes("bye")) {
    reply = "Thank you for visiting. Have a nice day!";
  }

  res.json({ reply });
});

app.listen(5000, () => {
  console.log("Hotel backend running on port 5000");
});