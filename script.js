document.getElementById("form").addEventListener("submit", function(e){

e.preventDefault();

let password = document.getElementById("password").value;

if(password.length < 6){

document.getElementById("message").innerHTML =
"Password must be at least 6 characters";

document.getElementById("message").style.color = "red";

}

else{

document.getElementById("message").innerHTML =
"Registration Successful";

document.getElementById("message").style.color = "green";

}

});

async function getUser(){

let response = await fetch('https://randomuser.me/api/');

let data = await response.json();

document.getElementById("user").innerHTML =

`
<p>${data.results[0].name.first}</p>

<img src="${data.results[0].picture.medium}">
`;

}