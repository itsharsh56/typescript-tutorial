"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
//getters and setters
class User {
    _name;
    age;
    constructor(_name, age) {
        this._name = _name;
        this.age = age;
    }
    //   getname() {
    //     return this.name;
    //   }
    //   setname(value: string) {
    //     return this.name = value;
    //   }
    get name() {
        return this._name;
    }
    set name(value) {
        this._name = value;
    }
}
let u = new User("Harsh", 23);
//# sourceMappingURL=6.js.map