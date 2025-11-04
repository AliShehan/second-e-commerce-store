var inputFname = document.getElementById('input-fname')
var inputLname = document.getElementById('input-lname')
var inputEmail = document.getElementById('input-email')
var inputPass = document.getElementById('input-pass')
var btnSend = document.getElementById('send')


btnSend.addEventListener('click',Send)
function Send () {
    if(inputFname === '' || inputLname === '' || inputEmail === '' || inputPass === ''){
        alert('You Must Fill All The Input Feild')
    } else {
        localStorage.setItem('FirstName',inputFname.value)
        localStorage.setItem('lastName',inputLname.value)
        localStorage.setItem('Email',inputEmail.value)
        localStorage.setItem('Password',inputPass.value)


        setTimeout(() => [
            location = 'login.html'
        ],1000)
    }
}