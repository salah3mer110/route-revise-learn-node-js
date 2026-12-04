const http = require("http");
const start = Date.now();

http
  .request("http://www.amazon.com", (res) => {
    res.on("data", () => {});
    res.on("end", () => {
      console.log(`req finishes at ${Date.now() - start}`);
    });
  })
  .end();
