//type guards -> type narrowing

function abcd (arg: string | number) {
    if (typeof arg === "number") {
        console.log(arg.toFixed(2));
    }
    else if (typeof arg === "string"){
        console.log(arg.toUpperCase());
    }
    else{
        throw new Error("pagal ho gya h kya bhai");
    }
}

abcd(1);
abcd("hello");
abcd(true as any);

//typeof intanceof
class TvKaRemote {
    switchtvoff(){
        console.log("off kr de yrr");
    }
}

class CarKaRemote {
    switchcaroff(){
        console.log("off kr yrr");
    }
}

const tv = new TvKaRemote();
const car = new CarKaRemote();

function switchoffkrde(remote: TvKaRemote | CarKaRemote) {
    if(remote instanceof TvKaRemote){
        remote.switchtvoff();
    }
    else if(remote instanceof CarKaRemote){
        remote.switchcaroff();
    }
}