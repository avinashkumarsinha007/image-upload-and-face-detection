const cv = require("opencv4nodejs");

exports.detectBlur = async (buffer) => {

  const image = cv.imdecode(buffer);

  const gray = image.bgrToGray();

  const laplacian = gray.laplacian(
    cv.CV_64F
  );

  const { stddev } =
    laplacian.meanStdDev();

  return stddev.at(0, 0) < 100;
};