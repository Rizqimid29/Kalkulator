let memory = 0;
let isOn = false;

$(document).ready(function () {
  const display = document.getElementById("display"); // native DOM

  // Tombol ON (pakai jQuery + DOM)
$("#on").click(function () {
    isOn = true;
    display.value = "";
    display.placeholder = "0"; // native DOM
});

  // Tombol OFF (pakai DOM)
document.getElementById("off").addEventListener("click", function () {
    isOn = false;
    display.value = "";
    display.placeholder = "";
});

  // Tombol angka (pakai jQuery)
$(".angka").click(function () {
    if (isOn) {
      display.value += $(this).text(); // kombinasi DOM + jQuery
    }
});

  // Tombol operator (pakai DOM)
const operatorButtons = document.querySelectorAll(".operator");
operatorButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      if (isOn) {
        display.value += ` ${button.textContent} `;
      }
    });
});

  // Tombol fungsi (pakai jQuery)
$(".fungsi").click(function () {
    const val = $(this).text();

    if (!isOn && val !== "ON/AC") return;

    if (val === "ON/AC") {
      display.value = "";
    } else if (val === "DEL") {
      display.value = display.value.trim().slice(0, -1);
    } else if (val === "=") {
      try {
        display.value = eval(display.value);
      } catch {
        display.value = "Error";
      }
    } else if (val === "M+") {
      memory += parseFloat(display.value || 0);
    } else if (val === "M-") {
      memory -= parseFloat(display.value || 0);
    } else if (val === "MRC") {
      display.value = memory;
    } else if (val === "GT") {
      alert("GT belum diimplementasi.");
    } else if (val === "MU") {
      alert("MU belum diimplementasi.");
    }
  });
});
