const convert = require("heic-convert");

exports.convertHeic = async (buffer) => {
  return await convert({
    buffer,
    format: "JPEG",
    quality: 1
  });
};