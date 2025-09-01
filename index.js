
const fs = require('fs')

const index = fs.readFileSync('index.html','utf-8')
const jsonData = JSON.parse(fs.readFileSync('data.json','utf-8'))
const product = jsonData.products
//console.log(product);

const express= require('express');


const server = express();

// This server.use is used for creating middalware in between client and request .. this log can be saved further in txt file 
// this is application level middalware 

server.use((req, res, next)=>{
    console.log(req.method, req.ip,  req.hostname,  new Date() );
    next()
})


// this is router level middlaware 
const auth = (req, res, next)=>{

    console.log(req.query)
    if(req.query.password === '123')
    {
        next();
        res.sendStatus(200);
    }
    else{
        res.json([
            ' Username or passsword is incorrect',
            {
                status : false,
                userId : null
            }
        ])
        res.sendStatus(401)
        
    }

}


server.get('/',(req,res)=>{
    res.json({Type : 'GET'})
})

server.post('/',auth,(req,res)=>{
    
    res.json({Type : 'POST'})
})
server.patch('/',(req,res)=>{
    res.json({Type : 'patch'})
})
server.delete('/',(req,res)=>{
    res.json({Type : 'Delete'})
})


server.listen(8080,()=>{
    console.log('express server started');
})

