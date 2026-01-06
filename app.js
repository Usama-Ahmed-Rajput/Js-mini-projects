// Counter
  let count = 0;
  function increase() {
    document.getElementById("count").innerText = ++count;
  }
  function decrease() {
    document.getElementById("count").innerText = --count;
  }
  function reset() {
    count = 0;
    document.getElementById("count").innerText = count;
  }

  // Show Password
  function togglePassword() {
  const pass = document.getElementById("password");
  const eye = document.getElementById("eye");

  if (pass.type === "password") {
    pass.type = "text";
    eye.classList.replace("fa-eye", "fa-eye-slash");
  } else {
    pass.type = "password";
    eye.classList.replace("fa-eye-slash", "fa-eye");
  }
}

  // Number Checker
  function checkNumber() {
    let n = Number(document.getElementById("num").value);
    let text = (n % 2 === 0 ? "Even" : "Odd") + "<br>";

    if (n <= 1) {
      text += "Not Prime";
    } else {
      let prime = true;
      for (let i = 2; i <= Math.sqrt(n); i++) {
        if (n % i === 0) {
          prime = false;
          break;
        }
      }
      text += prime ? "Prime" : "Not Prime";
    }

    document.getElementById("result").innerHTML = text;
  }