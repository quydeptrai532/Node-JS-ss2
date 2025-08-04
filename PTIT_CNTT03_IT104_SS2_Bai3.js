let  typeConsole= (type=>{
    if(type==='warn'){
        console.log(`Day la type:warn`);
    }else
    if(type==='error'){
        console.log(`Day la type:eror`)
    }
    else{
        console.log(`Day la type: log`);
    }
})

typeConsole('warn')
typeConsole('error')
typeConsole('')
