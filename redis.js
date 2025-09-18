const client = require("./client");


async function init() {
    // const result = await client.get("user:2");
    await client.lpush("messages", 1)
    await client.lpush("messages", 2)
    await client.lpush("messages", 3)
    await client.lpush("messages", 4)
    await client.lpush("messages", 5)
    await client.lpush("messages", 5)
    const result = await client.rpop("messages");
    // client.expire("user:2", 10) // avilable only for 10s
    // const result = await client.set("user:4", "aq");
    console.log(result);
    
}
init();