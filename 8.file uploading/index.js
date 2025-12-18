const express = require("express");
require("dotenv").config();
const cors = require("cors");
const { StatusCodes } = require("http-status-codes");
const PORT = process.env.PORT;
const connectDb = require("./db/dbConfig");

const app = express();
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use(cors());

// static directory
app.use(express.static("./Documents"));

app.get("/", async (req, res) => {
  try {
    res
      .status(StatusCodes.OK)
      .json({ status: true, message: "Welcome to file API" });
  } catch (err) {
    return res
      .status(StatusCodesatusCodes.INTERNAL_SERVER_ERROR)
      .json({ status: false, message: err.message });
  }
});

app.use(`/api/file`, require("./Route/fileRoute"));

app.all("*", async (req, res) => {
  try {
    res
      .status(StatusCodes.NOT_FOUND)
      .json({ status: false, message: "Route not found" });
  } catch (err) {
    return res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ status: false, message: err.message });
  }
});

app.listen(PORT, () => {
  connectDb();
  console.log(`Server is connected and running @ http://localhost:${PORT}`);
});
