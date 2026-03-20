import cors from "cors"; // Import cors to handle Cross-Origin Resource Sharing (CORS)
import express from "express"; // Import Express framework to build APIs
import dotenv from "dotenv" // Import dotenv to load environment variables from the .env file
import { sendEmail } from "./utils/sendEmail.js"; // Import the sendEmail function for handling emails
import fs from "fs";


// ✅ Correct path to config.env
const envPath = "./backend/utils/config.env";

// ✅ Check and load environment variables
if (fs.existsSync(envPath)) {
  console.log("✅ Config File Exists: true");
  dotenv.config({ path: envPath });   //To load .env environment from congig .env file;

} else {
  console.log("❌ Config File Exists: false");
}

console.log("✅ Config File Exists:", fs.existsSync("./utils/config.env"));
if (fs.existsSync("./utils/config.env")) {
    console.log(fs.readFileSync("./utils/config.env", "utf8"));
}
const app = express(); // Initialize the Express application
const PORT = process.env.PORT || 4000; // Use the port from environment variables or default to 4000


// ✅ Log environment variables to verify if they are loaded correctly
console.log("🚀 ENV Variables:");
console.log("SMTP_HOST:", process.env.SMTP_HOST);
console.log("SMTP_PORT:", process.env.SMTP_PORT);
console.log("SMTP_SERVICE:", process.env.SMTP_SERVICE);
console.log("SMTP_MAIL:", process.env.SMTP_MAIL);
console.log("SMTP_PASSWORD:", process.env.SMTP_PASSWORD ? "Set" : "Not Set");
console.log("SMTP_SECURE:", process.env.SMTP_SECURE);







// ✅ Middleware setup to handle CORS and support JSON/URL-encoded bodies
app.use(cors({
    origin: [process.env.FRONTEND_URL], // Allow requests only from the specified frontend URL
    methods: ["POST"], // Allow only POST requests to prevent unwanted methods
    credentials: true, // Allow cookies or other credentials to be sent with requests
}));

app.use(express.json()); // Enable parsing of JSON bodies in incoming requests
app.use(express.urlencoded({ extended: true })); // Enable parsing of URL-encoded data

// ✅ API route for sending emails
app.post("/send/mail", async (req, res) => {
    const { name, email, message } = req.body; // Extract name, email, and message from request body

    // ✅ Validate that the required fields (name, email, message) are provided
    if (!name || !email || !message) {
        return res.status(400).json({
            success: false,
            message: "Please provide all required details (name, email, message).", // Send a message if required details are missing
        });
    }

    try {
        // ✅ Call the sendEmail function to send the email
        await sendEmail({
            email: "psamrudhi309@gmail.com", // Recipient email (Gym Admin)
            subject: "Gym Contact Inquiry", // Email subject
            message, // User's message
            userEmail: email, // Sender's email
        });

        // ✅ Send success response if email was sent successfully
        res.status(200).json({
            success: true,
            message: "Email sent successfully!",
        });
    } catch (error) {
        console.error(" Error sending email:", error.message); // Log any error that occurs

        //  Send error response if there was an issue while sending the email
        res.status(500).json({
            success: false,
            message: "Internal server error. Failed to send email.",
        });
    }
});

// ✅ Health check route to verify that the server is running
app.get("/", (req, res) => {
    res.send("Server is running! 🚀");
});

// ✅ Start the Express server and listen on the specified port
app.listen(PORT, () => {
    console.log(`🚀 Server listening on port ${PORT}`); // Log a message when the server starts
});
