for(let i = 1; i <= 5; i++){
  let text = ""
  for(let j = 1; j <= 5 - i; j++){
    text +=" "
  }
  for(let k = 1;k <= 1 * i - 1; k++){
    text += "*"
  }
console.log(text)

}