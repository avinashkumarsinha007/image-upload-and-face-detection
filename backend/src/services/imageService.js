const sharp = require("sharp");
const fs = require("fs");
const path = require("path");

const {
  generateHash
} = require("../utils/hashGenerator");

const {
  isBlurry
} = require("../utils/blurDetection");

const dbPath = path.join(
  __dirname,
  "../data/images.json"
);

const rejectedDir = path.join(
  __dirname,
  "../../uploads/rejected"
);

if (!fs.existsSync(rejectedDir)) {
  fs.mkdirSync(rejectedDir, {
    recursive: true
  });
}

function readDatabase() {

  const data = fs.readFileSync(
    dbPath,
    "utf-8"
  );

  return JSON.parse(data);
}

function writeDatabase(data) {

  fs.writeFileSync(
    dbPath,
    JSON.stringify(data, null, 2)
  );
}

exports.processImages = async (
  files
) => {

  const accepted = [];
  const rejected = [];

  const database =
    readDatabase();

  for (const file of files) {

    try {

      const allowedMimeTypes = [
        "image/jpeg",
        "image/png",
        "image/heic"
      ];

      if (
        !allowedMimeTypes.includes(
          file.mimetype
        )
      ) {

        rejected.push({
          file: file.originalname,
          reason: "Invalid format"
        });

        moveToRejected(file);

        continue;
      }

      const metadata =
        await sharp(file.path)
          .metadata();

      if (
        metadata.width < 300 ||
        metadata.height < 300
      ) {

        rejected.push({
          file: file.originalname,
          reason: "Low resolution"
        });

        moveToRejected(file);

        continue;
      }

      const blurry =
        await isBlurry(file.path);

      if (blurry) {

        rejected.push({
          file: file.originalname,
          reason: "Blurry image"
        });

        moveToRejected(file);

        continue;
      }

      const hash =
        await generateHash(file.path);

      const duplicate =
        database.find(
          (image) =>
            image.hash === hash
        );

      if (duplicate) {

        rejected.push({
          file: file.originalname,
          reason: "Duplicate image"
        });

        moveToRejected(file);

        continue;
      }

      const image = {

        id: Date.now(),

        originalName:
          file.originalname,

        fileName:
          file.filename,

        imageUrl:
          `http://localhost:5000/uploads/accepted/${file.filename}`,

        mimeType:
          file.mimetype,

        size: file.size,

        width:
          metadata.width,

        height:
          metadata.height,

        hash,

        status: "ACCEPTED",

        createdAt:
          new Date()
      };

      database.push(image);

      accepted.push(image);

    } catch (error) {

      rejected.push({
        file: file.originalname,
        reason: error.message
      });

      moveToRejected(file);
    }
  }

  writeDatabase(database);

  return {
    accepted,
    rejected
  };
};

exports.getAllImages = async () => {

  return readDatabase();
};

function moveToRejected(file) {

  const newPath = path.join(
    rejectedDir,
    file.filename
  );

  fs.renameSync(
    file.path,
    newPath
  );
}