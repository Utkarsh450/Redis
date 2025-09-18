const Redis = require("ioredis");

// Redis client
const redis = new Redis(); // agar docker/local pe run kar rahe ho to default port 6379

async function run() {
  try {
    // XADD -> naya message add karna
    const id = await redis.xadd(
      "mystream", // stream name
      "*", // * = Redis khud ID assign karega
      "user",
      "utkarsh",
      "age",
      "22"
    );

    console.log("Message added with ID:", id);

    // Check total messages
    const len = await redis.xlen("mystream");
    console.log("Stream length:", len);

    // Read messages
    const messages = await redis.xrange("mystream", "-", "+");
    console.log("Messages in stream:", messages);
  } catch (err) {
    console.error("Redis error:", err);
  } finally {
    redis.quit();
  }
}

run();
