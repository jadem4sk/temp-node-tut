const {readFile, writeFile} = require('fs');

/* this can also be written as function(err, result){}*/
readFile('./content/first.txt', 'utf8', (err, result) => { // => this callback, is called when the file is read, and it has access to the error and the result of the read operation
    if (err) {
        console.log(err);
        return;
    }
    const first = result;
readFile('./content/second.txt', 'utf8', (err, result) => {
    if (err) {
        console.log(err);
        return;
        }
        const second = result;
writeFile('./content/result-async.txt', `Here is the result: ${first}, ${second}`, (err, result) => {
    if (err) {
            console.log(err);
            return;
            }
            console.log('done with this task');
        })
    })
})
console.log('starting next task');