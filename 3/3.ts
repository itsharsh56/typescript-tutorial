//this keyword
// class Abcd{
//     name = "Harsh";
//     a = 12;
//     change(){
//         this.name = "Harsh Verma";
//         let b = 13;
//         this.chnagemore();
//     }

//     chnagemore(){
//         console.log("heuy");
//     }
// }

class Bottlemaker{
    constructor(public name: string){
        this.name = name;
    }
}

let b1 = new Bottlemaker("Milton");