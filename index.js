const http = require('http')

const fs = require('fs')

const index = fs.readFileSync('index.html','utf-8')
const jsonData = JSON.parse(fs.readFileSync('data.json','utf-8'))
const product = jsonData.products[0]
console.log(product);



const data ={age :2}

const server = http.createServer((req,res)=>{

    console.log('server started');

    // here wo are not giving any reponse back to user thats way we are on still loading side 

    // now here we will send some response to user 

    // res.setHeader('Content-Type', 'text/html')
    // res.end('<h1>First Server Response</h1>')

    // res.setHeader('Content-Type', 'application/json')
    // res.end(JSON.stringify(data))
    console.log('the current path is ', req.url)


    switch(req.url){
        case '/htmlfile' :
            res.setHeader('Content-Type','text/html')
            //dumanic file rendering on serveri side 
            const dynamicIindex = index.replace('**tittle**',product.title).replace('**url**',product.thumbnail)
            res.end(dynamicIindex)
            break;

        case '/data' :
            res.setHeader('Content-Type','application/json')
            res.end(JSON.stringify(product))
            break;
            
        default :
            res.writeHead(404)
            res.end('<h1>Page Not Found </h1>')
    }

});


server.listen(8080);

