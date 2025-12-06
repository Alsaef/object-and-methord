
const printKeys=(objects)=>{

    if (obj === null||typeof objects !=='object') {
       return 'invalid' 
    }

    return Object.keys(objects)
}

console.log(printKeys({name: "Ratul", age: 17, city: "Dhaka"}));