const express = require('express');
const a=require("fs")
const app = express();
const file=require("fs")
app.set('view engine','ejs')

app.locals.b=-1
let v=[]
file.readFile("h.txt","utf8",function(err,data){
  if(data.length==0)
  {
    v=data.split("")
  }
  else
{v=data.split(" ")}
})
app.get('/', (req, res) => {

  if(v!=[])
{res.render("index",{
  v,
  b:app.locals.b
})}
else
{
  res.render("index")
}
})
app.get("/submit",(req,res) =>{
v.push(req.query.name)
file.writeFile('h.txt',v.join(" "),"utf8",function(err,data){

  res.redirect("/")
})

})

app.get("/delete",(req,res)=>{
v.splice(Number(req.query.id),1)
file.writeFile("h.txt",v.join(" "),"utf8",function(err,data){

  res.redirect("/")
})
})

app.get("/edit",(req,res)=>{
app.locals.b=req.query.id
res.redirect("/")
})
app.get("/change",(req,res)=>{
v[app.locals.b]=req.query.name
file.writeFile("h.txt",v.join(" "),"utf8",function(err,data){

  console.log(req.query.name)
  app.locals.b=-1
  res.redirect("/")
})
})

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});