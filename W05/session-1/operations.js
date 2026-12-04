const crypto = require("crypto");
const fs = require("fs");
const http = require("http");

const start = Date.now();

function runLoop() {
  for (let index = 0; index < 8; index++) {
    console.log(index);
  }
}

function makeReq() {
  http
    .request("http://www.google.com", (res) => {
      res.on("data", () => {});
      res.on("end", () => {
        console.log(`request finishes in ${Date.now() - start}`);
      });
    })
    .end();
}

function makeHashing() {
  crypto.pbkdf2("a", "b", 100000, 512, "sha512", () => {
    console.log(`Hashing finishes in ${Date.now() - start}`);
  });
}

function readFile() {
  fs.readFile("./text.txt", () => {
    console.log(`Read file finishes in ${Date.now() - start}`);
  });
}

function setTimer() {
  setTimeout(() => {
    console.log(`Timer finishes in ${Date.now() - start}`);
  }, 0);
}

function doPromise() {
  return new Promise((resolve) => {
    console.log(`Promise finishes in ${Date.now() - start}`);
    resolve();
  });
}

setTimer(); //Main thread
readFile(); // Libuv threadpool
doPromise().then(() => console.log(`then finishes in ${Date.now() - start}`)); //main thread
runLoop(); // main thread
makeHashing(); // Libuv threadpool
makeHashing(); // Libuv threadpool
makeHashing(); // Libuv threadpool
makeHashing(); // Libuv threadpool
makeReq(); // os
