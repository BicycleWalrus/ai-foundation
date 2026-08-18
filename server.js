const app = require("./src/app");

const PORT = 2224;
const HOST = "0.0.0.0";

app.listen(PORT, HOST, () => {
  console.log(`Event API listening on ${HOST}:${PORT}`);
});
