const form = document.querySelector('.form')
const emailInput = document.querySelector('.email-input');
const errorMessage = document.querySelector('.error-message');

form.addEventListener('submit', (event)=>{
    event.preventDefault()
    
    if (!(emailInput.checkValidity())) {
        errorMessage.style.display = 'block'
        emailInput.classList.add('error')
    }
    else {
        document.querySelector('.success-message').style.display = 'block'
        document.querySelector('.signup-card').style.display = 'none'
        document.querySelector('.email-success').textContent = emailInput.value
    }    
})

function dissmisMessage() {
    document.querySelector('.success-message').style.display = 'none'
    document.querySelector('.signup-card').style.display = 'flex'
    errorMessage.style.display = 'none'
    emailInput.classList.remove('error')
}