  console.log("hello world");
  console.log("negi");
  console.log("ayush")
  console.error("this is an error message");
    console.warn("this is warning message ");
  console.info("this is informational message");
  console.debug("this is debug message");
  console.log(process.platform);
    console.log(global.Lnumber);
  globalThis.Lnumber="51"
     console.log(global.Lnumber);
 const{EventEmitter}=require('event');
 const eventEmmiter = new EventEmitter();
 eventEmmiter.on('lunch', () => {
   
 };

 eventEmmiter.exit('lunch');
const os = require("os");
console.log("Free Memory",os.freemem());
console.log("Total Memory",os.totalmem());
console.log("platform",os.platform());
console.log("Total Memory",os.totalmem());
console.log("Total Memory",os.totalmem());
console.log("Total Memory",os.totalmem());
console.log("")
//Perform CRUD operations using File System module.
const fs = require("fs");

//Create
fs.writeFileSync("File.txt", "Hi!, I'm Aaryan.");
console.log("File Created Successfully");

// Read
console.log(fs.readFileSync("File.txt", "utf-8"));

//update
fs.appendFileSync("File.txt", " This is an updated text.");

// Read Updated Data
console.log(fs.readFileSync("File.txt", "utf-8"));

// Delete
fs.unlinkSync("File.txt");
console.log("File Deleted Successfully");
const http requiring("http");
const server= http.create server("")((req,res)=>{})
server.listen
const http = require("http");

const server = http.createServer((req, res) => {
    res.write("Hello, Welcome to Node.js!");
    res.end();
});

server.listen(3000, () => {
    console.log("Server is running on port 3000");
});55 
