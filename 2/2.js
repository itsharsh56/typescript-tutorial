"use strict";
//constructors
// class Bottlemaker{
//     constructor(public name: string, public price: number) {}
//     }
Object.defineProperty(exports, "__esModule", { value: true });
//     let b1 = new Bottlemaker("Milton",1200);
//     let b2 = new Bottlemaker("Cello", 800);
class music {
    name;
    artist;
    thumbnail;
    lenght;
    free;
    constructor(name, artist, thumbnail = "somethumbnail.jpg", lenght, free) {
        this.name = name;
        this.artist = artist;
        this.thumbnail = thumbnail;
        this.lenght = lenght;
        this.free = free;
    }
}
let m1 = new music("Shape of you", "Ed Sheeran", "shapeofyou.jpg", 4.24, false);
let m2 = new music("Believer", "Imagine Dragons", "believer.jpg", 3.24, true);
//# sourceMappingURL=2.js.map