$(document).ready(function () {

  $('h1').css("color", "blue")

  // penerapan event mouseenter dan mouse leave
  $('#myDiv').mouseenter(function(){
    $(this).text("Kursor mouse Berada Di Dalam")
  })

  $('#myDiv').mouseleave(function(){
    $(this).text("Kursor mouse Berada Di Luar")
  })

  // penerapan event ketika tombol diclick
  $('#myButton').click(function(){
    alert("tomol diklik11")
  })

  // penerapan Event keyboard keypress
  $(document).keypress(function(e){
    var key = String.fromCharCode(Event.which)
    $('#hasil_input').text("Anda Menekan tombol " + key)
  })

  // penerapan Event from submit
  $('#myform').submit(function(event){
    event.preventDefault()
    var nama = $('#nameInput').val()
    var email = $('#emailInput').val()
    $('#hasil_form').text("Nama : " + nama + " Email : " + email)
  })
})
