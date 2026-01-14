const Koa = require("koa");
const bodyParser = require("koa-bodyparser");
const cors = require("@koa/cors");
const serve = require("koa-static");
const path = require("path");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const router = require("./routes");

// Load env vars
dotenv.config();

// Connect to database
connectDB();

const app = new Koa();

// Middleware
app.use(cors());
app.use(bodyParser());
app.use(serve(path.join(__dirname, "../public"))); // Serve static files if needed

// Logger middleware
app.use(async (ctx, next) => {
  const start = Date.now();
  await next();
  const ms = Date.now() - start;
  console.log(`${ctx.method} ${ctx.url} - ${ms}ms`);
});

// Routes
app.use(router.routes()).use(router.allowedMethods());

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running in ${process.env.NODE_ENV} mode on port ${PORT}`);
});
