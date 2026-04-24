$(document).ready(function() {
  // Menampilkan elemen dengan efek fadeIn
  $('#fadeInBtn').click(function() {
    $('#text').fadeIn(1000, 'linear');
  });

  // Menyembunyikan elemen dengan efek fadeOut
  $('#fadeOutBtn').click(function() {
    $('#text').fadeOut(1000, 'linear');
  });

  // Mengubah opacity elemen menjadi 0.5
  $('#fadeToBtn').click(function() {
    $('#text').fadeTo(1000, 0.5, 'linear');
  });

  // Toggle fade, menampilkan jika disembunyikan dan sebaliknya
  $('#fadeToggleBtn').click(function() {
    $('#text').fadeToggle(1000, 'linear');
  });

  // Menampilkan elemen dengan efek show
  $('#showBtn').click(function() {
    $('#text').show(1000, 'linear');
  });

  // Menyembunyikan elemen H3
  $('#hideBtn').click(function() {
    $('#judul').hide(1000, 'linear');
  });

  // Toggle show/hide untuk elemen H3
  $('#toggleBtn').click(function() {
    $('#judul').toggle(1000, 'linear');
  });

  // Menyembunyikan elemen dengan efek slide ke atas
  $('#slideUpBtn').click(function() {
    $('#text').slideUp(1000, 'linear');
  });

  // Menampilkan elemen dengan efek slide ke bawah
  $('#slideDownBtn').click(function() {
    $('#text').slideDown(1000, 'linear');
  });

  // Toggle efek slide atas/bawah
  $('#slideToggleBtn').click(function() {
    $('#text').slideToggle(1000, 'linear');
  });

  // Animasi memindahkan kotak ke atas
  $('#animateBtn').click(function() {
    $('#box').animate({
      'margin-top': 0
    }, 1000, 'linear');
  });
});
