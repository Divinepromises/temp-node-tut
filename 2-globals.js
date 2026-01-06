/**
    GLOBALS - NO WINDOW!!!
   
    __dirname  - path to current directory
    __filename - file name
    require    - function to use modules (CommonJS)
    module     - info about te current module (file)
    process    - info about the environment where the program is executed

 */
console.log(__dirname);
console.log('space');
console.log(__filename);
console.log('space');
let num = 0
setInterval(() => {
    num = num + 1
    if (num <= 10) {
        console.log('hello world' + num);
    } else {
        console.log(`This won't stop logging by the way(${num})`);
    }

}, 1000);
