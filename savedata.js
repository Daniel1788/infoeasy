document.getElementById('registerBtn').addEventListener('click', function() {
    const username = document.getElementById('username').value.trim();
    const name = document.getElementById('name').value.trim();
    const profileImage = document.getElementById('profile-image').value.trim();

    if (username !== '') {
        const userData = {
            username: username,
            name: name,
            profileImage: profileImage,
            points: 0 // Default points to 0
        };

        localStorage.setItem('userData', JSON.stringify(userData));
        swal({
            title: "Registration successful",
            text: "Registration successful!\nUsername:" + userData.username,
            icon: "success",
            button: "Close",
          });
    } else {
        swal ( "Oops! Login failed!" ,  "Please enter a username." ,  "error" );
    }
});

document.getElementById('loginBtn').addEventListener('click', function() {
    const storedUserData = localStorage.getItem('userData');
    if (storedUserData) {
        const userData = JSON.parse(storedUserData);
        const enteredUsername = document.getElementById('username-lg').value.trim();

        if (enteredUsername === userData.username) {
            swal({
                title: "Login successful",
                text: "Login successful!\nUsername:" + userData.username,
                icon: "success",
                button: "Close",
              });
              setTimeout(function() {
              window.location.replace("app/app.html");
              }, 1500);
        } else {
            swal ( "Oops! Login failed!" ,  "Invalid username. Please try again." ,  "error" );
        }
    } else {
        swal ( "Oops! Login failed!" ,  "No user registered. Please register first." ,  "error" );
    }
});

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