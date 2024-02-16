window.onload = function screenFunction() {
        if (screen.width < 560) {
            document.getElementById("titlutext").style.fontSize = "350%";
            document.getElementById("subtitlutext").style.fontSize = "150%";
        }
   }
    
    function openNav() {
        document.getElementById("sidebar").style.width = "250px";
        document.getElementById("body").style.marginRight = "250px";
        document.getElementById("button").style.color = "var(--background)";
        if (screen.width < 560) {
            document.getElementById("titlutext").style.fontSize = "250%";
            document.getElementById("subtitlutext").style.fontSize = "60%";
        } 
    }
      
      function closeNav() {
        document.getElementById("sidebar").style.width = "0";
        document.getElementById("body").style.marginRight = "0";
        document.getElementById("button").style.color = "var(--button)";
        if (screen.width < 560) {
            document.getElementById("titlutext").style.fontSize = "350%";
            document.getElementById("subtitlutext").style.fontSize = "150%";
        }
    
      }


document.addEventListener('DOMContentLoaded', () => {

    const themeToggleButton = document.getElementById('theme-toggle');
  
    updateButtonText();
  
    themeToggleButton.addEventListener('click', () => {
      
      const currentTheme = document.body.getAttribute('data-theme');
          if (currentTheme === 'dark') {
        document.body.setAttribute('data-theme', 'light');
      } else {
        document.body.setAttribute('data-theme', 'dark');
      }
  
      updateButtonText();
    });
  
    function updateButtonText() {
      
      const currentTheme = document.body.getAttribute('data-theme');
      
      if (currentTheme === 'dark') {
        themeToggleButton.innerHTML = '<i class="fa-sharp fa-solid fa-sun fa-2xl"></i>';
      } else {
        themeToggleButton.innerHTML = '<i class="fa-sharp fa-solid fa-moon fa-2xl"></i>';
      }
    }
  });