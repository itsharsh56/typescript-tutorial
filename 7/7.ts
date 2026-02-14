//abstract classes
class Payment{
    constructor(protected amount: number, protected account: number) {}

    isPaymentValid(amount: number){
        return this.amount > 0;
    }
}

class CreditCardPayment extends Payment{
    constructor(amount: number, account: number, private cardNumber: string) {
        super(amount, account);
    }
}

