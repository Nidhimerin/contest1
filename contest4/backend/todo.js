const express = require('express');
const app=express();
const port=3000;
const {z}= require("zod")

app.use(express.json());

const todos=[]
let counter=1

const todoCreateSchema=z.object({
    task: z.string().max(30)
})

app.get("/todos",(req,res)=>{
    res.json({
        success:true,
        data:todos,
    })
})

app.post("/todos",(req,res)=>{
    const result=todoCreateSchema.safeParse(req.body)
    if(!result.success){
        res.status(401).json({
            success:false,
            data:[],
            message: "invalid inputs"
        })
        
    }
    const {task}=result.data
let pushobj={
    counter:counter++,
    task,
    isComplete:false
}
todos.push(pushobj)

res.status(201).json({
    success:true,
    data:pushobj,
    message:"Created successfully"
})
})


app.put("/todos/:id",(req,res)=>{
    const todoId=req.params.id 
    console.log(todoId)
    res.send("hehe")
})

app.listen(port,()=>{
    console.log(`server is running on port ${port}`);
});
