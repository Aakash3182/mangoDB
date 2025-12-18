const mongoose = require("mongoose");

const connectDb = async () => {
  if (process.env.MODE === "development") {
    await mongoose
      .connect(process.env.MONGO_DEV)
      .then((res) => {
        console.log(`development mongodb connected`);
      })
      .catch((err) => console.log(err.message));
  } else if (process.env.MODE === "production") {
    await mongoose
      .connect(process.env.MONGO_PROD)
      .then((res) => {
        console.log(`production mongodb connected`);
      })
      .catch((err) => console.log(err.message));
  } else {
    throw error("check your mode");
  }
};

module.exports = connectDb;
