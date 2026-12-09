import http from "node:http";
import { greet } from "./greet.js";

const server = http.createServer((req, res) => {
    res.end(greet("Arun"));
});

server.listen(3000, () => {
    console.log("Server running on port 3000");
});