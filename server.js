const express = require("express")
const { Rcon } = require("rcon-client")

const app = express()

app.use(express.json())

const rcon = new Rcon({
host: "YOUR_SERVER_IP",
port: 25575,
password: "YourStrongPassword"
})

async function connectRcon(){
await rcon.connect()
}

connectRcon()


app.post("/deliver", async (req,res)=>{

const {username, command} = req.body

try{

await rcon.send(`execute as ${username} run ${command}`)

res.send({success:true})

}catch(err){

console.log(err)
res.send({success:false})

}

})


app.listen(3000,()=>{

console.log("Delivery server running")

})