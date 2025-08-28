

const express = require('express')

const server = express()


console.log('hello server is live and in development  by using the nodeman')

server.listen(8080);

// const lib = require('./functionmoddule');
// const fs = require('fs')

// const txt = fs.readFileSync('demo.txt','utf-8');
// console.log(txt)

// const t1 = performance.now();

// fs.readFile('demo.txt','utf-8',(e,text)=>{console.log(e,text)})

// // The ESM vesrion 
// //import { addition } from './functionmoddule.js';
// //console.log(addition(6,6));

// console.log('Hello World');

// function sum(a,b){
// return a+b;
// }

// console.log(sum(2,3));

// console.log('the sum is :', lib.sum(3,3), 'diff is :', lib.diff(3,2));


// const t2 = performance.now();

// console.log('The time differnce is ', t2-t1);



