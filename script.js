var navButtons = document.querySelectorAll('.nav-btn');
var sections = document.querySelectorAll('.section');

function switchSection(sectionId) {
    sections.forEach(function(section) {
        section.classList.remove('active');
    });

    navButtons.forEach(function(btn) {
        btn.classList.remove('active');
    });

    var selectedSection = document.getElementById(sectionId);
    if (selectedSection) {
        selectedSection.classList.add('active');
    }

    var selectedButton = document.querySelector('[data-section="' + sectionId + '"]');
    if (selectedButton) {
        selectedButton.classList.add('active');
    }

    var content = document.querySelector('.content');
    if (content) {
        content.scrollTop = 0;
    }

    try {
        localStorage.setItem('currentSection', sectionId);
    } catch (e) {
        console.log('localStorage nao disponivel');
    }
}

navButtons.forEach(function(button) {
    button.addEventListener('click', function() {
        var sectionId = this.getAttribute('data-section');
        if (sectionId) {
            switchSection(sectionId);
        }
    });
});

document.addEventListener('DOMContentLoaded', function() {
    var savedSection = null;
    try {
        savedSection = localStorage.getItem('currentSection');
    } catch (e) {
        console.log('localStorage nao disponivel');
    }
    
    if (savedSection && document.getElementById(savedSection)) {
        switchSection(savedSection);
    } else {
        switchSection('introducao');
    }

    setupAnimations();
    setupDetailsToggle();
});

function setupAnimations() {
    var observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    var observer = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'fadeIn 0.5s ease forwards';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    var cards = document.querySelectorAll('.method-card, .exercise-card, .card');
    cards.forEach(function(card) {
        observer.observe(card);
    });
}

function setupDetailsToggle() {
    var allDetails = document.querySelectorAll('details');

    allDetails.forEach(function(detail) {
        detail.addEventListener('toggle', function(e) {
            if (e.target.open) {
                allDetails.forEach(function(otherDetail) {
                    if (otherDetail !== detail) {
                        otherDetail.open = false;
                    }
                });
            }
        });
    });
}

document.addEventListener('keydown', function(e) {
    if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
        var buttons = Array.from(navButtons);
        var activeButton = document.querySelector('.nav-btn.active');
        var currentIndex = buttons.indexOf(activeButton);

        var nextIndex;
        if (e.key === 'ArrowUp') {
            nextIndex = currentIndex > 0 ? currentIndex - 1 : buttons.length - 1;
        } else {
            nextIndex = currentIndex < buttons.length - 1 ? currentIndex + 1 : 0;
        }

        var nextButton = buttons[nextIndex];
        if (nextButton) {
            nextButton.click();
            nextButton.focus();
        }
    }
});

document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
    anchor.addEventListener('click', function(e) {
        var href = this.getAttribute('href');
        
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            var sectionId = href.substring(1);
            switchSection(sectionId);
        }
    });
});

window.addEventListener('beforeprint', function() {
    sections.forEach(function(section) {
        section.style.display = 'block';
    });
});

window.addEventListener('afterprint', function() {
    sections.forEach(function(section) {
        section.classList.remove('active');
    });
    
    var savedSection = null;
    try {
        savedSection = localStorage.getItem('currentSection');
    } catch (e) {
        console.log('localStorage nao disponivel');
    }
    
    switchSection(savedSection || 'introducao');
});

function setupMobileMenu() {
    if (window.innerWidth <= 768) {
        navButtons.forEach(function(button) {
            button.addEventListener('click', function() {
                // mobile
            });
        });
    }
}

setupMobileMenu();
window.addEventListener('resize', setupMobileMenu);

navButtons.forEach(function(button, index) {
    button.setAttribute('tabindex', index === 0 ? '0' : '-1');
});

document.addEventListener('keydown', function(e) {
    if (e.key === 'Tab') {
        var buttons = Array.from(navButtons);
        var activeButton = document.querySelector('.nav-btn.active');
        var currentIndex = buttons.indexOf(activeButton);

        if (e.shiftKey) {
            var prevIndex = currentIndex > 0 ? currentIndex - 1 : buttons.length - 1;
            buttons[prevIndex].focus();
        } else {
            var nextIndex = currentIndex < buttons.length - 1 ? currentIndex + 1 : 0;
            buttons[nextIndex].focus();
        }
    }
});

console.log('WebQuest: Desvendando os Limites - OK!');
