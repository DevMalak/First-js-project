let userEmail = document.querySelector("#useremail")
let userPass = document.querySelector("#userpass")
let logbtn = document.querySelector("#logbtn")
let errMess = document.querySelector("#errMess")
let succMess = document.querySelector("#succMess")
let form = document.querySelector("form")
let QuestionsNum = document.querySelector("#questionsNum")
let strTestBtn = document.querySelector("#strTestBtn")
let testScreen = document.querySelector("#testScreen")
let testSection = document.querySelector("#test")
let submitBtn = document.querySelector("#submitBtn")
let resultBox = document.querySelector("#resultBox")
let logoutBtn = document.querySelector("#logoutBtn")
let cartona = ''

window.onload = function() {
    
    if (localStorage.getItem("Islogin") === "True") {
        GoToTestPage()
    } else {
        
        form.classList.replace("d-none","d-block")
        testSection.classList.replace("d-block","d-none")
    }
}

logbtn.addEventListener("click", (e) => {
    e.preventDefault()

    if (userEmail.value != "aa@" || userPass.value != "1234") {
        errMess.classList.replace("d-none", "d-block")
        succMess.classList.replace("d-block", "d-none")
    } else {
        errMess.classList.replace("d-block", "d-none")
        succMess.classList.replace("d-none", "d-block")
        localStorage.setItem("Islogin","True")
        setTimeout(GoToTestPage, 500)
    }
})

function GoToTestPage() {
    testSection.classList.replace("d-none","d-block")
    form.classList.add("d-none")
}


strTestBtn.addEventListener("click", (e) => {
    e.preventDefault()
    let num = parseInt(QuestionsNum.value)
    if (!num || num <= 0) return alert("Enter a valid number")

    cartona = ''
    let i = 0
    while (i < num) {
        let num1 = Math.floor(Math.random() * 10)
        let num2 = Math.floor(Math.random() * 10)
        cartona += `${i+1}) <label>${num1} + ${num2} = </label>
        <input class='form-control mb-2' data-correct="${num1 + num2}">`
        i++
    }

    testScreen.innerHTML = cartona
    submitBtn.classList.replace("d-none","d-block")
    resultBox.classList.replace("d-block","d-none")
})


submitBtn.addEventListener("click", (e) => {
    e.preventDefault()
    let inputs = testScreen.querySelectorAll("input")
    let score = 0
    inputs.forEach(input => {
        if (parseInt(input.value) === parseInt(input.dataset.correct)) score++
    })
    resultBox.textContent = `Your Score is ${score} / ${inputs.length}`
    resultBox.classList.replace("d-none","d-block")
})


logoutBtn.addEventListener("click", () => {
    localStorage.clear()
    location.reload()
})