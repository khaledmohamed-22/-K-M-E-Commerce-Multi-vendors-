const Redis = require("redis");
require("dotenv").config({ path: "../utils/.env" });
const Redis_Port = process.env.Redis_Port || 6379;
const redisClient = Redis.createClient({ url: process.env.Redis_URL });
redisClient.on("error", (err) => {
  console.log("Redis Client Error", err);
});
const redisStart = async (req, res, next) => {
  await redisClient.connect().then(()=>{
    console.log("redis connected successfully")
  }).catch((err)=>{
  console.log(err.message)
})
next();
}
module.exports = { redisClient, redisStart };