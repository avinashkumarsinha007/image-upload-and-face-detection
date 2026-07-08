const multer = require("multer");
const path = require("path");
const fs = require("fs");

const acceptedDir = path.join(
  __dirname,
  "../../uploads/accepted"
);

if (!fs.existsSync(acceptedDir)) {
  fs.mkdirSync(acceptedDir, {
    recursive: true
  });
}

const storage = multer.diskStorage({

  destination: function (req, file, cb) {
    cb(null, acceptedDir);
  },

  filename: function (req, file, cb) {

    const uniqueName =
      Date.now() +
      "-" +
      file.originalname;

    cb(null, uniqueName);
  }
});

const upload = multer({
  storage,

  limits: {
    fileSize: 10 * 1024 * 1024
  }
});

module.exports = upload;