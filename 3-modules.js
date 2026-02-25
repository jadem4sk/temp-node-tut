// CommonJS, every file in node is a module (by default)
// Modules - Encapsulated Code (only share minimum)

const names = require('./4-names'); //either can switch names for {john, peter} or can do names.john, names.peter
const sayHi = require('./5-utils');
const data = require('./6-alternative-flavors');
require('./7-mind-grenade'); //doesn't need to be assigned to a variable because it just runs the code, doesn't export anything


/*
sayHi('susan');
sayHi(names.john);
sayHi(names.peter);
*/