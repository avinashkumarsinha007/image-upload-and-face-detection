import { useDropzone } from "react-dropzone";
import { useState } from "react";
import axios from "axios";

export default function ImageUploader() {
  const [accepted, setAccepted] = useState([]);
  const [rejected, setRejected] = useState([]);
  const [uploading, setUploading] = useState(false);

  const allowedTypes = [
    "image/jpeg",
    "image/png",
    "image/heic"
  ];

  const validateFile = (file) => {
    if (!allowedTypes.includes(file.type)) {
      return "Invalid format";
    }

    if (file.size < 100 * 1024) {
      return "File too small";
    }

    return null;
  };

  const onDrop = async (files) => {
    const valid = [];
    const invalid = [];

    files.forEach(file => {
      const error = validateFile(file);

      if (error) {
        invalid.push({
          file,
          reason: error
        });
      } else {
        valid.push(file);
      }
    });

    setRejected(prev => [...prev, ...invalid]);

    if (valid.length === 0) return;

    const formData = new FormData();

    valid.forEach(file => {
      formData.append("images", file);
    });

    try {
      setUploading(true);

      const response = await axios.post(
        "http://localhost:5000/api/images/upload",
        formData
      );

      setAccepted(prev => [
        ...prev,
        ...response.data.accepted
      ]);

      setRejected(prev => [
        ...prev,
        ...response.data.rejected
      ]);

    } catch (err) {
      console.error(err);
    } finally {
      setUploading(false);
    }
  };

  const { getRootProps, getInputProps } = useDropzone({
    onDrop,
    multiple: true
  });

  return (
    <div className="p-4">
      <div
        {...getRootProps()}
        className="border p-10 rounded cursor-pointer"
      >
        <input {...getInputProps()} />
        <p>Drag & drop images</p>
      </div>

      {uploading && <p>Uploading...</p>}

      <div className="grid grid-cols-3 gap-4 mt-4">
        {accepted.map((img, index) => (
          <div key={index}>
            <img
              src={img.previewUrl}
              alt=""
              className="h-40 object-cover"
            />
            <p className="text-green-500">
              Accepted
            </p>
          </div>
        ))}
      </div>

      <div className="mt-6">
        <h2>Rejected</h2>

        {rejected.map((item, i) => (
          <div key={i}>
            <p>{item.file?.name}</p>
            <p className="text-red-500">

              {item.reason}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}