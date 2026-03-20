// Import required modules
import nodemailer from "nodemailer"; // Import nodemailer to send emails
import dotenv from "dotenv"; // Load environment variables from the .env file




dotenv.config({ path: "./utils/config.env" }); //To load .env environment from congig .env file;

 // Load environment variables from the correct .env file


// ✅ Function to send an email using nodemailer
export const sendEmail = async (options) => {
    try {
        // ✅ Debugging: Log SMTP configuration to check if it's being loaded correctly
        console.log(" SMTP Config:", {
            host: process.env.SMTP_HOST,
            port: process.env.SMTP_PORT,
            service: process.env.SMTP_SERVICE,
            user: process.env.SMTP_MAIL,
            password: process.env.SMTP_PASSWORD ? "********" : "Not Set", // Mask password for security
        });

        // ✅ Create a transporter object using nodemailer with SMTP settings from .env
        const transporter = nodemailer.createTransport({
            host: process.env.SMTP_HOST, // SMTP host (Gmail in this case)
            port: Number(process.env.SMTP_PORT), // SMTP port (587 for TLS, 465 for SSL)
            service: process.env.SMTP_SERVICE || undefined, // The email service provider (e.g., Gmail)
            secure: false, // Set to false for TLS (port 587), true for SSL (port 465)
            auth: {
                user: process.env.SMTP_MAIL, // The email address to send the email from
                pass: process.env.SMTP_PASSWORD, // The app password for Gmail
            },
        });

        // ✅ Verify the connection with the SMTP server
        await transporter.verify();
        console.log("✅ SMTP Server is ready to send emails!");

        // ✅ Set up mail options (recipient, subject, message)
        const mailOptions = {
            from: `"No Reply" <${process.env.SMTP_MAIL}>`, // Sender's email address
            to: options.email, // Recipient's email
            subject: options.subject, // Email subject
            text: `${options.message} \n\nFrom: ${options.userEmail}`, // Email body with user's message and email
        };

        // ✅ Send the email
        const info = await transporter.sendMail(mailOptions);
        console.log(`✅ Email sent successfully! Message ID: ${info.messageId}`);
    } catch (error) {
        console.error(" Error sending email:", error.message); // Log any error during the sending process
    }
    
};
