const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bodyParser = require("body-parser");
const bcrypt = require("bcryptjs"); // Import bcryptjs for hashing passwords
const Razorpay = require("razorpay");
const crypto = require("crypto");
const Payment = require("./models/payment"); // Import Payment model
const nodemailer = require("nodemailer");

require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 5000;
app.use(cors({ origin: process.env.FRONTEND_URL })); // This allows requests only from the frontend


app.use(cors());
app.use(bodyParser.json());

// Set up the transporter for sending emails
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,       // Your Gmail address
    pass: process.env.EMAIL_PASS,       // Your App password (not Gmail login password)
  },
});

// MongoDB connection
mongoose
  .connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log("MongoDB connection error:", err));

// Define a schema for the user
const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String,
});

const User = mongoose.model("User", userSchema);

// Handle registration route
app.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Check if the email is already in use
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "Email already in use!" });
    }

    // Hash the password before saving
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create a new user
    const newUser = new User({ name, email, password: hashedPassword });
    await newUser.save();

    return res.status(201).json({ message: "Registration successful!" });
  } catch (err) {
    console.error("Error during registration:", err);
    return res.status(500).json({ message: "Server error" });
  }
});

// Razorpay instance initialization
const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

// Order creation route
app.post("/create-order", async (req, res) => {
  const { amount } = req.body;

  try {
    const options = {
      amount: amount * 100, // amount in paise (Razorpay requires paise, not INR)
      currency: "INR",
      receipt: `receipt_order_${Date.now()}`,
    };

    // Create the order on Razorpay
    const order = await razorpay.orders.create(options);
    res.status(200).json({ success: true, order });
  } catch (error) {
    console.error("Error creating Razorpay order:", error);
    res.status(500).json({ success: false, error: error.message || "Error creating order" });
  }
});

// Handle login route
app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    // Find the user by email
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "User not found!" });
    }

    // Compare the password with the hashed password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid credentials!" });
    }

    // Return a success response (you can also issue a JWT token here)
    return res.status(200).json({ message: "Login successful!" });
  } catch (err) {
    console.error("Error during login:", err);
    return res.status(500).json({ message: "Server error" });
  }
});

// Razorpay payment verification route
app.post("/payment-verification", async (req, res) => {
  const { razorpay_order_id, razorpay_payment_id, razorpay_signature, email, amount } = req.body;

  // Check if all required payment details are present
  if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature || !email || !amount) {
    return res.status(400).json({ success: false, message: "Missing payment details" });
  }

  const sign = razorpay_order_id + "|" + razorpay_payment_id;
  const expectedSignature = crypto
    .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
    .update(sign.toString())
    .digest("hex");

  // Compare the expected and received signature
  if (expectedSignature === razorpay_signature) {
    try {
      // Save payment details to MongoDB
      await Payment.create({
        razorpay_order_id,
        razorpay_payment_id,
        razorpay_signature,
        email,
        amount, // Pass the actual amount received from frontend
      });

      // Send payment receipt email
      const mailOptions = {
        from: `"Sky Fitness" <${process.env.EMAIL_USER}>`,  // Sender's email
        to: email,  // Recipient's email
        subject: "Payment Receipt - Sky Fitness",  // Email subject
        html: `
          <h2>Thank you for your payment!</h2>
          <p><strong>Order ID:</strong> ${razorpay_order_id}</p>
          <p><strong>Payment ID:</strong> ${razorpay_payment_id}</p>
          <p>We’ve received your payment of ₹${amount} and your gym plan is now active.</p>
          <p>Regards,<br/>Sky Fitness Team</p>
        `,
      };

      // Send email using async/await
      await transporter.sendMail(mailOptions);

      return res.status(200).json({ success: true, message: "Payment  verified successfully" });
    } catch (error) {
      console.error("Error saving payment or sending email:", error);
      return res.status(500).json({ success: false, message: "Error processing payment" });
    }
  } else {
    return res.status(400).json({ success: false, message: "Invalid signature" });
  }
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
