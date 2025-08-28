// Assignment 1 : If we delete node_modules. How to run our application again successfully ?
// Assignment 2 : How to use command line arguments in Node JS. Like node index.js 3 2 - how can I get 3 and 2 to be used in my programs.

const OS = require('os')

const arg = process.argv;

console.log('The node.js file is : ', arg[0])

console.log('The running file is   : ', arg[1])

console.log('The user pass this arg : ', arg[2])


if(arg[2]){

    console.log('the sum of argument is :' ,sum(parseInt(arg[2]),parseInt(arg[3])))

    function sum (a,b) {
    console.log('i am being calling')
        return(a+b)
    }
    
}


// Assignment 3 : Explore the os module in Node Js from their documentation. What all info you can access from it about your operating system ?


console.log('The paltform is  : ', OS.platform())

console.log('The machine is  : ', OS.machine())
console.log('The hostname is  : ', OS.hostname())

// Assignment 4 : Explore about Asynchronous nature of JS as a single threaded language and how it is achieved using Event Loop. Video are given below in related videos sections.
// Assignment 5 [Challenge] : Can you run a system command from Node JS javascript file e.g. ls dir commands ? and can you store its output in a text file ?


// const { exec } = require('child_process');
// const fs = require('fs');

// exec('ls -l', (error, stdout, stderr) => {
//   if (error) {
//     console.error(`exec error: ${error}`);
//     return;
//   }
//   if (stderr) {
//     console.error(`stderr: ${stderr}`);
//     return;
//   }

//   // Write the stdout to a file
//   fs.writeFile('demo.txt', stdout, (err) => {
//     if (err) {
//       console.error(`Error writing to file: ${err}`);
//       return;
//     }
//     console.log('Output saved to output.txt');
//   });
// });


