module.exports.items = ['item1', 'item2']; 
const person = {
    name: 'bob'
}

module.exports.singlePerson = person; 
/* can also do module.exports.person = person; and then can call it with 
require('./6-alternative-flavors').person */

