const express =require("express")
router=express.Router()
router.use(express.json())
let dataset=[{id:0,img_name:"Monalisa",img_url:"unknown",img_details:"Best picture in the world"},
    {id:1,img_name:"Eiffel Tower",img_url:"unknown",img_details:"Centre attraction of Paris"},
    {id:2,img_name:"Taj Mahal",img_url:"unknown",img_details:"Symbol of Love"}
]

router.get('/',(req,res)=>{
    res.send(dataset)
})
router.get("/:id",(req,res)=>{
    const id=parseInt(req.params.id)
    const index=dataset.findIndex(item=>item.id===id)
    if(index!==-1){
        res.send(dataset[index])
    }
    else{
        res.status(404).send("id not found")
    }
})


router.post('/insert',(req,res)=>{
    console.log(dataset)
    dataset.push(req.body)
    res.send(dataset)
})

router.put("/update/:id",(req,res)=>{
    const id=parseInt(req.params.id)
    const index=dataset.findIndex(item=>item.id===id)
    if(index!==-1){
        dataset[index]=req.body;
        res.send(dataset)
    }
    else{
        res.status(404).send("id not found")
    }
})

router.delete("/delete/:id",(req,res)=>{
    const id=parseInt(req.params.id)
    const index=dataset.findIndex(item=>item.id===id)
    if(index!==-1){
        dataset.splice(index,1);
        res.send(dataset);
    }
    else{
        res.status(404).send("id not found")
    }
})

module.exports=router