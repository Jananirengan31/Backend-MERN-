const os = require("os");

function osDetails() {
    console.log("Platform:", os.platform());
    console.log("Hostname:", os.hostname());
    console.log("Home Directory:", os.homedir());
    console.log("Total Memory:", (os.totalmem() / (1024 ** 3)).toFixed(2), "GB");
    console.log("Free Memory:", (os.freemem() / (1024 ** 3)).toFixed(2), "GB");
}

module.exports = osDetails;