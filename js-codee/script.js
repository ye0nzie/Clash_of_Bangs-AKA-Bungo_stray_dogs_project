function validasidata(){
    let nama = document.getElementById("nama").value;
    let email = document.getElementById("email").value;
    let usia = document.getElementById("usia").value;
    let gender = document.getElementById("gender").value;
    let agree = document.getElementById("agree").checked;
    let favtroop = document.getElementById("favtroop").value;
    let reason = document.getElementById("reason").value;
    let sandi = document.getElementById("sandi").value;

    if (nama.length < 3){
        alert("Name must be at least 3 characters");
        return false;
    }

    if (gender === ""){
        alert("Please select your gender!")
        return false;
    }

    let usiaNum = parseInt(usia);
    if (isNaN(usiaNum) || usiaNum <= 0 ){
        alert("Please enter a valid age!");
        return false;
    }

    if (!email.includes("@") || !email.includes(".") || email.startsWith("@")){
        alert("Please enter a valid email address");
        return false;
    }

    
    if (sandi.length < 6){
        alert("Password must be at least 6 characters!");
        return false;
    }
    
    if (favtroop === ""){
        alert("Please select your favourite troop!");
        return false;
    }
    
    if(reason.trim().length < 10){
        alert("Reason to join must be at least 10 characters!");
        return false;
    }
    
    if (!agree){
        alert("You must agree to the terms!");
        return false
    }
    
    alert("Registration Successful, Traveler!");
    window.location.href = "main.html";
    return false;
}


document.addEventListener("DOMContentLoaded", () => {

    const eye = document.querySelector(".eye-icon");
    const password = document.getElementById("sandi");

    if(eye && password){
        eye.addEventListener("click", () => {
            if(password.type === "password"){
                password.type = "text";
                eye.textContent = "🙈";
            } else{
                password.type = "password";
                eye.textContent = "👁️";
            }
        });
    }


    const carousel = document.querySelector('.update-carousel');
    const cards = document.querySelectorAll('.update-card');
    const prev = document.querySelector('.prev');
    const next = document.querySelector('.next');
    
    let index = 0;
    
    function nextSlide(){
        index = (index + 1) % cards.length;
        updateSlide();
    }

    function prevSlide (){
        index = (index - 1 + cards.length) % cards.length;
        updateSlide();
    }
    
    function updateSlide() {
        carousel.style.transform = `translateX(-${index * 100}%)`;
    }

    if(carousel && prev && next){
        next.onclick = nextSlide;
        prev.onclick = prevSlide;

        setInterval(nextSlide, 3000);
    }
    
});