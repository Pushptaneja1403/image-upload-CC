const form = document.getElementById("uploadForm");

form.addEventListener("submit", async (e) => {

e.preventDefault();

let formData = new FormData(form);

let response = await fetch("http://localhost:5000/upload",{
method:"POST",
body:formData
});

let result = await response.text();

document.getElementById("message").innerText = result;

});