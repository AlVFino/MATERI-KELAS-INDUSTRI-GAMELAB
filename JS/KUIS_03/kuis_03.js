function cekRumah(rumah) {
  // Cek kawasan
  if (rumah.rawanBanjir || rumah.rawanLongsor || rumah.kawasanIndustri) {
    return "Tidak sesuai dengan kriteria (kawasan tidak memenuhi)";
  }

  // Cek luas tanah dan bangunan
  if (rumah.luasTanah < 800 || rumah.luasBangunan < 400) {
    return "Tidak sesuai dengan kriteria (luasan tidak memenuhi)";
  }

  // Cek fasilitas
  if (!rumah.kolamRenang || !rumah.parkirLuas || !rumah.kebun) {
    return "Tidak sesuai dengan kriteria (fasilitas tidak lengkap)";
  }

  return "Sesuai dengan semua kriteria!";
}

// cek kriteria rumah
console.log(cekRumah({
  rawanBanjir: false,
  rawanLongsor: false,
  kawasanIndustri: false,
  luasTanah: 1000,
  luasBangunan: 500,
  kolamRenang: true,
  parkirLuas: true,
  kebun: true
}));
