const { Redis } = require("ioredis");
const client = new Redis(); // hit redis server on our port

module.exports = client;