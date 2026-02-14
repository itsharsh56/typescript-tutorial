//generics and its functions, interfaces, classes

//functions
function logger<T>(a: T){
    console.log(a);
}

logger<string>("heyyy");
logger<number>(12);
logger<boolean>(true);


//interfaces
interface Halua<T> {
    name: string;
    age: number;
    key: T;
}

function acbd(obj: Halua<string>){
    console.log(obj);
}

acbd({name: "foo", age: 12, key: "bar"});

//classes
class BottleMaker<T>{
    constructor(public key: T){}
}

let b1 = new BottleMaker<string>("water");
let b2 = new BottleMaker<number>(12);
console.log(b1,b2);
