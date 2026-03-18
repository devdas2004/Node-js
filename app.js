import fs from "node:fs"
// fs.appendFileSync("app.txt","Hello world", 'utf-8')
// fs.appendFile('app.txt','Hi','utf-8',(data,err)=>{
// },)

// const a=fs.readFileSync("package.json",'utf-16le')
// const a=fs.readFile("package.json",'utf-8',(err,data)=>{
// console.log(data)
// })

fs.rmSync("package.json")