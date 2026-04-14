
const inputs = document.querySelectorAll('input');
const initialFontSize = 32;


const quantityNumbers = document.getElementById("quantityNumbers")
const initialNumber = document.getElementById("initialNumber")
const finishNumber = document.getElementById("finishNumber")
const sortBtn = document.getElementById("btn")
const form = document.getElementById("submit")

const sort = document.querySelector(".sort")
const result = document.querySelector(".textResult")
const resetBtn = document.getElementById("btnReset")
const resultContainer = document.querySelector(".results")
// const resultContainers = document.querySelector(".results")

const count = document.getElementById("count")



form.addEventListener("submit", (e) => {
  e.preventDefault();
  
  
  
  const repeat = document.querySelector(".checkbox").checked;
  
  const qnt = quantityNumbers.value
  const min = initialNumber.value
  const max = finishNumber.value
  
  const sortNumbers = sortNumber(Number(qnt), Number(min), Number(max), repeat)
  // console.log(sortNumbers)
  
  sort.classList.add("fade-out")
  setTimeout(() => {
    // resultContainer.innerHTML = ""
    sort.classList.add("hidden")
    result.classList.remove("hidden")
    result.classList.add("fade-in")


    sortNumbers.forEach((num, index) => {
      const numberElement = document.createElement("div")


      numberElement.classList.add("result")
      numberElement.classList.add("number-pop")

      const startTime = index * 1.2
      const rotateTime = startTime + 0.4

      numberElement.style.animationDelay = `${startTime}s, ${rotateTime}s`

      setTimeout(() => {
        count.textContent = index + 1
      }, startTime * 950)


      numberElement.textContent = num
      resultContainer.appendChild(numberElement)
    })


  }, 500);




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
  input.addEventListener('input', () => {
    // 1. Limpa letras (o que você já faz)
    input.value = input.value.replace(/\D+/g, "");

    // 2. Aplica limites diferentes baseados no ID do input
    if (input.id === "quantityNumbers") {
      // Limite para QUANTIDADE: Máximo 10
      if (Number(input.value) > 10) {
        input.value = "10";
      }
    } else {
      // Limite para os outros (DE/ATÉ): Máximo 999
      if (Number(input.value) > 999) {
        input.value = "999";
      }
    }

    // 3. Sua lógica de diminuir a fonte (usando 'input' em vez de 'this')
    let fontSize = initialFontSize;
    input.style.fontSize = fontSize + 'px';

    while (input.scrollWidth > input.clientWidth && fontSize > 12) {
      fontSize--;
      input.style.fontSize = fontSize + 'px';
    }
  });
});