// Demo accounts for testing
const demoAccounts = {
    'student': 'student123',
    'teacher': 'teacher123',
    'admin': 'admin123'
};

// Login translations
const loginTranslations = {
    en: {
        loginPlatformTitle: "Digital Learning Platform",
        loginWelcomeText: "Welcome back! Please login to your account",
        usernameLabel: "Username",
        usernamePlaceholder: "Enter your username",
        passwordLabel: "Password", 
        passwordPlaceholder: "Enter your password",
        rememberMeText: "Remember me",
        forgotPasswordText: "Forgot password?",
        loginButtonText: "Login",
        demoAccountsTitle: "Demo Accounts:",
        studentAccount: "Student:",
        teacherAccount: "Teacher:",
        adminAccount: "Admin:",
        noAccountText: "Don't have an account?",
        contactAdminText: "Contact administrator",
        loggingInText: "Logging in...",
        loginCurrentLanguage: "English"
    },
    ta: {
        loginPlatformTitle: "டிஜிட்டல் கல்வி தளம்",
        loginWelcomeText: "மீண்டும் வரவேற்கிறோம்! உங்கள் கணக்கில் உள்நுழையவும்",
        usernameLabel: "பயனர்பெயர்",
        usernamePlaceholder: "உங்கள் பயனர்பெயரை உள்ளிடவும்",
        passwordLabel: "கடவுச்சொல்",
        passwordPlaceholder: "உங்கள் கடவுச்சொல்லை உள்ளிடவும்",
        rememberMeText: "என்னை நினைவில் கொள்ளுங்கள்",
        forgotPasswordText: "கடவுச்சொல் மறந்துவிட்டதா?",
        loginButtonText: "உள்நுழைய",
        demoAccountsTitle: "டெமோ கணக்குகள்:",
        studentAccount: "மாணவர்:",
        teacherAccount: "ஆசிரியர்:",
        adminAccount: "நிர்வாகி:",
        noAccountText: "கணக்கு இல்லையா?",
        contactAdminText: "நிர்வாகியைத் தொடர்பு கொள்ளவும்",
        loggingInText: "உள்நுழைகிறது...",
        loginCurrentLanguage: "தமிழ்"
    },
    hi: {
        loginPlatformTitle: "डिजिटल लर्निंग प्लेटफ़ॉर्म",
        loginWelcomeText: "वापसी पर स्वागत है! कृपया अपने खाते में लॉगिन करें",
        usernameLabel: "उपयोगकर्ता नाम",
        usernamePlaceholder: "अपना उपयोगकर्ता नाम दर्ज करें",
        passwordLabel: "पासवर्ड",
        passwordPlaceholder: "अपना पासवर्ड दर्ज करें", 
        rememberMeText: "मुझे याद रखें",
        forgotPasswordText: "पासवर्ड भूल गए?",
        loginButtonText: "लॉगिन",
        demoAccountsTitle: "डेमो खाते:",
        studentAccount: "छात्र:",
        teacherAccount: "शिक्षक:",
        adminAccount: "व्यवस्थापक:",
        noAccountText: "खाता नहीं है?",
        contactAdminText: "प्रशासक से संपर्क करें",
        loggingInText: "लॉगिन हो रहा है...",
        loginCurrentLanguage: "हिन्दी"
    }
};

let currentLoginLanguage = 'en';

// Initialize login functionality
function initLogin() {
    console.log('Initializing login page...');
    
    const loginForm = document.getElementById('loginForm');
    const loadingSpinner = document.getElementById('loadingSpinner');

    // Initialize language switcher for login page
    initLoginLanguageSwitcher();
    
    // Apply initial translations
    applyLoginTranslations();
    
    // Check if user is already logged in
    checkLoginStatus();

    // Handle form submission
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            console.log('Login form submitted');
            
            const username = document.getElementById('username').value.trim();
            const password = document.getElementById('password').value;
            const rememberMe = document.getElementById('rememberMe').checked;

            console.log('Username:', username);
            console.log('Password length:', password.length);
            console.log('Remember me:', rememberMe);

            // Validate credentials
            if (validateCredentials(username, password)) {
                console.log('Credentials valid, proceeding with login');
                // Show loading spinner
                if (loadingSpinner) {
                    loadingSpinner.classList.remove('hidden');
                }
                
                // Simulate login process
                setTimeout(() => {
                    // Store login session
                    storeLoginSession(username, rememberMe);
                    
                    // Redirect to main application
                    console.log('Redirecting to app.html');
                    window.location.href = 'app.html';
                }, 1500);
            } else {
                console.log('Invalid credentials');
                showError(currentLoginLanguage === 'en' ? 'Invalid username or password. Please try again.' :
                         currentLoginLanguage === 'ta' ? 'தவறான பயனர்பெயர் அல்லது கடவுச்சொல். மீண்டும் முயற்சிக்கவும்.' :
                         'अमान्य उपयोगकर्ता नाम या पासवर्ड। कृपया पुनः प्रयास करें।');
            }
        });
    } else {
        console.error('Login form not found!');
    }

    // Add input validation
    setupInputValidation();
    
    console.log('Login page initialized successfully');
}

// Validate user credentials
function validateCredentials(username, password) {
    console.log('Validating credentials for user:', username);
    const isValid = demoAccounts[username] === password;
    console.log('Validation result:', isValid);
    return isValid;
}

// Store login session
function storeLoginSession(username, rememberMe) {
    console.log('Storing login session for:', username);
    const sessionData = {
        username: username,
        loginTime: new Date().toISOString(),
        rememberMe: rememberMe
    };
    
    if (rememberMe) {
        // Store in localStorage for persistent login
        localStorage.setItem('learningPlatformSession', JSON.stringify(sessionData));
        console.log('Session stored in localStorage');
    } else {
        // Store in sessionStorage for session-only login
        sessionStorage.setItem('learningPlatformSession', JSON.stringify(sessionData));
        console.log('Session stored in sessionStorage');
    }
}

// Check if user is already logged in
function checkLoginStatus() {
    console.log('Checking login status...');
    const sessionData = localStorage.getItem('learningPlatformSession') || 
                       sessionStorage.getItem('learningPlatformSession');
    
    if (sessionData) {
        console.log('User already logged in, redirecting to app');
        const { username, rememberMe } = JSON.parse(sessionData);
        
        // Pre-fill the form if remember me was checked
        if (rememberMe) {
            const usernameInput = document.getElementById('username');
            const rememberMeCheckbox = document.getElementById('rememberMe');
            if (usernameInput) usernameInput.value = username;
            if (rememberMeCheckbox) rememberMeCheckbox.checked = true;
        }
        
        // Auto-redirect to app if already logged in
        // window.location.href = 'app.html';
    } else {
        console.log('No active session found');
    }
}

// Initialize login language switcher
function initLoginLanguageSwitcher() {
    console.log('Initializing login language switcher...');
    
    const loginLanguageBtn = document.getElementById('loginLanguageBtn');
    const loginLanguageDropdown = document.getElementById('loginLanguageDropdown');
    const loginCurrentLanguage = document.getElementById('loginCurrentLanguage');
    const loginLanguageOptions = document.querySelectorAll('#loginLanguageDropdown .language-option');

    if (loginLanguageBtn && loginLanguageDropdown) {
        console.log('Login language switcher elements found');
        
        loginLanguageBtn.addEventListener('click', function(e) {
            e.stopPropagation();
            console.log('Login language button clicked');
            loginLanguageDropdown.classList.toggle('hidden');
        });

        // Language options
        loginLanguageOptions.forEach(option => {
            option.addEventListener('click', function(e) {
                e.stopPropagation();
                const lang = this.getAttribute('data-lang');
                console.log('Login language selected:', lang);
                switchLoginLanguage(lang);
            });
        });

        // Close dropdown when clicking outside
        document.addEventListener('click', function(e) {
            if (!loginLanguageBtn.contains(e.target) && !loginLanguageDropdown.contains(e.target)) {
                loginLanguageDropdown.classList.add('hidden');
            }
        });
    } else {
        console.error('Login language switcher elements not found!');
    }
}

// Switch login language
function switchLoginLanguage(lang) {
    console.log('Switching login language to:', lang);
    currentLoginLanguage = lang;
    
    // Update active language option
    const loginLanguageOptions = document.querySelectorAll('#loginLanguageDropdown .language-option');
    loginLanguageOptions.forEach(option => {
        const optionLang = option.getAttribute('data-lang');
        if (optionLang === lang) {
            option.classList.add('active');
        } else {
            option.classList.remove('active');
        }
    });
    
    // Apply translations
    applyLoginTranslations();
    
    // Close dropdown
    const loginLanguageDropdown = document.getElementById('loginLanguageDropdown');
    if (loginLanguageDropdown) {
        loginLanguageDropdown.classList.add('hidden');
    }
    
    console.log('Login language switched to:', lang);
}

// Apply login translations
function applyLoginTranslations() {
    console.log('Applying login translations for language:', currentLoginLanguage);
    const t = loginTranslations[currentLoginLanguage];
    
    // Update all elements with translations
    for (const [key, value] of Object.entries(t)) {
        const element = document.getElementById(key);
        if (element) {
            if (element.tagName === 'INPUT') {
                element.placeholder = value;
            } else {
                element.textContent = value;
            }
            console.log('Translated login element:', key, 'to:', value);
        } else {
            console.log('Login element not found:', key);
        }
    }
    
    // Update current language display
    const loginCurrentLanguage = document.getElementById('loginCurrentLanguage');
    if (loginCurrentLanguage) {
        loginCurrentLanguage.textContent = t.loginCurrentLanguage;
        console.log('Updated login language display to:', t.loginCurrentLanguage);
    }
    
    console.log('Login translations applied successfully');
}

// Setup input validation
function setupInputValidation() {
    const usernameInput = document.getElementById('username');
    const passwordInput = document.getElementById('password');

    if (usernameInput && passwordInput) {
        // Real-time validation feedback
        usernameInput.addEventListener('input', function() {
            validateInput(this, this.value.length >= 3);
        });

        passwordInput.addEventListener('input', function() {
            validateInput(this, this.value.length >= 6);
        });

        // Clear validation on focus
        usernameInput.addEventListener('focus', function() {
            clearValidation(this);
        });

        passwordInput.addEventListener('focus', function() {
            clearValidation(this);
        });
    }
}

// Validate individual input
function validateInput(input, isValid) {
    if (input.value.trim() === '') {
        clearValidation(input);
        return;
    }

    if (isValid) {
        input.style.borderColor = 'var(--success)';
        input.style.boxShadow = '0 0 0 3px rgba(76, 201, 240, 0.1)';
    } else {
        input.style.borderColor = 'var(--danger)';
        input.style.boxShadow = '0 0 0 3px rgba(249, 65, 68, 0.1)';
    }
}

// Clear validation styles
function clearValidation(input) {
    input.style.borderColor = 'var(--light-gray)';
    input.style.boxShadow = 'none';
}

// Show error message
function showError(message) {
    console.log('Showing error message:', message);
    
    // Remove existing error message
    const existingError = document.querySelector('.error-message');
    if (existingError) {
        existingError.remove();
    }

    // Create error message element
    const errorElement = document.createElement('div');
    errorElement.className = 'error-message';
    errorElement.textContent = message;

    // Insert error message before the form
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.parentNode.insertBefore(errorElement, loginForm);

        // Auto-remove error message after 5 seconds
        setTimeout(() => {
            if (errorElement.parentNode) {
                errorElement.remove();
            }
        }, 5000);
    }
}

// Add keyboard shortcuts
document.addEventListener('keydown', function(e) {
    // Ctrl + Enter to submit form
    if (e.ctrlKey && e.key === 'Enter') {
        const loginForm = document.getElementById('loginForm');
        if (loginForm) {
            loginForm.dispatchEvent(new Event('submit'));
        }
    }
    
    // Escape to clear form
    if (e.key === 'Escape') {
        const loginForm = document.getElementById('loginForm');
        if (loginForm) {
            loginForm.reset();
            const usernameInput = document.getElementById('username');
            const passwordInput = document.getElementById('password');
            if (usernameInput) clearValidation(usernameInput);
            if (passwordInput) clearValidation(passwordInput);
        }
    }
});

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    console.log('Login page DOM fully loaded');
    initLogin();
});