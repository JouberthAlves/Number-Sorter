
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


  const qnt = Number(quantityNumbers.value)
  const min = Number(initialNumber.value)
  const max = Number(finishNumber.value)


  const repeat = document.querySelector(".checkbox").checked;
  const intervalo = max - min + 1

  if (repeat && qnt > intervalo) {
    quantityNumbers.style.border = "2px solid #ff4d4d"

    setTimeout(() => {
      quantityNumbers.style.border = ""
    }, 3000);
  }

  if (min >= max) {
    initialNumber.style.border = "2px solid #ff4d4d"
    finishNumber.style.border = "2px solid #ff4d4d"

    // Remove o erro após 3 segundos
    setTimeout(() => {
      initialNumber.style.border = ""
      finishNumber.style.border = ""
    }, 3000);

    return
  }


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

      if (index === sortNumbers.length - 1) {
        const totalDelay = startTime * 1000;

        setTimeout(() => {
          resetBtn.classList.remove("hidden");
          resetBtn.classList.add("fade-in");
        }, totalDelay);
      }
    })


  }, 500);




  // form.reset()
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

resetBtn.addEventListener("click", () => {
  // 1. Alterna a visibilidade
  sort.classList.remove("hidden", "fade-out");
  sort.classList.add("fade-in");

  result.classList.add("hidden");
  result.classList.remove("fade-in");

  // 2. LIMPA os números sorteados anteriormente do container
  resultContainer.innerHTML = "";

  // 3. Reseta o contador de sorteios para 0
  count.textContent = "0";

  // 4. Garante que o scroll e o foco voltem ao normal
  window.scrollTo(0, 0);

  form.reset()
});