$(document).ready(function () {

  $('h1').css({
    "color": "black"
  })

$('#myButton')
  .css({
    "background-color": "blue",
    "color": "white",
    "padding": "10px",
    "border": "none",
    "border-radius": "5px",
    "cursor": "pointer"
  })
  .hover(
    function () {
      $(this).css("background-color", "red");
    },
    function () {
      $(this).css("background-color", "blue");
    }
  )
  //  penerapan event ketika tombol diclick
  .click(function(){
    alert("Pendaftaran Berhasil!!")
  })


  // penerapan event mouseenter dan mouseleave
  $('#myDiv').mouseenter(function(){
    $(this).text("Kursor mouse Berada Di Dalam Area Merah")
  })

  $('#myDiv').mouseleave(function(){
    $(this).text("Kursor mouse Berada Di Luar Area Merah")
  })


  // penerapan Event keyboard keypress
  $('#myInput').keypress(function(e){
    var key = String.fromCharCode(e.which)
    $('#hasil_input').text("Anda Menekan tombol " + key)
  })

  // penerapan Event from submit
  $('#myform').submit(function(event){
    event.preventDefault()
    var nama = $('#nameInput').val()
    var email = $('#emailInput').val()
    $('#hasil_form').text("Nama : " + nama  + " Email : " + email)
  })
})

$(window).on('load', function () {
  alert("Halaman Telah di Muat Ulang");
});