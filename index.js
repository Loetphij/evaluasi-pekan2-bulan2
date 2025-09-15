import {lihatBuku, tambahBuku, updateBuku, hapusBuku} from "./buku.js"

tambahBuku("Negeri 5 Menara", "Ahmad Fuadi", 2009)
tambahBuku("Hujan", "Tere Liye", 2009)
tambahBuku("Bumi Manusia", "Pramoedya Ananta Toer", 2009)
lihatBuku();

tambahBuku("Fiqh Sunnah", "Sayyid Sabiq", 1995);
tambahBuku("Tafsir Ibnu Katsir", "Ibnu Katsir", 2000);

lihatBuku();

updateBuku(1, { tersedia: false });
lihatBuku();

hapusBuku(2);
lihatBuku();


updateBuku(2, {tersedia : false})

