// STREAMS

const fs = require("fs");
const path = require("path");
const EventEmitter = require("events");

// --------------- READ STREAM ---------------

// const readStream = fs.createReadStream(path.join(__dirname, "./64KB.txt"));
// const readStream = fs.createReadStream(path.join(__dirname, "./65KB.txt"), {
//   encoding: "utf-8",
//   // start: 3,
//   // end: 8,
//   // highWaterMark: 1, // default size >> 64KB -> 64 * 1024 bytes
//   // autoClose, // default > true  closes the file
//   // emitClose // default > true close event
// });
// console.log(readStream instanceof EventEmitter); // true

// //2- stream is ready for operation
// readStream.on("ready", () => {
//   console.log("stream is ready for operation");
// });

// //1- emits on file open
// readStream.on("open", () => {
//   console.log("file is opened");
// });

// readStream.on("data", (chunck) => {
//   //64KB -> chunck
//   console.log(chunck);
//   console.log("------------------------");

//   // test pause and resume
//   // if (1 > 0.2) {
//   //   readStream.pause();
//   //   setTimeout(() => {
//   //     readStream.resume();
//   //   }, 2000);
//   // }
// });

// emits on pause operation
// readStream.on("pause", () => {
//   console.log("paused!!!");
// });

// emits on resume operation
// readStream.on("resume", () => {
//   console.log("resumed!!!");
// });

// readStream.destroy()  //emit close event
// setTimeout(() => {
//   readStream.destroy(new Error("Something went wrong!")); //emit close & error event
// }, 100);

// readStream.on("error", (error) => {
//   console.log(error.message);
// });

// // emits on when no more data to read
// readStream.on("end", () => {
//   console.log("no more data to read");
// });

// // emits on file close
// readStream.on("close", () => {
//   console.log("file is closed");
// });

// --------------- WRITE STREAM ----------------
// const writeStream = fs.createWriteStream(path.join(__dirname, "./dest.txt"));
// const writeStream = fs.createWriteStream(path.join(__dirname, "./dest.txt.gz"));

// const readStream = fs.createReadStream(path.join(__dirname, "./129KB.txt"));

//methods >> write

// writeStream.write("hi from node js streams");

// readStream.on("data", (chunck) => {
//   writeStream.write(chunck);
// });

// readStream.on("end", () => {
//   writeStream.end();
// });

// -------------- backpressure problem ------------  // performance of readstream > write stream
//pipe
// readStream.pipe(writeStream);

// const { createGzip } = require("zlib");

// const Gzip = createGzip();
// readStream.pipe(Gzip).pipe(writeStream);

// ------------------- HTTP ----------------------
const http = require("http");
// const app = http.createServer((request, response) => {
// request => object {key : value}
// console.log(request.url);
// response.write("hello");
// response.end();
// request = readable Stream
// response = writable Stream
// response.end("hi");

// const readFileStream = fs.createReadStream("./index.html");

// readFileStream.on("data", (chunk) => {
//   response.write(chunk);
// });
// readFileStream.on("end", () => {
//   response.end("end of reading");
// });
// response.writeHead(200, "OK", {
//   "content-type": "text/plain",
// });
// readFileStream.pipe(response);
// });

// const app = http.createServer((request, response) => {
//   //body
// });

// const port = 3000;
// app.listen(port, () => {
//   console.log(`App is running at port ${port}`);
// });

// app runs on >> server = local machine
// server has >> ip address = 127.0.0.1 >> domain name = localhost
// app has port inside the server

// console.log(app instanceof EventEmitter); //true => has events we can listen on it
// app.on("error", (error) => {
//   console.log(error.message);
// });

// ------------------- REQUEST DETAILS ------------------------

const app = http.createServer((request, response) => {
  //body
  // GET has no body
  // console.log({ url: request.url, method: request.method });
  let data = "";
  request.on("data", (chunk) => {
    data += chunk;
  });
  request.on("end", () => {
    if (data) console.log(JSON.parse(data));
  });
});

const port = 3000;
app.listen(port, () => {
  console.log(`App is running at port ${port}`);
});

app.on("error", (error) => {
  console.log(error.message);
});
