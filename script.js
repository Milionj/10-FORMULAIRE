const form = document.getElementById('formulaire');
const prenom = document.getElementById('prenom');
const nom = document.getElementById('nom');
const email = document.getElementById('email');
const message = document.getElementById('message');
const msgError = document.querySelectorAll('.error');
const titre = document.getElementById('titre');
form.addEventListener('submit', function(e){
e.preventDefault();

msgError.forEach(error => {
error.classList.add('invisible');
});

const prenomValue = prenom.value.trim();
console.log(prenomValue, "prenom");
const nomValue = nom.value.trim();
console.log(nomValue, "nom");
const emailValue = email.value.trim();
console.log(emailValue, "email");
const messageValue = message.value.trim();
console.log(messageValue, "message");

    // console.log('formulaire envoyé');
    if (prenomValue.length <2 || prenomValue.length > 10){
        console.log("erreur prenom");
        prenom.nextElementSibling.classList.remove('invisible');
         }else  if (nomValue.length <2 || nomValue.length > 10){
        console.log("erreur nom");
        nom.nextElementSibling.classList.remove('invisible');
         }else  if (messageValue.length <2 || messageValue.length > 10){
        console.log("erreur message");
        message.nextElementSibling.classList.remove('invisible');
    }else{
        console.log('succes');
        titre.innerText = ' Votre message a été envoyé !';
        form.remove();
    }
});