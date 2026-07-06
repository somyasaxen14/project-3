// Dark Mode
const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", function () {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        themeBtn.innerText = "☀️ Light Mode";
    } else {
        themeBtn.innerText = "🌙 Dark Mode";
    }
});


// Counter
let count = 0;

const countText = document.getElementById("count");

document.getElementById("increase").addEventListener("click", function () {
    count++;
    countText.innerText = count;
});

document.getElementById("decrease").addEventListener("click", function () {
    count--;
    countText.innerText = count;
});

document.getElementById("reset").addEventListener("click", function () {
    count = 0;
    countText.innerText = count;
});


// Show / Hide Text
const message = document.getElementById("message");
const toggleBtn = document.getElementById("toggleBtn");

toggleBtn.addEventListener("click", function () {

    if (message.style.display === "none") {
        message.style.display = "block";
        toggleBtn.innerText = "Hide Text";
    } else {
        message.style.display = "none";
        toggleBtn.innerText = "Show Text";
    }

});


// Random Background Color
const colors = [
    "#f4f4f4",
    "#ffe4e1",
    "#e6ffe6",
    "#e6f2ff",
    "#fff8dc",
    "#f0e68c"
];

let index = 0;

document.getElementById("bgBtn").addEventListener("click", function () {

    index++;

    if (index >= colors.length) {
        index = 0;
    }

    document.body.style.backgroundColor = colors[index];

});


// Digital Clock
function updateClock() {

    const now = new Date();

    let h = String(now.getHours()).padStart(2, "0");
    let m = String(now.getMinutes()).padStart(2, "0");
    let s = String(now.getSeconds()).padStart(2, "0");

    document.getElementById("clock").innerText =
        `${h}:${m}:${s}`;
}

setInterval(updateClock, 1000);

updateClock();

// Image Slider

const images = document.querySelectorAll(".slider img");
let current = 0;

function showImage(index){
    images.forEach(img => img.classList.remove("active"));
    images[index].classList.add("active");
}

showImage(current);

document.getElementById("nextBtn").onclick = function(){
    current = (current + 1) % images.length;
    showImage(current);
};

document.getElementById("prevBtn").onclick = function(){
    current = (current - 1 + images.length) % images.length;
    showImage(current);
};

// Form Validation

document.getElementById("submitBtn").onclick=function(){

let name=document.getElementById("name").value;

let email=document.getElementById("email").value;

let result=document.getElementById("result");

if(name=="" || email==""){

result.innerHTML="❌ Please fill all fields";

result.style.color="red";

}

else{

result.innerHTML="✅ Form Submitted Successfully";

result.style.color="green";

}

}