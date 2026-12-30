let div = document.querySelector(".form-box")
let count = 5

function countOn() {
div.style.display = "none"
document.querySelector(".countdown-box").style.display = "block"
document.querySelector(".timer").innerHTML = count
let countt = setInterval(() => {
    count--
    document.querySelector(".timer").innerHTML = count
    
    if(count == 0){
    clearInterval(countt)
    document.querySelector(".countdown-box").style.display = "none"
    card()
}
}, 1000);

}
document.querySelector(".startCount").onclick = countOn

let userName = document.querySelector(".userName")
let userSurname = document.querySelector(".userSurname")

function card(){
    document.querySelector(".card").style.display = "flex"
    document.querySelector(".greeting-text").innerHTML = `Дорогий(а) ${userName.value} ${userSurname.value}! Щиро вітаємо тебе зі святом`
    
}


document.querySelector(".createAgain").onclick = function(){
    location.reload()
}