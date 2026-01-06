console.log("JS loaded")

let convertBtn = document.getElementById("convert")
let inputElem = document.getElementById("input-el")
let lengthElem = document.getElementById("length")
let volumeElem = document.getElementById("volume")
let massElem = document.getElementById("mass")

convertBtn.addEventListener("click", function(){
    const value = Number(inputElem.value)
    lengthElem.textContent = `${value} meters = ${(value * 3.28084).toFixed(3)} feet | ${inputElem.value} feet = ${(value/3.28084).toFixed(3)} meters`;
    volumeElem.textContent = `${value} liters = ${(value * 0.264172).toFixed(3)} gallons | ${inputElem.value} gallons = ${(value/0.264172).toFixed(3)} liters`
    massElem.textContent = `${value} kilos = ${(value * 2.20462).toFixed(3)} pounds | ${inputElem.value} pounds = ${(value/2.20462).toFixed(3)} kilos`
})