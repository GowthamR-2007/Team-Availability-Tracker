
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");
const path = require("path");

const Member = require("./models/Member");

dotenv.config({ path: path.join(__dirname, ".env") });

const app = express();

app.use(cors());
app.use(express.json());

// Serve frontend
app.use(express.static(path.join(__dirname, "../public")));

// Connect MongoDB
mongoose.connect(process.env.MONGO_URI)
    .then(async () => {
        console.log("MongoDB Connected Successfully!");

        // Insert sample members if database is empty
        const count = await Member.countDocuments();

        if (count === 0) {
            await Member.insertMany([
                { name: "Arun", role: "Frontend Developer", available: true },
                { name: "Priya", role: "Backend Developer", available: false },
                { name: "Karthik", role: "UI/UX Designer", available: true },
                { name: "Divya", role: "Full Stack Developer", available: true },
                { name: "Rahul", role: "Database Administrator", available: false },
                { name: "Sneha", role: "Software Tester", available: true },
                { name: "Vijay", role: "Project Manager", available: false },
                { name: "Meena", role: "Developer", available: true }
            ]);

            console.log("Sample Members Added!");
        }
    })
    .catch((error) => {
        console.error("MongoDB Connection Error:", error.message);
    });

// GET all members
app.get("/members", async (req, res) => {
    try {
        const members = await Member.find();
        res.json(members);
    } catch (error) {
        res.status(500).json({ message: "Failed to fetch members" });
    }
});

// PATCH availability
app.patch("/members/:id", async (req, res) => {
    try {
        const { available } = req.body;

        if (typeof available !== "boolean") {
            return res.status(400).json({
                message: "Available must be true or false"
            });
        }

        const member = await Member.findByIdAndUpdate(
            req.params.id,
            { available },
            { new: true, runValidators: true }
        );

        if (!member) {
            return res.status(404).json({
                message: "Member not found"
            });
        }

        res.json(member);

    } catch (error) {
        res.status(500).json({
            message: "Failed to update availability"
        });
    }
});

// Start server after database connection
mongoose.connection.once("open", () => {
    const PORT = process.env.PORT || 5000;

    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
});
