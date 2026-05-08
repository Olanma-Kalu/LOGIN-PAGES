document.addEventListener("DOMContentLoaded", function () {

    const form = document.querySelector("form");
    const password = document.getElementById("password");
    const togglePassword = document.getElementById("togglePassword");

    const firstName = document.querySelector('input[name="firstName"]');
    const lastName = document.querySelector('input[name="lastName"]');
    const email = document.querySelector('input[name="email"]');
    const checkbox = document.querySelector('input[type="checkbox"]');

   
    togglePassword.addEventListener("click", function () {
        const isHidden = password.type === "password";

        password.type = isHidden ? "text" : "password";

        this.classList.toggle("fa-eye");
        this.classList.toggle("fa-eye-slash");
    });

   
    form.addEventListener("submit", function (e) {
        e.preventDefault();

        const first = firstName.value.trim();
        const last = lastName.value.trim();
        const mail = email.value.trim();
        const pass = password.value.trim();

      
        if (!first || !last || !mail || !pass) {
            alert("All fields are required.");
            return;
        }

    
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(mail)) {
            alert("Please enter a valid email address.");
            return;
        }

        if (pass.length < 6) {
            alert("Password must be at least 6 characters.");
            return;
        }

     
        if (!checkbox.checked) {
            alert("You must agree to the Terms & Conditions.");
            return;
        }

        alert("Account created successfully 🎉");

        form.reset();

        
        password.type = "password";
        togglePassword.classList.add("fa-eye");
        togglePassword.classList.remove("fa-eye-slash");
    });

});