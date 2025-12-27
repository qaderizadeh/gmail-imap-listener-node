# gmail-imap-listener-node

A simple Node.js application that connects to Gmail via IMAP and prints the latest email’s subject, text, and date.  
This project is intended for testing and learning how to listen for incoming emails without using Google Cloud or Gmail API quotas.

## 🚀 Features
- Connects to Gmail via IMAP
- Fetches the latest email
- Prints subject, plain text body, and date
- Minimal setup, no Google Cloud project required

## 📦 Installation
```bash
git clone https://github.com/qaderizadeh/gmail-imap-listener-node.git
cd gmail-imap-listener-node
npm install
```

## ⚙️ Configuration
1. Enable IMAP in your Gmail settings.
2. If you use 2FA, generate an **App Password** in Google Account → Security → App passwords.
3. Update `index.js` with your Gmail address and password/app password.

## ▶️ Usage
```bash
node index.js
```

The app will connect to Gmail and print the latest email’s subject, text, and date.

## 📚 Notes
- For production, consider using OAuth2 instead of passwords.
- This project is for testing and educational purposes only.

## 🛠 Tech Stack
- Node.js
- [imap](https://www.npmjs.com/package/imap)
- [mailparser](https://www.npmjs.com/package/mailparser)

## 📄 License
MIT
