const {
  uploadFile,
  readAll,
  readSingle,
  deleteFile,
} = require("../controller/fileController");
const fileRoute = require("express").Router();
const fileConfig = require("../Middleware/file");

// route.httprequest(path,middleware,controller)
fileRoute.post("/upload", fileConfig, uploadFile);

//to read all files
fileRoute.get(`/all`, readAll);

// read single file
fileRoute.get(`/single/:id`, readSingle);

// file delete
fileRoute.delete(`/delete/:id`, deleteFile);

module.exports = fileRoute;
