const convert = require("heic-convert");

exports.convertHeicToJpeg =
  async (buffer) => {

    return await convert({
      buffer,
      format: "JPEG",
      quality: 1
    });
    };
  