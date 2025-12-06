const toPairs=(objects)=>{
   if (objects === null||typeof objects !=='object') {
       return 'invalid' 
    }

    const result=Object.entries(objects)
    
  return result
   
}

console.log(toPairs({a:1, b:2}));