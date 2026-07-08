const { Worker } = require("bullmq");

const worker = new Worker(
  "image-processing",
  async job => {

    console.log(job.data);

    // process image
  },
  {
    connection: {
      host: "localhost",
      port: 6379
    }
  }
);