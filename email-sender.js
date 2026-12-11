// Credentials come from .env (never committed). Run: npm run email
const nodemailer = require("nodemailer");

const { EMAIL_USER, EMAIL_PASS } = process.env;
if (!EMAIL_USER || !EMAIL_PASS) {
  console.error("Missing EMAIL_USER or EMAIL_PASS. Copy .env.example to .env and fill it in.");
  process.exit(1);
}

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: { user: EMAIL_USER, pass: EMAIL_PASS }, // Gmail needs an App Password, not your normal password
});

transporter.sendMail(
  {
    from: EMAIL_USER,
    to: EMAIL_USER, // send to yourself
    subject: "Sending Email using Node.js",
    text: "That was easy!",
  },
  (error, info) => {
    if (error) return console.error(error);
    console.log("Email sent: " + info.response);
  }
);
