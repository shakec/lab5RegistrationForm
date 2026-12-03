// see lesson6 editor lines 44–47 {Apply the saved theme on page load}

// Variable Creation
// need to grab every input field
const username = document.getElementById('username')
const usernameError = document.getElementById('usernameError')
const email = document.getElementById('email')
const emailError = document.getElementById('emailError')
const password = document.getElementById('password')
const passwordError = document.getElementById('passwordError')
const confirmPassword = document.getElementById('confirmPassword')
const confirmPasswordError = document.getElementById('confirmPasswordError')

// Input Field Validation
// username & email
// password confirmation
// const message = 'The passwords do not match' // maybe will need
// if (password === confirmPassword) {
//     inputElement.setCustomValidation(message)
//     return
// }

// password event listener
password.addEventListener('input', function(event) {
    if (!password.validity.valid) {
        passwordError.textContent = password.setCustomValidation(message)
    } else {
        passwordError.textContent = ''
    }
})

// confirmPassword event listener
confirmPassword.addEventListener('input', function(event) {
    if (confirmPassword.value === "" confirmPassword.validity.valueMissing || confirmPassword.value != password.value) {
        confirmPasswordError.textContent = confirmPassword.setCustomValidity("Your passwords do not match!")
    } else {
        confirmPasswordError.textContent = ''
    }
})