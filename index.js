// index.js

const cors = require("cors");
require("dotenv").config();
const express = require("express");
const stripe = require("stripe")(process.env.STRIPE_SECRET_KEY);

const app = express();

app.use(cors({ origin: "*" }));
app.use(express.json());

// Route PaymentIntent
app.post("/create-payment-intent", async (req, res) => {
  try {
    const amount = req.body.amount;

    if (!amount) {
      return res.status(400).send({ error: "Amount manquant" });
    }

    const paymentIntent = await stripe.paymentIntents.create({
      amount: amount * 100,
      currency: "eur",
    });

    res.send({
      clientSecret: paymentIntent.client_secret,
    });
  } catch (err) {
    console.error("Erreur Stripe :", err);
    res.status(500).send({ error: err.message });
  }
});

// Render utilisera PORT automatiquement
const port = process.env.PORT || 10000;
app.listen(port, () => console.log("Serveur Stripe lancé sur port " + port));
