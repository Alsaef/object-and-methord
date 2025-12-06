const mergeObj=(obj1,obj2)=>{
if (obj1 === null || obj2 === null || typeof obj1 !== 'object' || typeof obj2 !== 'object') {
    return 'Invalid';
  }

  const newObject={...obj1,...obj2}

  return newObject
   
}

console.log(mergeObj({a:1, b:2}, {b:5, c:3}));