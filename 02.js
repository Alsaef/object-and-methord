// countProps({a:1, b:2, c:3}) → 3

const countProps=(objects)=>{
  if (objects === null||typeof objects !=='object') {
       return 'invalid' 
    }

    return Object.keys(objects).length
}
console.log(countProps({a:1, b:2, c:3}));