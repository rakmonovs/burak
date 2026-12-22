"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const dotenv_1 = __importDefault(require("dotenv"));
const node_http_1 = require("node:http");
dotenv_1.default.config();
const port = Number(process.env.PORT ?? 3003);
const server = (0, node_http_1.createServer)((_request, response) => {
    response.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" });
    response.end("Server is running");
});
server.listen(port, () => {
    console.log(`Server listening at http://localhost:${port}`);
});
server.on("error", (error) => {
    console.error("Could not start server:", error.message);
});
