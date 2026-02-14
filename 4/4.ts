// access modifiers on class fields
class Bottlemaker{
    // private halua: string = "halua";
    protected name1 = "Harsh";
    // constructor(public name: string){
    // }
    }

class MetalBottleMaker extends Bottlemaker{
    public material = "metal";

    change(){
        this.name1 = "Harshvardhan";
    }
    // constructor(name:string){
    //     super(name);
    // }
    // getvalue(){
    //     console.log(this.name);
    //     console.log(this.halua);
        //thows error but runs fine as halua is private to 
        //Bottlemaker class and not accessible in MetalBottleMaker class
    // }
}

// let b1 = new MetalBottleMaker("Chillton");
// b1.getvalue();

let b2 = new MetalBottleMaker();
b2.change();

