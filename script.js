const passwordInput = document.getElementById('password');
const togglePassword = document.getElementById('togglePassword');
const strengthBar = document.getElementById('strength-bar');
const strengthText = document.querySelector('#strength-text span');

const requirements = {
    length: document.getElementById('length'),
    uppercase: document.getElementById('uppercase'),
    number: document.getElementById('number'),
    special: document.getElementById('special')
};

// Toggle Visibility
togglePassword.addEventListener('click', () => {
    const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
    passwordInput.setAttribute('type', type);
    togglePassword.classList.toggle('fa-eye-slash');
});

// Validation Logic
passwordInput.addEventListener('input', () => {
    const value = passwordInput.value;
    let score = 0;

    // Check Length
    if (value.length >= 8) {
        requirements.length.classList.add('valid');
        score++;
    } else {
        requirements.length.classList.remove('valid');
    }

    // Check Uppercase
    if (/[A-Z]/.test(value)) {
        requirements.uppercase.classList.add('valid');
        score++;
    } else {
        requirements.uppercase.classList.remove('valid');
    }

    // Check Numbers
    if (/[0-9]/.test(value)) {
        requirements.number.classList.add('valid');
        score++;
    } else {
        requirements.number.classList.remove('valid');
    }

    // Check Special Characters
    if (/[^A-Za-z0-9]/.test(value)) {
        requirements.special.classList.add('valid');
        score++;
    } else {
        requirements.special.classList.remove('valid');
    }

    // Update Strength Bar UI
    updateMeter(score);
});

function updateMeter(score) {
    const widths = ['0%', '25%', '50%', '75%', '100%'];
    const colors = ['#ff4d4d', '#ff4d4d', '#ffa500', '#2196f3', '#4caf50'];
    const labels = ['Weak', 'Weak', 'Fair', 'Good', 'Strong'];

    strengthBar.style.width = widths[score];
    strengthBar.style.backgroundColor = colors[score];
    strengthText.innerText = labels[score];
    strengthText.style.color = colors[score];
}