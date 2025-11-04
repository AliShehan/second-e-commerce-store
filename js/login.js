var inputEmail = document.getElementById('input-email')
var inputPass = document.getElementById('input-pass')
var btnSend = document.getElementById('send')
var emailStorage = localStorage.getItem('Email')
var passStorage = localStorage.getItem('Password')


btnSend.addEventListener('click' , Send)
function Send () {
    if (inputEmail === '' || inputPass === ''){
        alert('You Must Fill All The Input Feild')
    }else{
        localStorage.setItem('Email',inputEmail.value)
        localStorage.setItem('Password',inputPass.value)
    }
    if (inputEmail ===emailStorage && inputPass === passStorage){
        setTimeout(() => {
            location = 'index.html'
        },1000)
    }else{
        alert('The Information Is False . Please Try Again Later')
    }
}