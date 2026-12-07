// let myName ="hitesh     "
// let mychannel="chai     "

// console.log(myName.truelength);


let myHeros = ["thor", "spiderman"]

let heroPower ={
    thor:"hammer",
    spiderman:"sling",

    getSpiderPower: function(){
        console.log(`Spidy power is ${this.spiderman}`);
        
    }
}

Object.prototype.hitesh = function(){
    console.log(`hitesh is present in all object`);
    
}

Array.prototype.heyHitesh = function(){
    console.log(`Hitesh says hello`);
}

// heroPower.hitesh()
// myHeros.hitesh()
// myHeros.heyHitesh()
// heroPower.heyHitesh()// ye nahi kamm karega 




// inheritance


const User = {
    name: "chai",
    email:"chai@google.com"
}


const Teacher = {
    makeVideo: true
}

const TeachingSupport = {
    isAvailable: false

}

const TASupport = {
    makeAssignment: 'JS assignment',
    fullTime: true,
    __proto__: TeachingSupport
}

Teacher.__proto__ = User

// modern syntax 
Object.setPrototypeOf(TeachingSupport, Teacher)

let anotherusername = 'ChaiaurCode     '

String.prototype.trueLength = function(){
    console.log(`${this}`);
    // console.log(`${this.name}`);
    console.log(`True length is: ${this.trim().length}`);
    
    
}

anotherusername.trueLength()
"hitesh".trueLength()
"iceTea".trueLength()





