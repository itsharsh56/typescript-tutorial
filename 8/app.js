"use strict";
//generics and its functions, interfaces, classes
Object.defineProperty(exports, "__esModule", { value: true });
//functions
function logger(a) {
    console.log(a);
}
logger("heyyy");
logger(12);
logger(true);
function acbd(obj) {
    console.log(obj);
}
acbd({ name: "foo", age: 12, key: "bar" });
//classes
class BottleMaker {
    key;
    constructor(key) {
        this.key = key;
    }
}
let b1 = new BottleMaker("water");
let b2 = new BottleMaker(12);
console.log(b1, b2);
//# sourceMappingURL=app.js.map