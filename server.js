console.log("🚀 Twilio environment check...");
console.log("ACCOUNT SID:", process.env.TWILIO_ACCOUNT_SID);
console.log("VERIFY SID:", process.env.TWILIO_VERIFY_SID);
const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const twilio = require("twilio");

const app = express();
app.use(cors());
app.use(bodyParser.json());

const accountSid = process.env.TWILIO_ACCOUNT_SID;
const authToken = process.env.TWILIO_AUTH_TOKEN;
const verifySid = process.env.TWILIO_VERIFY_SID;
const client = twilio(accountSid, authToken);

app.post("/send-otp", async (req, res) => {
  const { phone } = req.body;
  try {
    const verification = await client.verify.v2
      .services(verifySid)
      .verifications.create({ to: phone, channel: "sms" });
    res.json({ success: true, sid: verification.sid });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
});

app.post("/verify-otp", async (req, res) => {
  const { phone, code } = req.body;
  try {
    const check = await client.verify.v2
      .services(verifySid)
      .verificationChecks.create({ to: phone, code });
    res.json({ success: check.status === "approved" });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
});

app.get("/", (req, res) => res.send("✅ Twilio server is running!"));
app.listen(10000, () => console.log("✅ Server running on port 10000"));
