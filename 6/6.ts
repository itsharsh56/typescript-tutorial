//getters and setters
class User {
  constructor(
    public _name: string,
    public age: number,
  ) {}
//   getname() {
//     return this.name;
//   }

//   setname(value: string) {
//     return this.name = value;
//   }
    get name(){
        return this._name;
    }
    set name(value:string){
        this._name = value;
    }
}

let u = new User("Harsh", 23);
