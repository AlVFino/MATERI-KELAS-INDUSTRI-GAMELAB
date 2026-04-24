
function HideEl(){
  $(".one").click(function(){
    $("h2").hide(1000);
  });
}

function HideClass(){
  $(".two").click(function(){
    $(".Pertama").hide(1000);
  });
}

function HideAttr(){
  $(".three").click(function(){
    $('a[href="#"]').hide(1000);
  });
}

$(document).ready(function(){

  HideEl();
  HideClass();
  HideAttr();
});