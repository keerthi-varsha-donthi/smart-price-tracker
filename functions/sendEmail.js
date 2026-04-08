const nodemailer = require("nodemailer");

function sendEmail(config, productName, currentPrice, targetPrice) {

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: config.email.sender,
      pass: config.email.password
    }
  });

  const mailOptions = {
    from: config.email.sender,
    to: config.email.receiver,
    subject: `🔥 Price Alert for ${productName}`,
    text: `Good news!\n\n${productName} price dropped to ${currentPrice}.\nTarget price was ${targetPrice}.\n\nCheck it now!`
  };

  transporter.sendMail(mailOptions, (error, info) => {
    if (error) {
      console.error("❌ Email error:", error);
    } else {
      console.log("📧 Email sent:", info.response);
    }
  });
}

module.exports = { sendEmail };