const { imageHash } =
  require("image-hash");

exports.generateHash = (
  imagePath
) => {

  return new Promise(
    (resolve, reject) => {

      imageHash(
        imagePath,
        16,
        true,
        (error, data) => {

          if (error) {
            reject(error);
          }

          resolve(data);
        }
      );
    }
  );
};