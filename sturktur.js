// function penilaian(nilai){
//     if(nilai >= 90){
//         console.log("Jenius");
//     } else if(nilai >= 70) {
//         console.log('Pintar');
//     } else if (nilai >= 50) {
//         console.log('Kurang');
//     } else {
//         console.log("Anda Tidak Lulus");
//     }
// }

function penilaian(nilai) {
    if (nilai >= 90) {
        console.log('Pintar');
    } else if (nilai >= 70) {
        console.log('Standart');
    } else if (nilai >= 50) {
        console.log('Kurang');
    } else if (nilai >= 1)
        console.log("Anda Tidak Lulus");
    else {
        console.log("Nilai Tidak Valid");
    }
}
penilaian(50);

function pesanMenu(pesanan){
    switch (pesanan) {
        case "1":
            document.getElementById("tag11").innerHTML = "Harga Nasi Goreng: 10000";
            break;
        case "2":
            document.getElementById("tag11").innerHTML = "Harga Nasi Pecel: 15000";
            break;
        case "3":
            document.getElementById("tag11").innerHTML = "Harga Mie Ayam: 12000";
            break;
        case "4":
            document.getElementById("tag11").innerHTML = "Harga Mie Goreng: 13000";
            break;
        case "5":
            document.getElementById("tag11").innerHTML = "Harga Ayam Goreng: 14000";
            break;
        case "6":
            document.getElementById("tag11").innerHTML = "Harga Ayam Pecel: 16000";
            break;
        default:
            document.getElementById("tag11").innerHTML = "Harga Tidak Tersedia";
            break;
    }

}

let datasantri = ["zidan","harits","irgi","yusuf"]
// INGIN

let end = datasantri.length;
console.log(end);

for(let start = 0; start < datasantri.lenght;start++);
console.log(datasantri[start])

