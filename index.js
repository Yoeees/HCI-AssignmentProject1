
// Form validation and interaction logic
const loginForm = document.getElementById('loginForm');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const passwordToggle = document.getElementById('passwordToggle');
const loginButton = document.getElementById('loginButton');
const loadingSpinner = document.getElementById('loadingSpinner');
const buttonText = document.getElementById('buttonText');

// Email validation regex
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Password toggle functionality
passwordToggle.addEventListener('click', function() {
    const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
    passwordInput.setAttribute('type', type);
    
    this.textContent = type === 'password' ? 'Show' : 'Hide';
    this.setAttribute('aria-label', type === 'password' ? 'Show password' : 'Hide password');
});

// Real-time validation functions
function validateEmail(email) {
    if (!email) {
        return { isValid: false, message: 'Email is required.' };
    }
    if (!emailRegex.test(email)) {
        return { isValid: false, message: 'Please enter a valid email address.' };
    }
    return { isValid: true, message: '' };
}

function validatePassword(password) {
    if (!password) {
        return { isValid: false, message: 'Password is required.' };
    }
    if (password.length < 8) {
        return { isValid: false, message: 'Password must be at least 8 characters long.' };
    }
    return { isValid: true, message: '' };
}

function showError(input, message) {
    const errorElement = document.getElementById(input.id + '-error');
    input.classList.add('error');
    input.classList.remove('success');
    errorElement.textContent = '⚠️ ' + message;
    errorElement.style.display = 'flex';
    input.setAttribute('aria-invalid', 'true');
}

function showSuccess(input) {
    const errorElement = document.getElementById(input.id + '-error');
    input.classList.remove('error');
    input.classList.add('success');
    errorElement.style.display = 'none';
    input.setAttribute('aria-invalid', 'false');
}

function clearValidation(input) {
    const errorElement = document.getElementById(input.id + '-error');
    input.classList.remove('error', 'success');
    errorElement.style.display = 'none';
    input.removeAttribute('aria-invalid');
}

// Real-time validation on input
emailInput.addEventListener('input', function() {
    const validation = validateEmail(this.value);
    if (this.value && !validation.isValid) {
        showError(this, validation.message);
    } else if (this.value && validation.isValid) {
        showSuccess(this);
    } else {
        clearValidation(this);
    }
});

passwordInput.addEventListener('input', function() {
    const validation = validatePassword(this.value);
    if (this.value && !validation.isValid) {
        showError(this, validation.message);
    } else if (this.value && validation.isValid) {
        showSuccess(this);
    } else {
        clearValidation(this);
    }
});

// Form submission
loginForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const email = emailInput.value.trim();
    const password = passwordInput.value;
    
    // Validate all fields
    const emailValidation = validateEmail(email);
    const passwordValidation = validatePassword(password);
    
    let isFormValid = true;
    
    if (!emailValidation.isValid) {
        showError(emailInput, emailValidation.message);
        isFormValid = false;
    } else {
        showSuccess(emailInput);
    }
    
    if (!passwordValidation.isValid) {
        showError(passwordInput, passwordValidation.message);
        isFormValid = false;
    } else {
        showSuccess(passwordInput);
    }
    
    if (!isFormValid) {
        // Focus on the first error field
        const firstError = document.querySelector('.form-input.error');
        if (firstError) {
            firstError.focus();
        }
        return;
    }
    
    // Simulate login process
    simulateLogin(email, password);
});

function simulateLogin(email, password) {
    // Disable form and show loading state
    loginButton.disabled = true;
    loadingSpinner.style.display = 'inline-block';
    buttonText.textContent = 'Signing In...';
    
    // Simulate API call
    setTimeout(() => {
        // Simulate different outcomes based on email
        if (email === 'demo@example.com' && password === 'password123') {
            // Success
            buttonText.textContent = 'Success!';
            loginButton.style.background = '#27ae60';
            
            setTimeout(() => {
                alert('Login successful! No redirections since this is just for frontend.');
                resetForm();
            }, 1000);
        } else {
            // Failure
            showError(emailInput, 'Invalid email or password. Try demo@example.com / password123');
            showError(passwordInput, 'Invalid email or password. Try demo@example.com / password123');
            resetButton();
        }
    }, 2000);
}

function resetForm() {
    loginForm.reset();
    clearValidation(emailInput);
    clearValidation(passwordInput);
    resetButton();
}

function resetButton() {
    loginButton.disabled = false;
    loadingSpinner.style.display = 'none';
    buttonText.textContent = 'Sign In';
    loginButton.style.background = '';
}

// Keyboard navigation improvements
document.addEventListener('keydown', function(e) {
    // Escape key clears form
    if (e.key === 'Escape') {
        const activeElement = document.activeElement;
        if (activeElement.classList.contains('form-input')) {
            clearValidation(activeElement);
        }
    }
});

// Link handlers (in a real application, these would navigate to actual pages)
document.getElementById('forgotPasswordLink').addEventListener('click', function(e) {
    e.preventDefault();
    alert('In a real application, this would open a password reset form or navigate to a password reset page.');
});

document.getElementById('signupLink').addEventListener('click', function(e) {
    e.preventDefault();
    alert('In a real application, this would navigate to a registration page.');
});

// Accessibility: Announce form errors to screen readers
function announceToScreenReader(message) {
    const announcement = document.createElement('div');
    announcement.setAttribute('aria-live', 'polite');
    announcement.setAttribute('aria-atomic', 'true');
    announcement.className = 'accessibility-info';
    announcement.textContent = message;
    document.body.appendChild(announcement);
    
    setTimeout(() => {
        document.body.removeChild(announcement);
    }, 1000);
}

// Focus management for better accessibility
emailInput.addEventListener('focus', function() {
    this.setAttribute('aria-describedby', 'email-help');
});

passwordInput.addEventListener('focus', function() {
    this.setAttribute('aria-describedby', 'password-help');
});
