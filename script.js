const calculator_container = document.getElementById("calculator_container");
const displayArea = document.getElementById("display_area");
calculator_container.addEventListener("click", (e) => {
  if (e.target.nodeName === "BUTTON") {
    switch (e.target.textContent) {
      case "C":
        clear();
        break;
      case "DEL":
        deleteOneValue();
        break;
      case "=":
        evaluate();
        break;
      default:
        addToDisplayArea(e.target.textContent);
    }
  }
});

function clear() {
  displayArea.textContent = "";
}
function addToDisplayArea(value) {
  displayArea.textContent = displayArea.textContent + value;
}
function deleteOneValue() {
  let currentContent = displayArea.textContent;
  displayArea.textContent = currentContent.substring(
    0,
    currentContent.length - 1
  );
}
function evaluate(){
try{
const expresssion = displayArea.textContent;
if (!expresssion)return;
const result = eval(expresssion);
displayArea.textContent = result;
}
catch (error){
  displayArea.textContent = "Error";
}

}
