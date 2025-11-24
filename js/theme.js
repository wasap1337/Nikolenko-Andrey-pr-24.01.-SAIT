
const ThemeManager = {
    
    DARK_MODE_KEY: 'darkMode',
    
    DARK_MODE_CLASS: 'dark-mode',

    init() {
     
        this.applyThemeFromStorage();
   
        this.injectDarkModeStyles();
        
        this.attachToggleButton();
    },

    applyThemeFromStorage() {
        
        const isDarkMode = localStorage.getItem(this.DARK_MODE_KEY) === 'true';
        
        if (isDarkMode) {
            document.body.classList.add(this.DARK_MODE_CLASS);
        }
    },

 
    injectDarkModeStyles() {
        
        if (document.getElementById('theme-manager-styles')) {
            return;
        }

    
        const styleElement = document.createElement('style');
        styleElement.id = 'theme-manager-styles';
        
      
        styleElement.textContent = `
            /* Основные стили для тёмного режима */
            body.dark-mode {
                background-color: #1a1a1a;
                color: #e5e5e5;
            }

            body.dark-mode header {
                background-color: #0d0d0d;
            }

            body.dark-mode footer {
                background-color: #0d0d0d;
            }

            body.dark-mode .bg-white {
                background-color: #2a2a2a;
                color: #e5e5e5;
            }

            body.dark-mode .text-\\[\\#251725\\] {
                color: #e5e5e5;
            }

            body.dark-mode .shadow-lg {
                box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.8);
            }

            body.dark-mode section {
                background-color: #1a1a1a;
            }

            body.dark-mode h1, 
            body.dark-mode h2, 
            body.dark-mode h3,
            body.dark-mode h4,
            body.dark-mode h5,
            body.dark-mode h6 {
                color: #e5e5e5;
            }

            body.dark-mode .bg-\\[\\#E5CBE6\\] {
                background-color: #3a3a3a;
                color: #e5e5e5;
            }

            body.dark-mode input, 
            body.dark-mode textarea,
            body.dark-mode select {
                background-color: #2a2a2a;
                color: #e5e5e5;
                border-color: #3a3a3a;
            }

            body.dark-mode option {
                background-color: #2a2a2a;
                color: #e5e5e5;
            }

            body.dark-mode .border-t-2 {
                border-color: #3a3a3a !important;
            }

            body.dark-mode .border-b-2 {
                border-color: #3a3a3a !important;
            }

            body.dark-mode .text-red-500 {
                color: #ff6b6b !important;
            }

            body.dark-mode .text-red-600 {
                color: #ff5252 !important;
            }
        `;
        
      
        document.head.appendChild(styleElement);
    },

   
    attachToggleButton() {
      
        const toggleButton = document.getElementById('darkModeToggle');
        
        
        if (toggleButton) {
            toggleButton.addEventListener('click', () => this.toggleTheme());
            
       
            this.updateToggleIcon();
        }
    },


    toggleTheme() {
      
        document.body.classList.toggle(this.DARK_MODE_CLASS);
        
       
        const isDarkMode = document.body.classList.contains(this.DARK_MODE_CLASS);
        
        
        localStorage.setItem(this.DARK_MODE_KEY, isDarkMode);
        
       
        this.updateToggleIcon();
    },


    updateToggleIcon() {
      
        const toggleButton = document.getElementById('darkModeToggle');
        
        
        if (toggleButton) {
           
            const isDarkMode = document.body.classList.contains(this.DARK_MODE_CLASS);
            
            
            const icon = isDarkMode ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
            toggleButton.innerHTML = icon;
        }
    },


    disableDarkMode() {
      
        document.body.classList.remove(this.DARK_MODE_CLASS);
        
       
        localStorage.setItem(this.DARK_MODE_KEY, false);
        
       
        this.updateToggleIcon();
    },

    
    enableDarkMode() {
       
        document.body.classList.add(this.DARK_MODE_CLASS);
        
     
        localStorage.setItem(this.DARK_MODE_KEY, true);
        
        
        this.updateToggleIcon();
    },

   
    isDarkModeEnabled() {
        return document.body.classList.contains(this.DARK_MODE_CLASS);
    }
};

document.addEventListener('DOMContentLoaded', () => {
    ThemeManager.init();
});