/**
 * 
 * Buatlah sebuah logika untuk menampilkan jam buka toko secara otomatis
 * 
 * Jika nilai kurang dari 70 maka score adalah D
 * Jika nilai 70-80 maka score adalah C
 * Jika nilai 81-90 maka score adalah B
 * Jika nilai 91-100 maka score adalah A
 * 
 * 
 */

const nilai = 90

function hasil( ) {
    if (nilai < 70) {
        console.log("D");
        
    } else if (nilai < 81)  {
        console.log("C");
        
    }else if (nilai < 91) {
        console.log("B");
        
    }else if (nilai < 101) {
        console.log("A");
        
    }
}

hasil()