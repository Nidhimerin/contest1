const fs=require("fs")
fs.readFile("message.txt","utf-8",(err,data)=>{
    if (err){
        console.log(err)
        return;
    }

    const upperCaseText=data.toUpperCase,(err)=>{
        if (err){
            console.log(err);
            return;
        }
        fs.readFile("uppercase.txt","utf-8",(err,data)=>{
            if(err){
                console.log(err);
                return;
            }
        }) 
    }
})