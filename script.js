
const inputs = document.querySelectorAll('input');
const initialFontSize = 32;


const quantityNumbers = document.getElementById("quantityNumbers")
const initialNumber = document.getElementById("initialNumber")
const finishNumber = document.getElementById("finishNumber")
const sortBtn = document.getElementById("btn")
const form = document.getElementById("submit")

form.addEventListener("submit", (e) => {
  e.preventDefault();



  const repeat = document.querySelector(".checkbox").checked;

  const qnt = quantityNumbers.value
  const min = initialNumber.value
  const max = finishNumber.value

  const sortNumbers = sortNumber(Number(qnt), Number(min), Number(max), repeat)
  console.log(sortNumbers)
  form.reset()
});


function sortNumber(qnt, min, max, repeat) {
  const resultado = []

  if (repeat) {
    while (resultado.length < qnt) {
      const numeroSorteado = Math.floor(Math.random() * (max - min + 1)) + min;


      if (!resultado.includes(numeroSorteado)) {
        resultado.push(numeroSorteado);
      }
    }
  } else {
    for (i = 0; i < qnt; i++) {
    const numeroSorteado = Math.floor(Math.random() * (max - min + 1)) + min
    resultado.push(numeroSorteado)
  }
  }

  return resultado
}

inputs.forEach(input => {

  input.style.fontSize = initialFontSize + 'px';



  input.addEventListener('input', () => {
    const regex = /\D+/g
    input.value = input.value.replace(regex, "")
    console.log(inputs.value)

    let fontSize = initialFontSize;

    this.style.fontSize = fontSize + 'px';



    while (this.scrollWidth > this.clientWidth && fontSize > 12) {

      fontSize--;

      this.style.fontSize = fontSize + 'px';

    }

  });

});