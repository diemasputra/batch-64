const form = document.getElementById("addProject");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const inputUserName = document.getElementById("idUsername");
  const inputPassword = document.getElementById("idPassword");

  console.log(
    `Nama User: ${inputUserName.value} \nNama Password: ${inputPassword.value} `
  );
});
