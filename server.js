const express = require("express");
const axios = require("axios");

const app = express();
app.use(express.json());

// ================= CONFIG =================

const VERIFY_TOKEN = "mediguide123";
const PHONE_NUMBER_ID = "1084141721459464";

// Replace with your own Meta WhatsApp Access Token
const ACCESS_TOKEN = "EAAg3dq1xfZBkBRk3ZCOjxKxNXRM9MZCEZCGtSZBk4wxytLDMZCsZAqXwmM0ZCoDQCMNq8Om70pu0dwSH3kMvzZBZAd1UBvriFLya73JFZAy7AferZCTR39CBwisVX2m5nsMlONDwjDlSUaAWIqc6qlbJtBhZAd5El8kPfNsz3w3dtUuZBrViVtWV2ZANt2EPOEBFd5x2QZDZD";

// ================= HOME =================

app.get("/", (req, res) => {
    res.send("NEW SERVER 123");
});

// ================= WEBHOOK VERIFY =================

app.get("/webhook", (req, res) => {

    const mode = req.query["hub.mode"];
    const token = req.query["hub.verify_token"];
    const challenge = req.query["hub.challenge"];

    if (mode === "subscribe" && token === VERIFY_TOKEN) {
        return res.status(200).send(challenge);
    }

    return res.sendStatus(403);

});

// ================= RECEIVE MESSAGE =================

app.post("/webhook", async (req, res) => {

    try {

        const message =
            req.body.entry?.[0]?.changes?.[0]?.value?.messages?.[0];

        if (!message) {
            return res.sendStatus(200);
        }

        const from = message.from;
        const userText = (message.text?.body || "").trim().toLowerCase();
        console.log("Received:", userText);

        let reply = "";

        if (userText === "hi" || userText === "hello") {

            reply =
`Welcome to MediGuide AI

Please tell me your problem:

1. Fever
2. Cough
3. Headache
4. Cold
5. Stomach Pain
6. Vomiting`;

        }

        else if (userText === "1" || userText === "fever") {

            reply =
`Fever Advice

Drink plenty of water
Take rest
Use Paracetamol if appropriate
Visit doctor if fever lasts more than 2 days`;

        }

        else if (userText === "2" || userText === "cough") {

            reply =
`Cough Advice

Drink warm water
Take steam
Avoid cold drinks
Visit doctor if cough continues`;

        }

        else if (userText === "3" || userText === "headache") {

            reply =
`Headache Advice

Drink water
Take rest
Reduce screen time
Visit doctor if severe`;

        }

        else if (userText === "4" || userText === "cold") {

            reply =
`Cold Advice

Steam inhalation
Drink warm water
Take rest`;

        }

        else if (userText === "5" || userText === "stomach pain" || userText === "stomach") {

            reply =
`Stomach Pain Advice

Eat light food
Drink ORS
Avoid spicy food
Visit doctor if severe`;

        }

        else if (userText === "6" || userText === "vomiting") {

            reply =
`Vomiting Advice

Drink ORS
Take small sips of water
Take rest
Visit doctor if vomiting continues`;

        }

        else {

            reply =
`Please type:

Hi
Fever
Cough
Headache
Cold
Stomach Pain
Vomiting`;

        }

        await axios.post(

            `https://graph.facebook.com/v25.0/${PHONE_NUMBER_ID}/messages`,

            {
                messaging_product: "whatsapp",
                to: from,
                text: {
                    body: reply
                }
            },

            {
                headers: {
                    Authorization: `Bearer ${ACCESS_TOKEN}`,
                    "Content-Type": "application/json"
                }
            }

        );

        res.sendStatus(200);

    }

    catch (error) {

        console.log(error.response?.data || error.message);

        res.sendStatus(500);

    }

});

// ================= START SERVER =================

app.listen(3000, () => {

    console.log("PHASE1 NEW CODE RUNNING");

});
