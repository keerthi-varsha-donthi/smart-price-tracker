// Smart Price Tracker - Main Script

// Import required modules
const fs = require('fs');
const { getPrice } = require('./functions/getPrice');

// Load configuration file
const config = require('./input/settings.json');

console.log("🚀 Smart Price Tracker Started...\n");

// Generate timestamp
const now = new Date();
const formattedDate = now.toLocaleDateString();
const formattedTime = now.toLocaleTimeString();

// Loop through all tracked products
for (let i = 0; i < config.products.length; i++) {

  const item = config.products[i];
  const productName = item.productName;
  const siteName = item.siteName;
  const quantity = item.productQuantity;

  console.log(`🔍 Tracking product: ${productName}`);

  // Fetch price using helper function
  getPrice(config, i).then(currentPrice => {

    console.log(`💰 Current Price: ${currentPrice}`);
    console.log(`⏱️ Checked at: ${formattedDate} ${formattedTime}\n`);

    // Prepare CSV data line
    const logEntry = `${formattedDate} ${formattedTime},${siteName},${quantity},${currentPrice}\n`;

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