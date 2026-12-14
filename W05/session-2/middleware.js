const express = require("express");
const app = express();
const port = 3000;
app.use(express.json()); // parsing body >>> (req, res, next)=>{parsing req.body} // app level & built in middleware

app.get(
  "/test",
  (req, res, next) => {
    console.log(1);
    return next(); // next()   next(any value)  next('route')
  },
  (req, res, next) => {
    console.log(2);
    return next();
  },
  (req, res, next) => {
    console.log(3);
  },
);

// types of middlewares
// 1- app level
// 2- router level
// 3- built in
// 4- thrid party
// 5- error handling
app.listen(port, () => {
  console.log(`App is running on port ${port}`);
});
