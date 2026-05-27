import { useDropzone } from "react-dropzone";
import { useState } from "react";
import axios from "axios";

export default function ImageUploader() {

  const [accepted, setAccepted] =
    useState([]);

  const [rejected, setRejected] =
    useState([]);

  const [uploading, setUploading] =
    useState(false);

  const allowedTypes = [
    "image/jpeg",
    "image/png",
    "image/heic"
  ];

  const validateFile = (file) => {

    if (
      !allowedTypes.includes(
        file.type
      )
    ) {
      return "Invalid format";
    }

    if (
      file.size < 100 * 1024
    ) {
      return "File too small";
    }

    return null;
  };

  const onDrop = async (
    files
  ) => {

    const validFiles = [];

    const invalidFiles = [];

    files.forEach((file) => {

      const error =
        validateFile(file);

      if (error) {

        invalidFiles.push({
          name: file.name,
          reason: error
        });

      } else {

        validFiles.push({
          file,
          preview:
            URL.createObjectURL(
              file
            )
        });
      }
    });

    setRejected((prev) => [
      ...prev,
      ...invalidFiles
    ]);

    if (
      validFiles.length === 0
    ) {
      return;
    }

    const formData =
      new FormData();

    validFiles.forEach(
      ({ file }) => {

        formData.append(
          "images",
          file
        );
      }
    );

    try {

      setUploading(true);

      const response =
        await axios.post(
          "http://localhost:5000/api/images/upload",
          formData,
          {
            headers: {
              "Content-Type":
                "multipart/form-data"
            }
          }
        );

      const acceptedImages =
        response.data.accepted.map(
          (image, index) => ({
            ...image,
            localPreview:
              validFiles[index]
                ?.preview
          })
        );

      setAccepted((prev) => [
        ...prev,
        ...acceptedImages
      ]);

      setRejected((prev) => [
        ...prev,
        ...response.data.rejected
      ]);

    } catch (error) {

      console.error(error);

    } finally {

      setUploading(false);
    }
  };

  const {
    getRootProps,
    getInputProps
  } = useDropzone({
    onDrop,
    multiple: true
  });

  return (
    <div className="p-8">

      <div
        {...getRootProps()}
        className="
          border-2
          border-dashed
          p-10
          rounded-lg
          cursor-pointer
          text-center
        "
      >

        <input
          {...getInputProps()}
        />

        <p>
          Drag and drop images
        </p>

      </div>

      {uploading && (
        <p className="mt-4">
          Uploading...
        </p>
      )}

      {/* Accepted */}

      <div className="mt-10">

        <h2 className="
          text-2xl
          font-bold
          mb-4
        ">
          Accepted Images
        </h2>

        <div className="
          grid
          grid-cols-1
          md:grid-cols-3
          gap-4
        ">

          {accepted.map(
            (img, index) => (

              <div
                key={index}
                className="
                  border
                  rounded-lg
                  p-3
                "
              >

                <img
                  src={
                    img.imageUrl
                  }
                  alt=""
                  className="
                    h-56
                    w-full
                    object-cover
                    rounded
                  "
                />

                <p className="
                  text-green-600
                  mt-2
                ">
                  Accepted
                </p>

                <p className="
                  text-sm
                ">
                  {
                    img.originalName
                  }
                </p>

              </div>
            )
          )}

        </div>
      </div>

      {/* Rejected */}

      <div className="mt-10">

        <h2 className="
          text-2xl
          font-bold
          mb-4
        ">
          Rejected Images
        </h2>

        <div className="
          space-y-3
        ">

          {rejected.map(
            (item, index) => (

              <div
                key={index}
                className="
                  bg-red-50
                  border
                  p-4
                  rounded-lg
                "
              >

                <p>
                  {
                    item.file ||
                    item.name
                  }
                </p>

                <p className="
                  text-red-600
                ">
                  {
                    item.reason
                  }
                </p>

              </div>
            )
          )}

        </div>

      </div>

    </div>
  );
}