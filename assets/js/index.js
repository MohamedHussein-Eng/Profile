// navs and taps
document.addEventListener('DOMContentLoaded', function() {
    const filterButtons = document.querySelectorAll('.portfolio-filter');
    const portfolioItems = document.querySelectorAll('.portfolio-item');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            filterButtons.forEach(btn => {
                btn.classList.remove('active');
                btn.classList.remove('bg-linear-to-r', 'from-primary', 'to-secondary', 'text-white');
                btn.classList.add('bg-white', 'dark:bg-slate-800', 'text-slate-600', 'dark:text-slate-300');
                btn.setAttribute('aria-pressed', 'false');
            });
            
            this.classList.add('active');
            this.classList.add('bg-linear-to-r', 'from-primary', 'to-secondary', 'text-white');
            this.classList.remove('bg-white', 'dark:bg-slate-800', 'text-slate-600', 'dark:text-slate-300');
            this.setAttribute('aria-pressed', 'true');
            
            const filterValue = this.getAttribute('data-filter');
            
            portfolioItems.forEach(item => {
                const category = item.getAttribute('data-category');
                
                if (filterValue === 'all' || category === filterValue) {
                    item.style.display = 'block';
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'scale(1)';
                    }, 10);
                } else {
                    item.style.opacity = '0';
                    item.style.transform = 'scale(0.8)';
                    setTimeout(() => {
                        item.style.display = 'none';
                    }, 300);
                }
            });
        });
    });
});

// color theme
let themePurpleBlue =document.querySelector("#theme-purple-blue")
let themePinkOrange =document.querySelector("#theme-pink-orange")
let themeGreenEmerald =document.querySelector("#theme-green-emerald")
let themeBlueCyan =document.querySelector("#theme-blue-cyan")
let themeRedRose =document.querySelector("#theme-red-rose")
let themeAmberOrange =document.querySelector("#theme-amber-orange")
themePurpleBlue.addEventListener('click',PurpleBlue)
themePinkOrange.addEventListener('click',PinkOrange)
themeGreenEmerald.addEventListener('click',GreenEmerald)
themeBlueCyan.addEventListener('click',BlueCyan)
themeRedRose.addEventListener('click',RedRose)
themeAmberOrange.addEventListener('click',AmberOrange)
function PurpleBlue()
{
    
}
function PinkOrange()
{
    console.log("purple");
}
function GreenEmerald()
{
    console.log("purple");
}
function BlueCyan()
{
    console.log("purple");
}
function RedRose()
{
    console.log("purple");
}
function AmberOrange()
{
    console.log("purple");
}


// Validation
let submitBtn=document.querySelector("#submitbtn")
let fullName=document.querySelector("#full-name")
let email=document.querySelector("#email")
let projectDetails=document.querySelector("#project-details")
submitBtn.addEventListener("click",submit)
function submit()
{
    if(fullName.value.length===0)
        {
            document.querySelector("#name-error").classList.replace("opacity-0","opacity-100")
        }
        else
        {
            document.querySelector("#name-error").classList.replace("opacity-100","opacity-0")
        }
    if(email.value.length===0)
        {
            document.querySelector("#email-error").classList.replace("opacity-0","opacity-100")        }
            else
            {
                document.querySelector("#email-error").classList.replace("opacity-100","opacity-0")
            }
        if(projectDetails.value.length===0)
            {
                document.querySelector("#details-error").classList.remove("opacity-0")
                console.log();
            }
            else
            {
                document.querySelector("#details-error").classList.replace("opacity-100","opacity-0")
            }
}
/// the scroll to up button
document.addEventListener('DOMContentLoaded', function() {
 
    const scrollToTopBtn = document.getElementById('scroll-to-top');
    const heroSection = document.getElementById('hero-section');
    function toggleScrollButton() {
        
        const heroRect = heroSection.getBoundingClientRect();
        if (heroRect.bottom <= 0) {
            
            scrollToTopBtn.classList.remove('opacity-0');
            scrollToTopBtn.classList.add('opacity-100');
        } else {
            
            scrollToTopBtn.classList.add('opacity-0');
            scrollToTopBtn.classList.remove('opacity-100');
        }
    }
    
    function scrollToHero() {
        heroSection.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
    
    
    window.addEventListener('scroll', toggleScrollButton);
    scrollToTopBtn.addEventListener('click', scrollToHero);
    
    
    toggleScrollButton();
});


// Active Navbar
const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll("nav a");
function updateActiveOnScroll() {
    let current = "";
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute("id");
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove("active");
        const href = link.getAttribute("href");
        if (href === `#${current}`) {
            link.classList.add("active");
        }
    });
}
window.addEventListener('scroll', updateActiveOnScroll);
document.addEventListener('DOMContentLoaded', updateActiveOnScroll);
navLinks.forEach(link => {
    link.addEventListener('click', function() {
        
        const targetId = this.getAttribute("href");
        if (targetId.startsWith("#")) {
            const targetSection = document.querySelector(targetId);
            if (targetSection) {
                targetSection.scrollIntoView({ behavior: 'smooth' });
            }
        }
    });
});


// Font in slide
let tajawalBtn = document.querySelector("#Tajawalbtn");
let alexBtn = document.querySelector("#alexbtn");
let cairoBtn = document.querySelector("#cairobtn");

// Load saved font when page loads
window.addEventListener("DOMContentLoaded", () => {
    const savedFont = localStorage.getItem("font-family");
    
    if (savedFont) {
        document.body.style.fontFamily = savedFont;
        
        if (savedFont.includes("Tajawal")) {
            removeActiveFromAll()
            tajawalBtn.classList.add("active");
        } else if (savedFont.includes("Alexandria")) {
            removeActiveFromAll()
            alexBtn.classList.add("active");
        } else if (savedFont.includes("Cairo")) {
            removeActiveFromAll()
            cairoBtn.classList.add("active");
        }
    } else {
       
        document.body.style.fontFamily = "'Tajawal', sans-serif";
        tajawalBtn.classList.add("active");
        localStorage.setItem("font-family", "'Tajawal', sans-serif");
    }
});

tajawalBtn.addEventListener("click", tajawalTheme);
alexBtn.addEventListener("click", alexTheme);
cairoBtn.addEventListener("click", cairoTheme);

function removeActiveFromAll() {
    tajawalBtn.classList.remove("active");
    alexBtn.classList.remove("active");
    cairoBtn.classList.remove("active");
}

function tajawalTheme() {
    removeActiveFromAll();
    tajawalBtn.classList.add("active");
    document.body.style.fontFamily = "'Tajawal', sans-serif";
    localStorage.setItem("font-family", "'Tajawal', sans-serif");
}

function alexTheme() {
    removeActiveFromAll();
    alexBtn.classList.add("active");
    document.body.style.fontFamily = "'Alexandria', sans-serif";
    localStorage.setItem("font-family", "'Alexandria', sans-serif");
}

function cairoTheme() {
    removeActiveFromAll();
    cairoBtn.classList.add("active");
    document.body.style.fontFamily = "'Cairo', sans-serif";
    localStorage.setItem("font-family", "'Cairo', sans-serif");
}

// Theme
let themeToggleButton = document.querySelector("#theme-toggle-button");
let darkElements = document.querySelectorAll(".dark");

// Check localStorage on page load
window.addEventListener("DOMContentLoaded", () => {
    const savedTheme = localStorage.getItem("theme");
    
    if (savedTheme === "dark") {
        darkElements.forEach(element => {
            element.classList.add("dark");
            element.classList.remove("light");
        });
    } else {
        
        darkElements.forEach(element => {
            element.classList.remove("dark");
            element.classList.add("light");
        });
        
        if (!savedTheme) {
            localStorage.setItem("theme", "light");
        }
    }
});

themeToggleButton.addEventListener("click", toggleTheme);

function toggleTheme() {
    darkElements.forEach(element => {
        element.classList.toggle("dark");
        element.classList.toggle("light");
    }); 
    const isDark = document.querySelector(".dark") !== null;
    localStorage.setItem("theme", isDark ? "dark" : "light");
}

// Sidebar
let settingsToggle=document.querySelector("#settings-toggle")
let settingsSidebar=document.querySelector("#settings-sidebar")
let closesettingsBtn=document.querySelector("#close-settings")
settingsToggle.addEventListener("click",openSettings)
closesettingsBtn.addEventListener("click",closeSettings)
function openSettings()
{
    settingsSidebar.classList.remove("transform")
    settingsSidebar.classList.remove("translate-x-full")
    settingsToggle.style.transform = "translateX(-320px)";
    
}
function closeSettings()
{
    settingsSidebar.classList.add("transform")
    settingsSidebar.classList.add("translate-x-full")
    settingsToggle.style.transform = "translateX(0)";
    
}


// Carousel//
let cards = document.querySelectorAll(".card")
let indicators = document.querySelectorAll(".carousel-indicator")
let nextbtn = document.querySelector("#next-testimonial")
let prevbtn = document.querySelector("#prev-testimonial")
let currentStartIndex = 0 
const CARDS_TO_SHOW = 3 

showCards()

// Next button
nextbtn.addEventListener('click', function() {
    currentStartIndex++
    if (currentStartIndex > cards.length - CARDS_TO_SHOW) {
        currentStartIndex = 0
    }
       showCards()
})

// Previous button  
prevbtn.addEventListener('click', function() {
    currentStartIndex--
    if (currentStartIndex < 0) {
        currentStartIndex = cards.length - CARDS_TO_SHOW
    }
    
    showCards()
})

// Indicator dots
indicators.forEach(indicator => {
    indicator.addEventListener('click', function() {
        let slideIndex = parseInt(this.getAttribute('data-index'))
    
        currentStartIndex = slideIndex
        if (currentStartIndex > cards.length - CARDS_TO_SHOW) {
            currentStartIndex = cards.length - CARDS_TO_SHOW
        }
        
        showCards()
    })
})

function showCards() {
   
    cards.forEach(card => {
        card.classList.add("hidden")
        card.classList.remove("block")
    })
    for (let i = 0; i < CARDS_TO_SHOW; i++) {
        cards[currentStartIndex + i].classList.replace("hidden", "block")
    }
    
    
    updateIndicators()
}

function updateIndicators() {
    indicators.forEach(indicator => {
        let indicatorIndex = parseInt(indicator.getAttribute('data-index'))
        if (indicatorIndex === currentStartIndex) {
            
            indicator.classList.add("bg-accent")
            indicator.classList.remove("bg-slate-400", "dark:bg-slate-600")
            indicator.setAttribute("aria-selected", "true")
        } else {
            indicator.classList.remove("bg-accent")
            indicator.classList.add("bg-slate-400", "dark:bg-slate-600")
            indicator.setAttribute("aria-selected", "false")
        }
    })
}
// 
// Theme color 
document.addEventListener('DOMContentLoaded', function() {
    const colorVariables = {
        '--color-primary': 'primary',
        '--color-secondary': 'secondary',
        '--color-accent': 'accent'
    };
    
    const defaultTheme = {
        '--color-primary': '#6366f1',
        '--color-secondary': '#8b5cf6',
        '--color-accent': '#a855f7' 
    };
    
    
    const colorThemes = {
        'theme-purple-blue': {
            '--color-primary': '#6366f1',
            '--color-secondary': '#8b5cf6',
            '--color-accent': '#a855f7'
        },
        'theme-pink-orange': {
            '--color-primary': '#ec4899',
            '--color-secondary': '#f97316',
            '--color-accent': '#fb923c'
        },
        'theme-green-emerald': {
            '--color-primary': '#10b981',
            '--color-secondary': '#059669',
            '--color-accent': '#34d399'
        },
        'theme-blue-cyan': {
            '--color-primary': '#3b82f6',
            '--color-secondary': '#06b6d4',
            '--color-accent': '#22d3ee'
        },
        'theme-red-rose': {
            '--color-primary': '#ef4444;',
            '--color-secondary': '#f43f5e',
            '--color-accent': '#fb7185'
        },
        'theme-amber-orange': {
            '--color-primary': '#f59e0b',
            '--color-secondary': '#ea580c',
            '--color-accent': '#fbbf24'
        }
    };
    
    
    const themeColorsGrid = document.getElementById('theme-colors-grid');
    
    function loadSavedTheme() {
        const savedTheme = localStorage.getItem('color-theme');
        if (savedTheme && colorThemes[savedTheme]) {
            applyTheme(savedTheme);
            updateActiveButton(savedTheme);
        }
    }
    
    function applyTheme(themeId) {
        const theme = colorThemes[themeId];
        if (!theme) return;
        Object.keys(theme).forEach(variable => {
            document.documentElement.style.setProperty(variable, theme[variable]);
        });
        
        localStorage.setItem('color-theme', themeId);
        
        console.log(`Theme applied: ${themeId}`);
    }
    
    function updateActiveButton(activeThemeId) {
        document.querySelectorAll('#theme-colors-grid button').forEach(button => {
            button.classList.remove('ring-2', 'ring-primary', 'ring-offset-2', 
                                  'ring-offset-white', 'dark:ring-offset-slate-900');
        });
        
        const activeButton = document.getElementById(activeThemeId);
        if (activeButton) {
            activeButton.classList.add('ring-2', 'ring-primary', 'ring-offset-2', 
                                     'ring-offset-white', 'dark:ring-offset-slate-900');
        }
    }
    
    if (themeColorsGrid) {
        themeColorsGrid.addEventListener('click', function(event) {
            const button = event.target.closest('button');
            if (!button) return;
            
            const themeId = button.id;
            if (colorThemes[themeId]) {
                applyTheme(themeId);
                updateActiveButton(themeId);
            }
        });
    }
    
    function resetToDefaultTheme() {
        applyTheme('theme-purple-blue');
        updateActiveButton('theme-purple-blue');
    }
    
    loadSavedTheme();
    
    window.colorTheme = {
        applyTheme,
        resetToDefaultTheme,
        getCurrentTheme: () => localStorage.getItem('color-theme') || 'theme-purple-blue'
    };
});


// Reset button
let resetBtn=document.querySelector('#reset-settings')
resetBtn.addEventListener('click',function()
{
    tajawalTheme()
    resetTheme()
});
function resetTheme() {
    document.documentElement.style.setProperty('--color-primary', '#6366f1');
    document.documentElement.style.setProperty('--color-secondary', '#8b5cf6');
    document.documentElement.style.setProperty('--color-accent', '#a855f7');
    
    localStorage.setItem('color-theme', 'theme-purple-blue');
    
    if (document.getElementById('theme-colors-grid')) {
        document.querySelectorAll('#theme-colors-grid button').forEach(btn => {
            btn.classList.toggle('ring-2', btn.id === 'theme-purple-blue');
        });
    }
}
