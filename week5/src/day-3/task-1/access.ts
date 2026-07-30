class BankAccount {
  constructor(
    private balance: number,
    readonly accountNumber: number,
    public owner: string,
  ) {}
  getBalance() {
    console.log(this.balance);
  }

  protected transfer(amount: number) {
    this.balance = this.balance + amount;
  }
}

class SavingAccount extends BankAccount {
  constructor(balance: number, accountNumber: number, owner: string) {
    super(balance, accountNumber, owner);
  }

  transfering(amount:number){
     this.transfer(amount)
  }
}

// <----------------------------------------------------------Test------------------------------------------------------>
const account = new SavingAccount(10000, 72494380725498569584, "Deekshith");
account.getBalance();
account.transfering(2000);
account.getBalance()