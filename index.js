const InputText = document.getElementById("Inputtext");
const ConvertButtonC = document.getElementById("ConvertbuttonC");
const ConvertButtonF = document.getElementById("ConvertbuttonF");
const OutputText = document.getElementById("Outputtext");

ConvertButtonC.addEventListener("click", function() {
    const TempNumber = parseFloat(InputText.value);
    const Farenheit = ConvertCtoF(TempNumber);
    OutputText.textContent = TempNumber + " C is " + Farenheit + " F";
})

ConvertButtonF.addEventListener("click", function() {
    const TempNumber = parseFloat(InputText.value);
    const Celscius = ConvertFtoC(TempNumber);
    OutputText.textContent = TempNumber + " F is " + Celscius + " C";
})

function ConvertFtoC(TempNumber) {
    return (TempNumber - 32) * 5/9;
}
function ConvertCtoF(TempNumber) {
    return (TempNumber * 9/5) + 32;
}