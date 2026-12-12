
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const Enquiry = require("./models/Enquiry");

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("Backend server is working!");
});

app.post("/api/enquiries", async (req, res) => {
    try {
        const enquiry = await Enquiry.create(req.body);
        res.status(201).json({
            message: "Enquiry saved successfully",
            data: enquiry,
        });
    } catch (error) {
        const status = error.name === "ValidationError" ? 400 : 500;
        res.status(status).json({ error: error.message });
    }
});

app.get("/api/enquiries", async (req, res) => {
    try {
        const enquiries = await Enquiry.find().sort({ createdAt: -1 });
        res.json(enquiries);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

const PORT = process.env.PORT || 5000;

connectDB().then(() => {
    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
});
