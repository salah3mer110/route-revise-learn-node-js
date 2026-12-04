// CRUD operations
// C -> create
// R -> read
// U -> update
// D -> delete

// server recieves >>>http requests
// http requests must be unique >>> (endpoint(url) + method)

// users
// baseURL >>> http://localhost:3000

// create operation >>> (method: POST, url: "/users")
// read/get operation >>> (method: GET, url: "/users")
// update operation >>> (method: PATCH, url: "/users") >>> edit
// update operation >>> (method: PUT, url: "/users") >>> replace
// delete operation >>> (method: DELETE, url: "/users")

// -----------------------------------------------------------------------

// const http = require("http");

// let users = [];
// const app = http.createServer((req, res) => {
//   // logic
//   // read operation (method: GET, url: "/users")
//   let data = "";
//   const { url, method } = req;
//   if (url === "/users" && method === "GET") {
//     res.writeHead(200, { "content-type": "application/json" });
//     res.end(JSON.stringify(users));
//   }

//   // create operation (method: POST, url: "/users")
//   if (url === "/users" && method === "POST") {
//     req.on("data", (chunk) => {
//       data += chunk;
//     });
//     req.on("end", () => {
//       if (data) {
//         const user = JSON.parse(data);
//         users.push(user);
//         res.end("User created successfuly!");
//       }
//     });
//   }
// });

// const port = 3000;
// app.listen(port, () => {
//   console.log(`App is running on port: ${port}`);
// });

// ----------------------------- operations with json file ---------------------
const http = require("http");
const fs = require("fs");

const readUsersFromFile = function () {
  return new Promise((resolve) => {
    const readFileStream = fs.createReadStream("./users.json");
    let usersData = "";
    readFileStream.on("data", (chunk) => {
      usersData += chunk;
    });
    readFileStream.on("end", () => {
      usersData = usersData ? JSON.parse(usersData) : [];
      resolve(usersData);
    });
  });
};

const app = http.createServer((req, res) => {
  //   // read operation (method: GET, url: "/users")
  const { url, method } = req;

  // read user using GET method
  if (url === "/users" && method === "GET") {
    const readFileStream = fs.createReadStream("./users.json");
    readFileStream.pipe(res);
    res.writeHead(200, { "content-type": "application/json" });

    // let data = "";
    // readFileStream.on("data", (chunk) => {
    //   data += chunk;
    // });
    // readFileStream.on("end", () => {
    //   if (data) {
    //     res.writeHead(200, { "content-type": "application/json" });
    //     res.end(data);
    //   }
    // });
  }

  // create user using POST method
  else if (url === "/users" && method === "POST") {
    const readFileStream = fs.createReadStream("./users.json");

    let userData = "";
    req.on("data", (chunk) => {
      userData += chunk;
    });
    req.on("end", () => {
      let usersData = "";
      readFileStream.on("data", (chunk) => (usersData += chunk));
      readFileStream.on("end", () => {
        usersData = usersData ? JSON.parse(usersData) : [];
        userData = JSON.parse(userData);
        const userExists = usersData.find(
          (user) => user.email === userData.email,
        );
        if (userExists) {
          res.writeHead(409);
          return res.end("user already exists!");
        }
        usersData.push(userData);
        const writeFileStream = fs.createWriteStream("./users.json");
        writeFileStream.write(JSON.stringify(usersData), (error) => {
          if (!error) {
            res.writeHead(201);
            return res.end("user created successfully!");
          }
          res.writeHead(500);
          return res.end("something went wrong!");
        });
      });
    });
  }

  // update user using PATCH method
  else if (url === "/users" && method === "PATCH") {
    let data = "";
    req.on("data", (chunk) => {
      data += chunk;
    });

    req.on("end", () => {
      data = JSON.parse(data);
      const { email } = data;
      let usersData = "";
      const readFileStream = fs.createReadStream("./users.json");
      readFileStream.on("data", (chunk) => {
        usersData += chunk;
      });
      readFileStream.on("end", () => {
        usersData = usersData ? JSON.parse(usersData) : [];
        const userExists = usersData.find((user) => user.email === email);
        if (!userExists) {
          res.writeHead(400);
          return res.end("user doesn't exist!");
        }
        const updatedUsers = usersData.map((user) => {
          if (user.email === email) {
            user = { ...user, ...data };
          }
          return user;
        });
        const writeFileStream = fs.createWriteStream("./users.json");
        writeFileStream.write(JSON.stringify(updatedUsers), (error) => {
          if (!error) {
            res.writeHead(201);
            return res.end("user updated successfuly");
          }
          res.writeHead(500);
          return res.end("something went wrong!");
        });
      });
    });
  }

  // delete user using DELETE method
  else if (url === "/users" && method === "DELETE") {
    let data = "";
    req.on("data", (chunk) => (data += chunk));
    req.on("end", () => {
      const readFileStream = fs.createReadStream("./users.json");
      const { email } = JSON.parse(data);
      let usersData = "";
      readFileStream.on("data", (chunk) => (usersData += chunk));
      readFileStream.on("end", () => {
        usersData = usersData ? JSON.parse(usersData) : [];
        const userExists = usersData.find((user) => user.email === email);
        if (!userExists) {
          res.writeHead(400);
          return res.end("user doesn't exist!");
        }
        const updatedUsers = usersData.filter((user) => user.email !== email);
        const writeFileStream = fs.createWriteStream("./users.json");
        writeFileStream.write(JSON.stringify(updatedUsers), (error) => {
          if (!error) {
            res.writeHead(200);
            return res.end("user deleted successfully!");
          }
          res.writeHead(500);
          return res.end("something went wrong!");
        });
      });
    });
  } else {
    res.writeHead(404);
    res.end("Not Found!");
  }
});
const port = 3000;
app.listen(port, () => {
  console.log(`App is running on port: ${port}`);
});
