const input = document.getElementById("inputBox");
const buttons = document.querySelectorAll("button");
let string = "";
let arr = Array.from(buttons)
arr.forEach(button => {
  button.addEventListener('click', (e) =>{
    if(e.target.innerHTML == '='){
      string = eval(string);
      input.value = string;
    }
    else if (e.target.innerHTML == 'AC') {
      string = "";
      input.value = string;
      
    }
    else if (e.target.innerHTML == 'DEL') {
      string = string.substring(0, string.length-1);
      input.value = string;
      
    }
    else{
      string += e.target.innerHTML;
      input.value = string;

    }
  })
})

 

// buttons.forEach(btn => {
//   btn.addEventListener("click", () => {
//     const value = btn.innerText;

//     if (value === "C") {
//       expression = "";
//       screen.value = "";
//     } 
//     else if (value === "=") {
//       try {
//   // 
//         const safeExp = expression.replace(/\^/g, "**");
//         screen.value = eval(safeExp);
//         expression = screen.value.toString();
//       } catch {
//         screen.value = "Error";
//         expression = "";
//       }
//     } 
//     else {
//       expression += value;
//       screen.value = expression;
//     }
//   });
// });


