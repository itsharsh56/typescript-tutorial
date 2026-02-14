"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
//abstract classes
class Payment {
    amount;
    account;
    constructor(amount, account) {
        this.amount = amount;
        this.account = account;
    }
    isPaymentValid(amount) {
        return this.amount > 0;
    }
}
class CreditCardPayment extends Payment {
    cardNumber;
    constructor(amount, account, cardNumber) {
        super(amount, account);
        this.cardNumber = cardNumber;
    }
}
//# sourceMappingURL=7.js.map