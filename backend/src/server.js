
const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

app.get('/api/status',(req,res)=>{
 res.json({system:'PANGA',status:'running'});
});

app.listen(5000,()=>console.log('PANGA API running on port 5000'));
