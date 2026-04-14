
const inputs = document.querySelectorAll('input');
const initialFontSize = 32;
const sortBtn = document.getElementById("submit")




inputs.forEach(input => {

  input.style.fontSize = initialFontSize + 'px';

  input.addEventListener('input', function () {
    let fontSize = initialFontSize;
    this.style.fontSize = fontSize + 'px';

    while (this.scrollWidth > this.clientWidth && fontSize > 12) {
      fontSize--;
      this.style.fontSize = fontSize + 'px';
    }
  });
});
