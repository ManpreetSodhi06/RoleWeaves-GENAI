require("dotenv").config({ path: "./src/.env" });

const app = require("./app");
const connectToDB = require("./config/database");
const dns = require("dns");

dns.setServers(["1.1.1.1", "0.0.0.0"]);

connectToDB();

app.listen(3000, () => {
    console.log("Server is running on port 3000");
});
