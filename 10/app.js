"use strict";
//guards
Object.defineProperty(exports, "__esModule", { value: true });
function abcd(arg) {
    if (typeof arg === "number") {
        console.log(arg.toFixed(2));
    }
    else if (typeof arg === "string") {
        console.log(arg.toUpperCase());
    }
    else {
        throw new Error("pagal ho gya h kya bhai");
    }
}
abcd(1);
abcd("hello");
abcd(true);
//# sourceMappingURL=app.js.map