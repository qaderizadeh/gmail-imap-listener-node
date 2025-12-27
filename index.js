const fs = require("fs");
const Imap = require("imap");
const { simpleParser } = require("mailparser");

const imap = new Imap({
  user: "your_email@gmail.com",
  password: "your_app_password", // use App Password if 2FA enabled
  host: "imap.gmail.com",
  port: 993,
  tls: true,
  // Critical: explicitly load Alpine’s CA bundle and set SNI
  tlsOptions: {
    ca: [fs.readFileSync("/etc/ssl/certs/ca-certificates.crt")],
    servername: "imap.gmail.com", // SNI — fixes cert mismatch in some environments
    rejectUnauthorized: true,
  },
});

function openInbox(cb) {
  imap.openBox("INBOX", true, cb);
}

imap.once("ready", () => {
  openInbox((err, box) => {
    if (err) throw err;

    // Fetch the latest email
    const f = imap.seq.fetch(box.messages.total + ":*", {
      bodies: "",
      struct: true,
    });

    f.on("message", (msg) => {
      msg.on("body", async (stream) => {
        const parsed = await simpleParser(stream);
        console.log("📅 Date:", parsed.date);
        console.log("📧 Subject:", parsed.subject);
        console.log("📝 Text:", parsed.text);
      });
    });

    f.once("error", (err) => {
      console.log("Fetch error: " + err);
    });

    f.once("end", () => {
      console.log("Done fetching latest email.");
      imap.end();
    });
  });
});

imap.once("error", (err) => {
  console.log(err);
});

imap.once("end", () => {
  console.log("Connection ended");
});

imap.connect();
