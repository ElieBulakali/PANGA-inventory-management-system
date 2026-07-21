
const router = require('express').Router();

let products=[];

router.get('/',(req,res)=>{
 res.json(products);
});

router.post('/',(req,res)=>{
 products.push(req.body);
 res.json(req.body);
});

module.exports=router;
