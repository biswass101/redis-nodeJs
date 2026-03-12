import express from 'express';
import { redis } from './provider/client/redis.client.js';


const app = express();
const port = 3000;


app.get('/', (req, res) => {
  res.send('Hello, TypeScript Kalia!');
});


app.use("/redis-string", async (req, res) => {
  await redis.set("server", "Hello, Redis!");
  const value = await redis.get("server");
  console.log(`Value redis-string: ${value}`);

  redis.disconnect();

  res.send("Value set in Redis");
});

app.use("/redis-hash", async (req, res) => {
  await redis.hset("user:1", {
    name: "Naeem Biswass Niloy",
    email: "x@y.com",
    company: "Rhx",
    age: 25
  })

  const vaule = await redis.hgetall("user:1");
  console.log(`Value redis-hash: ${JSON.stringify(vaule)}`)

  redis.disconnect();

  res.send("Hash set in Redis");
});

app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});
