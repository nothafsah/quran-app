// ONBOARDING FUNCTIONALITY - CORRECT ORDER
console.log('🎯 Onboarding functions loaded');

// Store onboarding data
let onboardingData = {
    proficiency: null,
    dailyMinutes: 15,
    goalPages: 2
};

// Function to show onboarding step
function showOnboardingStep(stepNum) {
    console.log('Showing onboarding step:', stepNum);
    
    // Hide all steps
    document.querySelectorAll('.onboarding-step').forEach(step => {
        step.classList.remove('active');
    });
    
    // Show target step
    const targetStep = document.getElementById(`onboarding-step-${stepNum}`);
    if (targetStep) {
        targetStep.classList.add('active');
    }
    
    // Update progress dots
    document.querySelectorAll('.progress-dots .dot').forEach((dot, index) => {
        if (index < stepNum) {
            dot.classList.add('active');
        } else {
            dot.classList.remove('active');
        }
    });
    
    // Haptic feedback
    if (navigator.vibrate) {
        navigator.vibrate(10);
    }
}

// Step 1: Select proficiency (FIRST)
function selectProficiency(level) {
    console.log('Selected proficiency:', level);
    onboardingData.proficiency = level;
    
    // Visual feedback
    document.querySelectorAll('#onboarding-step-1 .option-card').forEach(card => {
        card.classList.remove('selected');
    });
    event.target.closest('.option-card').classList.add('selected');
    
    // Haptic feedback
    if (navigator.vibrate) {
        navigator.vibrate(10);
    }
    
    // Auto-advance after 300ms to Step 2 (minutes input)
    setTimeout(() => {
        showOnboardingStep(2);
    }, 300);
}

// Step 2: Set minutes with quick chips (SECOND)
function setMinutes(minutes) {
    const input = document.getElementById('daily-minutes');
    if (input) {
        input.value = minutes;
    }
    onboardingData.dailyMinutes = minutes;
    
    // Highlight selected chip
    document.querySelectorAll('.time-chip').forEach(chip => {
        chip.classList.remove('selected');
    });
    event.target.classList.add('selected');
    
    // Haptic feedback
    if (navigator.vibrate) {
        navigator.vibrate(10);
    }
}

// Continue from Step 2 (minutes input)
function continueFromStep2() {
    const input = document.getElementById('daily-minutes');
    const minutes = parseInt(input.value) || 15;
    
    // Validate
    if (minutes < 1 || minutes > 120) {
        alert('Please enter a valid time between 1 and 120 minutes');
        return;
    }
    
    onboardingData.dailyMinutes = minutes;
    console.log('Daily minutes set to:', minutes);
    
    // Haptic feedback
    if (navigator.vibrate) {
        navigator.vibrate(10);
    }
    
    // Go to step 3 (page goal)
    showOnboardingStep(3);
}

// Step 3: Adjust goal pages (THIRD)
function adjustGoal(change) {
    const goalDisplay = document.getElementById('goal-pages');
    let currentGoal = parseInt(goalDisplay.textContent);
    
    currentGoal += change;
    
    // Keep between 1 and 10
    if (currentGoal < 1) currentGoal = 1;
    if (currentGoal > 10) currentGoal = 10;
    
    goalDisplay.textContent = currentGoal;
    onboardingData.goalPages = currentGoal;
    
    // Haptic feedback
    if (navigator.vibrate) {
        navigator.vibrate(10);
    }
    
    console.log('Goal adjusted to:', currentGoal);
}

// Complete onboarding
function completeOnboarding() {
    console.log('Completing onboarding with data:', onboardingData);
    
    // Save onboarding completion
    localStorage.setItem('onboarded', '1');
    localStorage.setItem('onboardingData', JSON.stringify(onboardingData));
    
    // Haptic feedback
    if (navigator.vibrate) {
        navigator.vibrate([10, 50, 10]);
    }
    
    // Show toast
    if (window.showToast) {
        window.showToast('Welcome! Let\'s start your journey 🎉');
    }
    
    // Go to home dashboard
    setTimeout(() => {
        window.showScreen('home-dashboard');
    }, 500);
}

// Make functions global
window.selectProficiency = selectProficiency;
window.setMinutes = setMinutes;
window.continueFromStep2 = continueFromStep2;
window.adjustGoal = adjustGoal;
window.completeOnboarding = completeOnboarding;
window.showOnboardingStep = showOnboardingStep;

console.log('✅ Onboarding functions ready - CORRECT ORDER!');
