const sharp = require("sharp");

exports.isBlurry = async (
  imagePath
) => {

  const stats = await sharp(imagePath)
    .stats();

  const variance =
    stats.channels[0].stdev;

  return variance < 20;
};