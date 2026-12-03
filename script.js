// see lesson6 editor lines 44–47 {Apply the saved theme on page load}

// Variable Creation
// need to grab every input field
const form = document.getElementById('registrationForm')
const username = document.getElementById('username')
const email = document.getElementById('email')
const password = document.getElementById('password')
const confirmPassword = document.getElementById('confirmPassword')

const usernameError = document.getElementById('usernameError')
const emailError = document.getElementById('emailError')
const passwordError = document.getElementById('passwordError')
const confirmPasswordError = document.getElementById('confirmPasswordError')

// Local Storage
// on page lodd, try to populate the field
window.addEventListener('DOMContentLoaded', () => {
    const savedUsername = localStorage.getItem('username')
    if (savedUsername) {
        username.value = savedUsername
    }
})

// Input Field Validation

///////// username & email real-time input validation /////

// username
function checkUsername () {
    username.setCustomValidity('')
    
    if (username.validity.valueMissing) {
        username.setCustomValidity('username is required.')
    } else if (username.validity.tooShort) {
        username.setCustomValidity(
            `username must be at least ${username.minLength} characters.`
        )
    } else if (username.validity.tooLong) {
        username.setCustomValidity(
            `username must be under ${username.maxLength} characters.`
        )
    }
        
    username.checkValidity()
    usernameError.textContent = username.validationMessage
    return username.validity.valid
}

username.addEventListener('input', checkUsername)

// email
function checkEmail () {
    email.setCustomValidity('')
    
    if (email.validity.valueMissing) {
        email.setCustomValidity('email is required.')
    } else if (email.validity.typeMismatch) {
        email.setCustomValidity(
            `not a valid email.`
        )
    }
        
    email.checkValidity()
    emailError.textContent = email.validationMessage
    return email.validity.valid
}

email.addEventListener('input', checkEmail)


//////// password /////////////

// password event listener
function checkPassword () {
    password.setCustomValidity('')
    
    if (password.validity.valueMissing) {
        password.setCustomValidity('Password is required.')
    } else if (password.validity.tooShort) {
        password.setCustomValidity(
            `Password must be at least ${password.minLength} characters.`
        )
    } else if (password.validity.patternMismatch) {
        password.setCustomValidity(
            'Password must include an uppercase letter, a lowercase letter, and a number.'
        )
    }
        
    password.checkValidity()
    passwordError.textContent = password.validationMessage
    return password.validity.valid
}

// confirmPassword event listener
function checkConfirmPassword () {
    confirmPassword.setCustomValidity('')
    
    if (confirmPassword.validity.valueMissing) {
        confirmPassword.setCustomValidity('Password confirm your password.')
    } else if (confirmPassword.value !== password.value) {
        confirmPassword.setCustomValidity(
            'Your passwords do not match.'
        )
    } 
       
    confirmPassword.checkValidity()
    confirmPasswordError.textContent = confirmPassword.validationMessage
    return confirmPassword.validity.valid

}

password.addEventListener('input', () => {
    checkPassword()
    if (confirmPassword.value !== '' || confirmPassword.validationMessage !== '') {
        checkConfirmPassword()
    }
})

confirmPassword.addEventListener('input', checkConfirmPassword)

// Final Validation and Submission Handling
form.addEventListener('submit', (event) => {
    event.preventDefault()

    const isUsernameValid = validateUsername()
    const isEmailValid = validateEmail()
    const isPasswordValid = validatePassword()
    const isConfirmPasswordValid = validateConfirmPassword()
    
    const allValid = 
        isUsernameValid &&
        isEmailValid &&
        isPasswordValid &&
        isConfirmPasswordValid &&

    if (!allValid) {
        const firstInvalid = form.querySelector(':invalid')
        if (firstInvalid) {
            firstInvalid.focus()
        }
        return
    }

    localStorage.setItem('username', username.value.trim())
    alert('Registration successful!')
    form.reset()
})