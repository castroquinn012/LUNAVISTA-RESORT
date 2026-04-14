function loginUser(){
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    if(username === "" || password === ""){
        alert("Please enter username and password.");
        return;
    }

    window.location.href = "main.html";
}

function showSection(sectionId){
    let sections = document.querySelectorAll(".section");

    sections.forEach(section => {
        section.classList.remove("active-section");
    });

    document.getElementById(sectionId).classList.add("active-section");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

function confirmBooking(){
    alert("Booking confirmed! Welcome to Luna Vista Resort.");
}

let images = [
    "images/room1.jpg",
    "images/room2.jpg",
    "images/room3.jpg"
];

let index = 0;

function showImage(){
    const slider = document.getElementById("slider-image");
    if(slider){
        slider.src = images[index];
    }
}

function nextSlide(){
    index++;
    if(index >= images.length){
        index = 0;
    }
    showImage();
}

function prevSlide(){
    index--;
    if(index < 0){
        index = images.length - 1;
    }
    showImage();
}

setInterval(function(){
    const slider = document.getElementById("slider-image");
    if(slider){
        nextSlide();
    }
}, 3000);