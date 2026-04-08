# Smart Price Tracker

A Node.js-based web scraping application that monitors product prices from e-commerce websites, stores historical data, and sends automated email alerts when prices drop below a defined threshold.

---

## 🚀 Features

* Track product prices from online stores
* Store price history in CSV format for analysis
* Configurable input for multiple products
* **Price alert system based on user-defined thresholds**
* **Email notifications using Nodemailer**
* Lightweight and scalable architecture

---

## 🛠️ Tech Stack

* Node.js
* Puppeteer
* Nodemailer
* JavaScript

---

## ⚙️ How It Works

1. User provides product details and target price in a configuration file
2. Puppeteer scrapes the product page and extracts price information
3. Price data is stored in CSV format for tracking trends
4. If price drops below threshold → **email alert is triggered**

---

## 📂 Project Structure

* `input/` → Configuration files
* `output/` → Stored price history
* `functions/` → Scraping and email logic
* `index.js` → Main execution script

---

## ▶️ Getting Started

1. Install dependencies:

   ```bash
   npm install
   ```

2. Configure product and email details in:

   ```bash
   input/settings.json
   ```

3. Run the application:

   ```bash
   node index.js
   ```

---

## 🔐 Email Configuration

To enable email alerts:

* Use a Gmail account
* Generate an **App Password** (not your normal password)
* Add credentials in `settings.json`

---

## 🔮 Future Improvements

* Add frontend dashboard (React)
* Visualize price trends using graphs
* Support multiple e-commerce platforms
* Add database integration

---

## 📌 Author

Developed and customized by **Keerthi Varsha**

---

## ⚠️ Disclaimer

This project is inspired by open-source implementations and has been extended with additional features such as price alerts and email notifications.
