console.log('app is running')

var $ = document.querySelector.bind(document);
var $$ = document.querySelectorAll.bind(document);
const loginSection = $('.login_section');
const inputs = $$('.right_section input');

/* Remove error status when input data */
inputs.forEach(input => {
    let smallTage = input.closest('.form_group').querySelector('.error_message');
    input.addEventListener('click', () => {
        input.parentElement.classList.remove('error');
        smallTage.innerHTML = '';
    })
});

/* Process event when button CLAIM YOUR FREE TRIAL clicked */
const btnClaim = $('.btn_claim');
btnClaim.addEventListener('click', ()=> {
    const messageTextEror = ' cannot be empty';
    const messageEmailError = 'Look like this is not an email';
    const rightSection = $('.right_section');
    
    let inputsObj = {
        'firstName': '',
        'lastName': '',
        'email': '',
        'password': ''
    }
    inputs.forEach(input => {
        let placeHolder = input.getAttribute('placeholder');

        /* Find small tage to add error message */
        let smallTage = input.closest('.form_group').querySelector('.error_message');
       
        switch(placeHolder) {
            case 'First Name':
                if(validateName(input.value)) {
                    inputsObj.firstName = input.value;
                    input.parentElement.classList.remove('error');
                    smallTage.innerHTML = '';
                } else {
                    input.parentElement.classList.add('error');
                    smallTage.innerHTML = `<i>${placeHolder} ${messageTextEror}</i>`
                }
                break;
            case 'Last Name':
                if(validateName(input.value)) {
                    inputsObj.lastName = input.value;
                    input.parentElement.classList.remove('error');
                    smallTage.innerHTML = '';
                } else {
                    input.parentElement.classList.add('error');
                    smallTage.innerHTML = `<i>${placeHolder} ${messageTextEror}</i>`;
                }
                break;
            case 'Password':
                if(validatePwd(input.value)) {
                    inputsObj.password = input.value;
                    input.parentElement.classList.remove('error');
                    smallTage.innerHTML = '';
                } else {
                    input.parentElement.classList.add('error');
                    smallTage.innerHTML = `<i>${placeHolder} ${messageTextEror}</i>`;
                }
                break;
            default:
                if(validateEmail(input.value)) {
                    inputsObj.password = input.value;
                    input.parentElement.classList.remove('error');
                    smallTage.innerHTML = '';
                } else {
                    input.parentElement.classList.add('error');
                    smallTage.innerHTML = `<i>${messageEmailError}</i>`
                }
                break;
        }
    });
    console.log(inputsObj);
});


/* Fucntion validate Email - example: placeholde@email.example */
function validateEmail(email) {
    const emailRegex = /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/;
    return emailRegex.test(email);
};

/* Fucntion validate password 8 characters - example: 12345678! */
function validatePwd(pass) {
    const regex = /^.{8,}$/;
    return regex.test(pass);
};

/* Fucntion validate first and last name - example: John Lennon */
function validateName(personName) {
    const regex = /^[a-zA-ZÀÁÂÃÈÉÊÌÍÒÓÔÕÙÚĂĐĨŨƠàáâãèéêìíòóôõùúăđĩũơƯĂẠẢẤẦẨẪẬẮẰẲẴẶẸẺẼỀỀỂẾưăạảấầẩẫậắằẳẵặẹẻẽềềểếỊỈĨỌỎỐỒỔỖỘỚỜỞỠỢỤỦŨỨỪỬỮỰỵỷỹýỳỹ\s]+$/;
    return regex.test(personName);
};