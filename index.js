// Smart Price Tracker - Main Script

const { sendEmail } = require('./functions/sendEmail');

// Import required modules
const fs = require('fs');
const { getPrice } = require('./functions/getPrice');

// Ensure output folder exists
if (!fs.existsSync('./output')) {
  fs.mkdirSync('./output');
}

// Load configuration file
const config = require('./input/settings.json');

console.log("🚀 Smart Price Tracker Started...\n");

// Loop through all tracked products
for (let i = 0; i < config.products.length; i++) {

  const item = config.products[i];
  const productName = item.productName;
  const siteName = item.siteName;
  const quantity = item.productQuantity;
  const targetPrice = item.targetPrice;

  console.log(`🔍 Tracking product: ${productName}`);

  // Fetch price using helper function
  getPrice(config, i).then(currentPrice => {

    // Generate timestamp
    const now = new Date();
    const formattedDate = now.toLocaleDateString();
    const formattedTime = now.toLocaleTimeString();

    console.log(`💰 Current Price: ${currentPrice}`);
    console.log(`⏱️ Checked at: ${formattedDate} ${formattedTime}`);

    // ✅ Convert price string → number (VERY IMPORTANT)
    let numericPrice;

    if (typeof currentPrice === "string") {
      numericPrice = parseFloat(currentPrice.replace(/[₹,]/g, ""));
    } else {
      numericPrice = currentPrice;
    }

    // 🔔 PRICE ALERT FEATURE
    if (targetPrice && numericPrice <= targetPrice) {
      console.log("🚨 PRICE ALERT!");
      console.log(`🔥 ${productName} is below target price (${targetPrice})`);

      // Send email alert
      sendEmail(config, productName, numericPrice, targetPrice);
    }

    console.log("");

    // Prepare CSV data line
    const logEntry = `${formattedDate} ${formattedTime},${siteName},${quantity},${numericPrice}\n`;

    // Save data into CSV file
    fs.appendFile(
      `./output/${productName}.csv`,
      logEntry,
      (error) => {
        if (error) {
          console.error("❌ Error saving data:", error);
        } else {
          console.log(`✅ Data saved for ${productName}\n`);
        }
      }
    );

  }).catch(err => {
    console.error(`❌ Failed to fetch price for ${productName}:`, err);
  });
}