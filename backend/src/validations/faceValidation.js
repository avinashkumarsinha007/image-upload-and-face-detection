const faceapi = require("face-api.js");

exports.validateFaces = async (buffer) => {

  const detections =
    await faceapi.detectAllFaces(buffer);

  if (detections.length === 0) {
    return {
      error: "No face detected"
    };
  }

  if (detections.length > 1) {
    return {
      error: "Multiple faces"
    };
  }

  const face = detections[0];

  if (face.box.width < 100) {
    return {
      error: "Face too small"
    };
  }

  return {
    success: true
  };
};