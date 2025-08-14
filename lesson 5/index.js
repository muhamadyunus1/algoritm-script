
function yoshHisobla(tugilganYil) {
    let hozirgiYil = new Date().getFullYear();
    return hozirgiYil - tugilganYil;
}


function kopaytir(a, b) {
    return a * b;
}


function bol(a, b) {
    if (b === 0) {
        return "0 ga bo‘lish mumkin emas!";
    }
    return a / b;
}

function qosh(a, b) {   
    return a + b;
}


function ayr(a, b) {
    return a - b;
}

console.log("Yosh:", yoshHisobla(2005));
console.log("Ko‘paytirish:", kopaytir(5, 3));xq     
console.log("Bo‘lish:", bol(10, 2));
console.log("Qo‘shish:", qosh(7, 8));
console.log("Ayirish:", ayr(15, 6));
x