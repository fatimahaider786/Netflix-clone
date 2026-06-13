document.addEventListener('DOMContentLoaded', () => {
    
    // 1. FAQ Accordion Click Logic
    const labels = document.querySelectorAll('.accordion-label');
    
    labels.forEach(label => {
        label.addEventListener('click', () => {
            const isActive = label.classList.contains('active');
        
            labels.forEach(l => l.classList.remove('active'));
            
            if (!isActive) {
                label.classList.add('active');
            }
        });
    });

    // 2. Form Submissions Interactivity
    const emailForms = document.querySelectorAll('.email-signup');
    
    emailForms.forEach(form => {
        form.addEventListener('submit', (e) => {
            e.preventDefault(); 
            
            const emailInput = form.querySelector('input[type="email"]');
            const emailValue = emailInput.value;
            
            if(emailValue) {
                alert(`Awesome! A verification link has been successfully sent to: ${emailValue}`);
                form.reset(); 
            }
        });
    });

    // 3. Header Sign In Button Logic
    const loginBtn = document.getElementById('signInBtn');
    if(loginBtn) {
        loginBtn.addEventListener('click', () => {
            alert('Sign In feature is currently under maintenance. Try again later!');
        });
    }
});