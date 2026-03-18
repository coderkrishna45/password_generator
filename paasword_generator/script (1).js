function generatePassword() {
  let lower = "abcdefghijklmnopqrstuvwxyz";
  let upper = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  let number = "0123456789";
  let symbol = "!@#$%^&*()";

  let chars = "";
  
  if (document.getElementById("lower").checked) chars += lower;
  if (document.getElementById("upper").checked) chars += upper;
  if (document.getElementById("number").checked) chars += number;
  if (document.getElementById("symbol").checked) chars += symbol;

  if (chars === "") {
    alert("Select at least one option!");
    return;
  }

  let length = document.getElementById("length").value;
  let password = "";
  
  if(Number(length)>20){
    alert("Password cant be larger than 20 chars");
    return;
  }
  if(Number(length)<4){
    alert("Password cant be smaller than 4 chars");
    return;
  }
  for (let i = 0; i < length; i++) {
    let randomIndex = Math.floor(Math.random() * chars.length);
    password += chars[randomIndex];
  }

  document.getElementById("password").value = password;

  checkStrength(password);
}

function togglePassword() {
  let input = document.getElementById("password");
  let btn = document.getElementById("showBtn");

  if (input.type === "password") {
    input.type = "text";
    btn.innerText = "Hide";
  } else {
    input.type = "password";
    btn.innerText = "Show";
  }
}

function copyPassword() {
  let password = document.getElementById("password").value;
  let btn = document.getElementById("copyBtn");

  if (!password) return;

  navigator.clipboard.writeText(password);

  btn.innerText = "Copied!";

  setTimeout(() => {
    btn.innerText = "Copy";
  }, 1500);
}

function clearPassword() {
  document.getElementById("password").value = "";
  document.getElementById("strength").innerText = "";
}

function checkStrength(password) {
  let text = "";
  let color = "";

  if (password.length < 6) {
    text = "Weak";
    color = "red";
  } else if (password.length < 10) {
    text = "Medium";
    color = "orange";
  } else {
    text = "Strong";
    color = "green";
  }

  let result = document.getElementById("strength");
  result.innerText = "Strength: " + text;
  result.style.color = color;
}
