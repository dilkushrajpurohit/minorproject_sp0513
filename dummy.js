const http=require('http')
const fs=require('fs')
const zlib=require('zlib')

const gzip=zlib.createGzip()




//zlib.gzip('hey it is working',(err,result)=>{
  //  if(err) console.log(err)
    //else{
//console.log(result)// yeh buffer ja form mai hai 
//console.log(result.toString('utf-8'))
//}
//})
const server=http.createServer((req,res)=>{
    try {
        res.setHeader('content-type','html')
        if(req.url=="/"&& req.method=='GET'){
            res.statusCode=200
            fs.readFile('index.html',(err,data)=>{
                if(err) console.log(err)
                else res.end(data)
            })
        }
        else if(req.url=="/"&&req.method=="POST"){
            res.statusCode=200

             fs.readFile('index.html',(err,data)=>{
                if(err) console.log(err)
                else res.end(data)
            })
        }
        else if(req.url=="/input"&& req.method=="POST"){
                let body=Buffer.alloc(0)
                req.on('data',chunk=>{
                    body=Buffer.concat([body,chunk])
                })
                req.on('end',()=>{
                    const boundary =req.headers['content-type'].split('boundary=')[1];
                    const parts=body.toString('binary').split('--'+boundary);
                    const imagePart = parts.find(p => p.includes("Content-Type: image"));
                    const imageData = imagePart.split("\r\n\r\n")[1];
                    fs.writeFileSync("image.jpg", Buffer.from(imageData, "binary"));
                
                    res.end('uploaded')
                })
            

        }
    } catch (error) {
        console.log(error)
        
    }
})

server.listen(300,()=>{
    console.log('hey running at 3000')
})