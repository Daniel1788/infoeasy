window.onload = function screenFunction() {
        if (screen.width < 600) {
            document.getElementById("titlutext").style.fontSize = "350%";
            document.getElementById("subtitlutext").style.fontSize = "150%";
            document.getElementById("nav").style.flexDirection = "column";
            document.getElementById("theme-toggle").style.marginLeft = "0";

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