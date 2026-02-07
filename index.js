const express=require('express')
const app=express()
const zlib=require('zlib')
const fileUpload=require('express-fileupload')
const fs=require('fs')

app.use(fileUpload())
app.get('/',(req,res)=>{
    res.sendFile(__dirname+'/index.html')
})

app.post('/input',(req,res)=>{
    let file=req.files.file
    file.mv(__dirname+"/upload/"+file.name,(err)=>{
        if(err) console.log(err)
        else{
    const read=fs.createReadStream(__dirname+"/upload/"+file.name)
    const finalpath=file.name.replace(".gz","")
    const write=fs.createWriteStream(__dirname+"/decompress/"+file.name+".gz")
    const gunzip=zlib.createGunzip()
    read.pipe(gunzip).pipe(write)
    write.on('finish',()=>{
        res.download(__dirname+"/decompress/"+file.name)
    })
}
})
})

app.post('/output',(req,res)=>{
    let file=req.files.file
    file.mv(__dirname+"/upload/"+file.name,(err)=>{
        if(err) console.log(err)
        else{
    const read=fs.createReadStream(__dirname+"/upload/"+file.name)
      const finalpath=file.name.replace(".gz","")
    const write=fs.createWriteStream(__dirname+"/decompress/"+finalpath)
    const gzib=zlib.createGzip()
    read.pipe(gzib).pipe(write)
    write.on('finish',()=>{
        res.download(__dirname+"/decompress/"+finalpath)
    })
}
})
})
app.listen(3000,()=>{
    console.log('hey running at 3000')
})