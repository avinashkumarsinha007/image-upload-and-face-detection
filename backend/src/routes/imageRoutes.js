const express = require("express");

const upload = require(
  "../middlewares/upload"
);

const {
  uploadImages,
  getImages
} = require(
  "../controllers/imageController"
);

const router = express.Router();

router.post(
  "/upload",
  upload.array("images"),
  uploadImages
);

router.get("/", getImages);

module.exports = router;