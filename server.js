const express = require("express");
const axios = require("axios");

const app = express();
app.use(express.json());

const VERIFY_TOKEN = "mediguide123";
const PHONE_NUMBER_ID = "1084141721459464";
const ACCESS_TOKEN = "EAAg3dq1xfZBkBRk3ZCOjxKxNXRM9MZCEZCGtSZBk4wxytLDMZCsZAqXwmM0ZCoDQCMNq8Om70pu0dwSH3kMvzZBZAd1UBvriFLya73JFZAy7AferZCTR39CBwisVX2m5nsMlONDwjDlSUaAWIqc6qlbJtBhZAd5El8kPfNsz3w3dtUuZBrViVtWV2ZANt2EPOEBFd5x2QZDZD";

// Home
app.get("/", (req, res) => {
    res.send("Health Bot Server Running");
});

// Webhook Verification
app.get("/webhook", (req, res) => {
    const mode = req.query["hub.mode"];
    const token = req.query["hub.verify_token"];
    const challenge = req.query["hub.challenge"];

    if (mode === "subscribe" && token === VERIFY_TOKEN) {
        return res.status(200).send(challenge);
    }

    return res.sendStatus(403);
});

// Receive WhatsApp messages
app.post("/webhook", async (req, res) => {
    try {
        const message =
            req.body.entry?.[0]?.changes?.[0]?.value?.messages?.[0];

        if (message) {
            const from = message.from;

            await axios.post(
                `https://graph.facebook.com/v25.0/${PHONE_NUMBER_ID}/messages`,
                {
                    messaging_product: "whatsapp",
                    to: from,
                    text: {
                        body: "Hello! Welcome to MediGuide."
                    }
                },
                {
                    headers: {
                        Authorization: `Bearer ${ACCESS_TOKEN}`,
                        "Content-Type": "application/json"
                    }
                }
            );
        }

        res.sendStatus(200);

    } catch (error) {
        console.log(error.response?.data || error.message);
        res.sendStatus(500);
    }
});

// Start server
app.listen(3000, () => {
    console.log("Server running on port 3000");
});