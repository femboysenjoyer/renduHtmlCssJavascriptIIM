//fonction qui permet de passer du Dark Mode (mode de base) au Light Mode, avec un fond plus clair et du texte foncé
let lightModeButton = document.getElementById("lightMode");

let site = document.querySelectorAll("body");
let paragraph = document.querySelectorAll("h4");
let textH1 = document.querySelectorAll("h1");
let textH2 = document.querySelectorAll("h2");

function lightMode() {
    paragraph.forEach(function(allParagraph){
        allParagraph.classList.toggle("light")
    })

    site.forEach(function(backgroundColour){
        backgroundColour.classList.toggle("light")
    })

    textH2.forEach(function(allSubtitles){
        allSubtitles.classList.toggle("light")
    })

    textH1.forEach(function(titleColour){
        titleColour.classList.toggle("light")
    })

}

// fonction pour le bouton qui se trouve en haut à gauche, l'icone d'Alice penguin, qui mène à une page HTML qui présente le Tab menu
let tabMenuButton = document.getElementById("tabMenu") 

function tabMenu(){
    tabMenuButton.addEventListener(`click`, function() {
    window.location.href = 'Alice.html';
    });
    
}

function statPerso1(){
    let tableau1 = document.getElementById("statAoko")
    let button1 = document.getElementById("Aoko")
    let tableau2 = document.getElementById("statAlice")
    let button2 = document.getElementById("Alice")
    let tableau3 = document.getElementById("statShizuki")
    let button3 = document.getElementById("Shizuki")

    tableau1.style.display = "block";
    tableau2.style.display = "none";
    tableau3.style.display = "none";
}

function statPerso2(){
    let tableau1 = document.getElementById("statAoko")
    let button1 = document.getElementById("Aoko")
    let tableau2 = document.getElementById("statAlice")
    let button2 = document.getElementById("Alice")
    let tableau3 = document.getElementById("statShizuki")
    let button3 = document.getElementById("Shizuki")

    tableau1.style.display = "none";
    tableau2.style.display = "block";
    tableau3.style.display = "none";
}

function statPerso3(){
    let tableau1 = document.getElementById("statAoko")
    let button1 = document.getElementById("Aoko")
    let tableau2 = document.getElementById("statAlice")
    let button2 = document.getElementById("Alice")
    let tableau3 = document.getElementById("statShizuki")
    let button3 = document.getElementById("Shizuki")

    tableau1.style.display = "none";
    tableau2.style.display = "none";
    tableau3.style.display = "block";
}