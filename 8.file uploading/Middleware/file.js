const express = require("express");
const path = require("path");
const multer = require("multer"); // file upload npm package

// storage and filename
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "Documents/");
  },
  filename: (req, file, cb) => {
    // cb(null, file.originalname); // this will save the file with its original name
    cb(null, `doc-${Date.now()}${path.extname(file.originalname)}`); // this will save the file with a unique name(date stamp) also keeping the file extension
  },
});

//multer config
const fileConfig = multer({
  storage: storage,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB
}).single("mFile");

module.exports = fileConfig;
