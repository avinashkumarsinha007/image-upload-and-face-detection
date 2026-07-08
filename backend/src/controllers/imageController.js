const imageService = require(
  "../services/imageService"
);

exports.uploadImages = async (
  req,
  res
) => {

  try {

    const result =
      await imageService.processImages(
        req.files
      );

    res.json(result);

  } catch (error) {

    console.error(error);

    res.status(500).json({
      error: "Upload failed"
    });
  }
};

exports.getImages = async (
  req,
  res
) => {

  try {

    const images =
      await imageService.getAllImages();

    res.json(images);

  } catch (error) {

    res.status(500).json({
      error: "Failed to fetch images"
    });
  }
};