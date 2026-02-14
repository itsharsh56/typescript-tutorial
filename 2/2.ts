//constructors
// class Bottlemaker{
//     constructor(public name: string, public price: number) {}
//     }

//     let b1 = new Bottlemaker("Milton",1200);
//     let b2 = new Bottlemaker("Cello", 800);

class music{
    constructor(public name: string, public artist: string, public thumbnail : string = "somethumbnail.jpg",public lenght: number,public free: boolean) {

    }
}
let m1 = new music("Shape of you", "Ed Sheeran", "shapeofyou.jpg", 4.24, false);
let m2 = new music("Believer", "Imagine Dragons", "believer.jpg", 3.24, true);