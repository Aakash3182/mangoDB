const mongoose = require("mongoose");
const path = require("path");
const fileSchema = new mongoose.Schema(
  {
    fieldname: {
      type: String,
      trim: true,
      required: true,
    },
    originalname: {
      type: String,
      trim: true,
      required: true,
    },
    encoding: {
      type: String,
      trim: true,
      required: true,
    },
    mimetype: {
      type: String,
      trim: true,
      required: true,
    },
    destination: {
      type: String,
      trim: true,
      required: true,
    },
    filename: {
      type: String,
      trim: true,
      required: true,
    },
    path: {
      type: String,
      trim: true,
      required: true,
    },
    size: {
      type: Number,
      trim: true,
    },
  },
  {
    collection: "files",
    timestamps: true,
  }
);
module.exports = mongoose.model("MFile", fileSchema);
