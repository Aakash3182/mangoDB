const { StatusCodes } = require("http-status-codes");
const fs = require("fs");
const MFile = require("../model/fileModel");

//upload file
const uploadFile = async (req, res) => {
  try {
    let data = req.file;
    // res.json({ data });

    //file exists in db or not , we will validate it
    let fExists = await MFile.findOne({ originalname: data.originalname });
    if (fExists) {
      // delete the files
      fs.unlinkSync(data.path);

      return res
        .status(StatusCodes.CONFLICT)
        .json({ status: false, msg: "file already exists" });
    }

    let newfile = await MFile.create(data);
    res
      .status(StatusCodes.ACCEPTED)
      .json({ status: true, msg: "upoaded successfully", file: newfile });
  } catch (err) {
    return res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ status: false, message: err.message });
  }
};

// read all the files\
const readAll = async (req, res) => {
  try {
    let files = await MFile.find();

    return res.status(StatusCodes.OK).json({ length: files.length, files });
  } catch (err) {
    return res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ status: false, msg: err.message });
  }
};

// readSingle file
const readSingle = async (req, res) => {
  try {
    // read the id from params
    let id = req.params.id;

    // file info exists in db or not
    let fExists = await MFile.findById(id);
    if (!fExists) {
      return res
        .status(StatusCodes.NOT_FOUND)
        .json({ status: false, msg: " requested file not found" });
    }

    return res.status(StatusCodes.OK).json({ status: true, file: fExists });
  } catch (err) {
    return res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ status: false, msg: err.message });
  }
};

// delete file
const deleteFile = async (req, res) => {
  try {
    // read the id from params
    let id = req.params.id;

    // file info exists in db or not
    let fExists = await MFile.findById(id);
    if (!fExists) {
      return res
        .status(StatusCodes.NOT_FOUND)
        .json({ status: false, msg: "requested file not found" });
    }

    // if file exists first delete the file and then delete db content
    await fs.unlink(fExists.path, async (err) => {
      if (err) {
        return res
          .status(StatusCodes.NOT_FOUND)
          .json({ status: false, msg: "file does not exist." });
      } else {
        await MFile.findByIdAndDelete(id);
        return res
          .status(StatusCodes.ACCEPTED)
          .json({ status: true, msg: "file deleted successfully" });
      }
    });
  } catch (err) {
    return res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ status: false, msg: err.message });
  }
};

module.exports = { uploadFile, readAll, readSingle, deleteFile };
