"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// access modifiers on class fields
class Bottlemaker {
    // private halua: string = "halua";
    name1 = "Harsh";
}
class MetalBottleMaker extends Bottlemaker {
    material = "metal";
    change() {
        this.name1 = "Harshvardhan";
    }
}
// let b1 = new MetalBottleMaker("Chillton");
// b1.getvalue();
let b2 = new MetalBottleMaker();
b2.change();
//# sourceMappingURL=4.js.map