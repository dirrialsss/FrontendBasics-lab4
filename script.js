// Завдання 1
const n = 96; // Номер варіанта 
const elementNumber = (n % 10) + 1; // (96 % 10) + 1 = 6 + 1 = 7

const firstElement = document.getElementById("hobby2");    
const secondElement = document.querySelector("#hobby3");   

function getRandomColor() {
    const letters = "0123456789ABCDEF";
    let color = "#";
    for (let i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
}

function toggleColors(element) {
    const bgColor = getRandomColor();
    const textColor = getRandomColor();
    element.style.backgroundColor = bgColor;
    element.style.color = textColor;
}
if (firstElement) {
    firstElement.addEventListener("click", function () {
        toggleColors(this);
    });
}

if (secondElement) {
    secondElement.addEventListener("click", function () {
        toggleColors(this);
    });
}

// Завдання 2 
const addBtn = document.getElementById("addImg");
const zoomInBtn = document.getElementById("zoomIn");
const zoomOutBtn = document.getElementById("zoomOut");
const deleteBtn = document.getElementById("deleteImg");
let img = document.querySelector('img');

let width = img.clientWidth;
let height = img.clientHeight;

addBtn.addEventListener("click", function () {
    if (!img) {
        img = document.createElement("img");
        img.src = "images/munich.jpg"; 
        img.alt = "Munich";
        img.id = "munichPhoto";
        img.className = "munich-photo";
        document.querySelector(".buttons").before(img);
        img.style.width = width + "px";
        img.style.height = height + "px";
    } else {
        alert("❗Зображення вже додано!");
    }
});
zoomInBtn.addEventListener("click", function () {
    if (img) {
        width *= 1.1;   
        height *= 1.1;
        img.style.width = width + "px";
        img.style.height = height + "px";
    }
});
zoomOutBtn.addEventListener("click", function () {
    if (img && width > 100) {
       width *= 0.9;  
        height *= 0.9;
        img.style.width = width + "px";
        img.style.height = height + "px";
    }
});
deleteBtn.addEventListener("click", function () {
    if (img) {
        img.remove();
        img = null;
    
    } else {
        alert("❗Немає зображення для видалення.");
    }
});
