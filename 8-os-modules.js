const os = require('os');

// info about current user
const user =os.userInfo();
console.log(user);

// method returns the system uptime in seconds
console.log(`the system uptime is ${os.uptime()} seconds`);

// variable to convert uptime to days, hours, minutes, and seconds
let time = os.uptime();
let days = Math.floor(time/(3600*24));
let hours = Math.floor((time/3600));
let minutes = Math.floor((time/60));
let seconds = time;

console.log(`the system uptime is ${days} days, ${hours} hours, ${minutes} minutes, and ${seconds} seconds`);

// info about current OS
const currentOS = {
    name: os.type(), // can also do os.version() or os.platform()
    release: os.release(), // can also do os.arch() for architecture
    totalMem: os.totalmem(), // can also do os.cpus() for info about each cpu core
    freeMem: os.freemem() // can also do os.homedir() for home directory
} // can also do os.networkInterfaces() for info about network interfaces
// this shows different ways to get info about the current OS

console.log(currentOS);