
function tombol(){
  $(".btn").hover(function(){
    $("p").css({
      "color" : "red",
      "font-weight" : "bold"
    });
  })
}


$(document).ready(function(){
  tombol()
});