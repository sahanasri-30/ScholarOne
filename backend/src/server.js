
const app = require("./app");
const config = require("./config/env");

app.listen(config.port, () => {
  console.log("================================");
  console.log("       SCHOLARONE BACKEND");
  console.log("================================");
  console.log(`Server: http://localhost:${config.port}`);
  console.log(`Environment: ${config.nodeEnv}`);
  console.log("Status: Running");
  console.log("================================");
});
