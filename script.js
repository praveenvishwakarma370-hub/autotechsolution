// 1. Staff Portal Modal Toggle (Fix: Pehli baar click karne par bhi chalega)
function toggleLogin() {
    const modal = document.getElementById('loginModal');
    if (modal) {
        // Agar display block hai toh none karo, varna block karo
        if (modal.style.display === "block") {
            modal.style.display = "none";
        } else {
            modal.style.display = "block";
        }
    }
}

// 2. Modal ke bahar click karne par band hona (Professional touch)
window.onclick = function(event) {
    const modal = document.getElementById('loginModal');
    if (event.target == modal) {
        modal.style.display = "none";
    }
}

// 3. Login Logic (Corrected Redirect)
function handleLogin() {
    const user = document.getElementById('username').value;
    const pass = document.getElementById('password').value;

    // Note: Admin ka 'A' capital rakha hai aapne
    if(user === "Admin" && pass === "1234") {
        alert("Welcome Admin! Redirecting...");
        window.location.href = "dashboard.html"; 
    } else if(user === "staff" && pass === "staff123") {
        alert("Welcome Staff Member! Redirecting...");
        window.location.href = "dashboard.html";
    } else {
        alert("Galti: Password ya Username sahi nahi hai!");
    }
}

// 4. Enquiry Form Handling
// 'if' check lagaya hai taaki agar form na mile toh error na aaye
const contactForm = document.getElementById('contactForm');
if(contactForm) {
    contactForm.onsubmit = function(e) {
        e.preventDefault();
        alert("Thank you! Your enquiry has been sent to AutoTech Solutions.");
        this.reset();
    }
}