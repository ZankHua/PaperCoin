const createError = require("http-errors");
const express = require("express");
const path = require("path");
const cookieParser = require("cookie-parser");
const logger = require("morgan");
const bodyParser = require("body-parser");
const cors = require("cors");
const dbConfig = require(
  "./app/config/db.config.js"
);

const app = express();

const corsOptions = {
  origin: "*",
};

app.use(cors(corsOptions));

// Existing exchange service routes.
require("./routes/exchange.routes")(app);

// Request body parsing.
app.use(bodyParser.json());
app.use(
  bodyParser.urlencoded({ extended: true })
);

// Database connection.
const db = require("./app/mongodb-models");

db.mongoose
  .connect(
    (
      `mongodb://${dbConfig.HOST}:` +
      `${dbConfig.PORT}/${dbConfig.DB}`
    ),
    {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    }
  )
  .then(() => {
    console.log(
      "Successfully connected to MongoDB."
    );
  })
  .catch((error) => {
    console.error("Connection error", error);
    process.exit(1);
  });

// Existing authentication and user routes.
const {
  verifyRegister,
  authJwt,
} = require("./app/middlewares");
const authController = require(
  "./app/controllers/auth.controller"
);
const userController = require(
  "./app/controllers/user.controller"
);

app.use((req, res, next) => {
  res.header(
    "Access-Control-Allow-Headers",
    (
      "x-access-token, x-research-run-token, " +
      "x-research-admin-key, Origin, " +
      "Content-Type, Accept"
    )
  );
  next();
});

app.post(
  "/auth/register",
  [
    verifyRegister
      .checkDuplicateUsernameOrEmail,
  ],
  authController.register
);

app.post(
  "/auth/login",
  authController.login
);

app.post(
  "/user/balance",
  [authJwt.verifyToken],
  userController.getUserBalance
);

app.post(
  "/user/buy",
  [
    authJwt.verifyToken,
    userController.verifyBalance,
  ],
  userController.buy
);

app.post(
  "/user/sell",
  [
    authJwt.verifyToken,
    userController.verifyCoins,
  ],
  userController.sell
);

app.post(
  "/user/value",
  [authJwt.verifyToken],
  userController.getUserValue
);

// New isolated dissertation research routes.
require("./routes/research.routes")(app);

// Existing view-engine and static-file setup.
app.set(
  "views",
  path.join(__dirname, "views")
);
app.set("view engine", "pug");
app.use(logger("dev"));
app.use(express.json());
app.use(
  express.urlencoded({ extended: false })
);
app.use(cookieParser());
app.use(
  express.static(
    path.join(__dirname, "public")
  )
);

// Catch 404 and forward to the existing error handler.
app.use((req, res, next) => {
  next(createError(404));
});

// Existing HTML error handler.
app.use((error, req, res, next) => {
  res.locals.message = error.message;
  res.locals.error =
    req.app.get("env") === "development"
      ? error
      : {};

  res.status(error.status || 500);
  res.render("error");
});

module.exports = app;
