const express = require("express");
const app = express();
const qrcode = require('qrcode');

app.set("view engine","ejs");
app.use(express.json());
app.use(express.urlencoded({extended:true}));

app.get('/', (req,res)=>{
    res.render('home');
})

app.post('/qrcode', (req,res)=>{
    console.log(req.body.inputvalue);
    const browserdata = req.body.inputvalue;
    qrcode.toDataURL(browserdata,(err,data)=>{
        console.log(data);
        res.render('qrcodeimage',{"imageurl":data});
    })
    
   
    
})

app.listen(10000)