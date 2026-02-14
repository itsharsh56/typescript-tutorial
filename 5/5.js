"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
//optional properties
class user {
    name;
    constructor(name) {
        this.name = name;
    }
    chnageName() {
        // this.name = "hellyow";
        //error: Cannot assign to 'name' because it is a read-only property.
    }
}
let u1 = new user("Harsh");
// u1.chnageName();
//# sourceMappingURL=5.js.map