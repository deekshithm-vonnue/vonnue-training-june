class BankAccount {
    balance;
    accountNumber;
    owner;
    constructor(balance, accountNumber, owner) {
        this.balance = balance;
        this.accountNumber = accountNumber;
        this.owner = owner;
    }
    getBalance() {
        console.log(this.balance);
    }
    transfer(amount) {
        this.balance = this.balance + amount;
    }
}
class SavingAccount extends BankAccount {
    constructor(balance, accountNumber, owner) {
        super(balance, accountNumber, owner);
    }
    transfering(amount) {
        this.transfer(amount);
    }
}
// <----------------------------------------------------------Test------------------------------------------------------>
const account = new SavingAccount(10000, 72494380725498569584, "Deekshith");
account.getBalance();
account.transfering(2000);
account.getBalance();
export {};
//# sourceMappingURL=access.js.map