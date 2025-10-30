class Karyawan {
  constructor(nama, gaji) {
    this.nama = nama;
    this.gaji = gaji;
  }

  hitungBonus() {
    return 0; // method dasar, akan di-override oleh subclass
  }
}

class KaryawanTetap extends Karyawan {
  hitungBonus() {
    return this.gaji * 0.10; // 10% dari gaji
  }
}

class KaryawanKontrak extends Karyawan {
  hitungBonus() {
    return this.gaji * 0.05; // 5% dari gaji
  }
}

// daftar karyawan
const daftarKaryawan = [
  new KaryawanTetap("Budi", 80000000)
  new KaryawanKontrak("Sita", 60000000)
];

// hitung total bonus
let totalBonus = 0;

for (const karyawan of daftarKaryawan) {
  const bonus = karyawan.hitungBonus();
  console.log(karyawan.nama + " menerima bonus: Rp " + bonus);
  totalBonus += bonus;
}

console.log("Total bonus yang harus dibayarkan: Rp " + totalBonus);
