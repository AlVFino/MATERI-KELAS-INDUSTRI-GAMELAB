
    // Tambahkan kelas 'highlight' 
    $('#addClassBtn').click(function () {
      $('#example').addClass('highlight');
    });

    // Hapus kelas 'highlight' 
    $('#removeClassBtn').click(function () {
      $('#example').removeClass('highlight');
    });

    // Cek paragraf memiliki kelas 'highlight'
    $('#hasClassBtn').click(function () {
      if ($('#example').hasClass('highlight')) {
        alert('Paragraf memiliki kelas "highlight".');
      } else {
        alert('Paragraf tidak memiliki kelas "highlight".');
      }
    });

    // Atur atribut placeholder pada input
    $('#attrBtn').click(function () {
      $('#inputField').attr('placeholder', 'Masukkan teks di sini');
    });

    // Hapus atribut title dari input
    $('#removeAttrBtn').click(function () {
      $('#inputField').removeAttr('title');
    });

    // Ubah isi HTML 
    $('#htmlBtn').click(function () {
      $('#example').html('<strong>Konten HTML telah diubah!</strong>');
    });

    // Ubah hanya teks 
    $('#textBtn').click(function () {
      $('#example').text('Teks telah diubah!');
    });

    // Tambahkan konten ke akhir paragraf
    $('#appendBtn').click(function () {
      $('#example').append(' <em>Konten tambahan!</em>');
    });

    // Hapus paragraf dari halaman
    $('#removeBtn').click(function () {
      $('#example').remove();
    });
