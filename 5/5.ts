//optional properties
class user{
    constructor(public readonly name: string)
    {}

    chnageName()
    {
        // this.name = "hellyow";
        //error: Cannot assign to 'name' because it is a read-only property.
    }
}

let u1 = new user("Harsh");
// u1.chnageName();