const form = document.getElementById('signup-form');
const fields = {
    firstName: document.getElementById('first-name'),
    lastName: document.getElementById('last-name'),
    email: document.getElementById('email'),
    phone: document.getElementById('phone-number'),
    password: document.getElementById('password'),
    confirmPassword: document.getElementById('confirm-password')
};

    function validateFirstName() {
        const value = fields.firstName.value.trim();
        if (value === '') return showError(fields.firstName, 'First name is required');
        if (value.length < 2) return showError(fields.firstName, 'Must be at least 2 characters');
        return clearError(fields.firstName);
    }

    function validateLastName() {
        const value = fields.lastName.value.trim();
        if (value === '') return showError(fields.lastName, 'Last name is required');
        if (value.length < 2) return showError(fields.lastName, 'Must be at least 2 characters');
        return clearError(fields.lastName);
    }

    function validateEmail() {
        const value = fields.email.value.trim();
        if (value === '') return showError(fields.email, 'Email is required');
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return showError(fields.email, 'Please enter a valid email');
        return clearError(fields.email);
    }

    function validatePhone() {
        const value = fields.phone.value.trim();
        if (value === '') return showError(fields.phone, 'Phone number is required');
        if (!/^[0-9+\-\s()]{7,15}$/.test(value)) return showError(fields.phone, 'Please enter a valid phone number');
        return clearError(fields.phone);
    }

    function validatePassword() {
        const value = fields.password.value;
        if (value === '') return showError(fields.password, 'Password is required');
        if (value.length < 8) return showError(fields.password, 'Must be at least 8 characters');
        if (!/[A-Z]/.test(value)) return showError(fields.password, 'Must contain an uppercase letter');
        if (!/[0-9]/.test(value)) return showError(fields.password, 'Must contain a number');
        return clearError(fields.password);
    }

    function validateConfirmPassword() {
    const value = fields.confirmPassword.value;
    
    if (value === '') {
        return showError(fields.confirmPassword, 'Please confirm your password');
    }
    
    if (value !== fields.password.value) {
        return showError(fields.confirmPassword, 'Passwords do not match');
    }
    
    return clearError(fields.confirmPassword);
    };

     function showError(input, message) {
        input.classList.add('border-red-500');
        input.classList.remove('border-gray-200');

        let errorEl = input.parentElement.querySelector('.error-message');
        if (!errorEl) {
            errorEl = document.createElement('p');
            errorEl.classList.add('error-message', 'text-red-500', 'text-xs', 'mt-1');
            input.parentElement.appendChild(errorEl);
        }
        errorEl.textContent = message;
        return false;
    }

    function clearError(input) {
        input.classList.remove('border-red-500');
        input.classList.add('border-gray-200');
        const errorEl = input.parentElement.querySelector('.error-message');
        if (errorEl) errorEl.remove();
        return true;
    }

    fields.firstName.addEventListener('input', validateFirstName);
    fields.lastName.addEventListener('input', validateLastName);
    fields.email.addEventListener('input', validateEmail);
    fields.phone.addEventListener('input', validatePhone);
    fields.password.addEventListener('input', validatePassword);
    fields.confirmPassword.addEventListener('input', validateConfirmPassword);

    // Submit
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const isValid = 
            validateFirstName() &
            validateLastName() &
            validateEmail() &
            validatePhone() &
            validatePassword() &
            validateConfirmPassword();

        if (isValid) {
            Swal.fire({
                title: "Account Created",
                text: "Your Account Successfully Created!",
                icon: "success"
            });
            form.reset();
        }
    });