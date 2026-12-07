
const mongoose = require("mongoose");

const memberSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    role: {
        type: String,
        required: true
    },
    available: {
        type: Boolean,
        default: false
    }
});

module.exports = mongoose.model("Member", memberSchema);
