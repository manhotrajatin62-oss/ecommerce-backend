require("dotenv").config()
const mongoose = require("mongoose");

const connectToDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("Mongo db connected")
    } catch (err) {
        console.log("mongo db connection failed", err);
        process.exit(1)
    }
}

module.exports = connectToDB