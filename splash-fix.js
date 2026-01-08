// SPLASH SCREEN FIX - SHOW LOGIN THEN ONBOARDING
console.log('🔧 Splash fix loaded');

// CLEAR FLAGS FOR TESTING
localStorage.removeItem('onboarded');
localStorage.removeItem('loggedIn');
console.log('🔄 Flags cleared - will show login → onboarding');

// Hide bottom nav immediately
const nav = document.getElementById('bottom-nav');
if (nav) {
    nav.style.display = 'none';
}

// Override showScreen
window.showScreen = function(screenId) {
    console.log('🔄 showScreen called with:', screenId);
    
    // Hide all screens
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });
    
    // Show the requested screen
    const targetScreen = document.getElementById(screenId);
    if (targetScreen) {
        targetScreen.classList.add('active');
        console.log('✅ Showing screen:', screenId);
    } else {
        console.error('❌ Screen not found:', screenId);
    }
    
    // Hide/show nav
    const nav = document.getElementById('bottom-nav');
    if (nav) {
        const hideNavScreens = ['splash-screen', 'welcome-screen', 'login-screen', 'signup-screen', 'onboarding-screen'];
        nav.style.display = hideNavScreens.includes(screenId) ? 'none' : 'flex';
    }
};

// Handle login
window.handleLogin = function(event) {
    event.preventDefault();
    console.log('✅ Login submitted');
    
    // In real app, validate credentials here
    localStorage.setItem('loggedIn', '1');
    
    // Go to onboarding
    window.showScreen('onboarding-screen');
};

// Handle signup
window.handleSignup = function(event) {
    event.preventDefault();
    console.log('✅ Signup submitted');
    
    // In real app, create account here
    localStorage.setItem('loggedIn', '1');
    
    // Go to onboarding
    window.showScreen('onboarding-screen');
};

// Auto-transition from splash after 3 seconds
window.addEventListener('DOMContentLoaded', () => {
    console.log('🚀 Splash fix: DOM loaded');
    
    // Ensure nav is hidden
    const nav = document.getElementById('bottom-nav');
    if (nav) {
        nav.style.display = 'none';
    }
    
    setTimeout(() => {
        console.log('⏰ Splash timeout - transitioning to LOGIN');
        
        const loggedIn = localStorage.getItem('loggedIn') === '1';
        const onboarded = localStorage.getItem('onboarded') === '1';
        
        if (loggedIn && onboarded) {
            // Already logged in and onboarded → home
            window.showScreen('home-dashboard');
        } else if (loggedIn && !onboarded) {
            // Logged in but not onboarded → onboarding
            window.showScreen('onboarding-screen');
        } else {
            // Not logged in → login screen
            window.showScreen('login-screen');
        }
    }, 3000);
});

console.log('✅ Splash fix initialized - LOGIN → ONBOARDING → HOME!');
