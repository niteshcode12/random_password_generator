const btn = document.querySelector('button')
const input = document.querySelector('.main input')
const copyBtn = document.querySelector('.copy')

let upperCase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
let lowerCase = "abcdefghijklmnopqrstuvwxyz"
let number = "1234567890"
let symbol = "!@#$%&*=.,"
let length = 12

let allchr = upperCase + lowerCase + number + symbol 




btn.addEventListener('click', () => {
    
    let password = ""

    while (password.length <= length) {
        password += allchr[Math.floor(Math.random()* allchr.length)]
        
    }

    input.value = password;


})

copyBtn.addEventListener('click', () =>{
    input.select();
    document.execCommand('copy')
    
})
