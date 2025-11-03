document.getElementById('login-form').addEventListener('submit', function(event) {
    event.preventDefault();
    
    // Get username/email and password
    var username = document.getElementById('username').value;
    var password = document.getElementById('password').value;
    
    // Check if username/email and password are correct (for demonstration purposes)
    // For demonstration purposes, checking with a static value
    if ((username === 'admin' || username === 'admin@example.com') && password === 'password') {
      // Redirect to dashboard or another page on successful login
      window.location.href = 'dashboard.html';
    } else {
      // Display error message for incorrect username/email or password
      document.getElementById('error-message').innerText = 'Invalid username/email or password.';
    }
  });
  
  document.getElementById('changePassword').addEventListener('click', function(event) {
    event.preventDefault();
    // Redirect to change password page or implement change password functionality
    alert('Implement change password functionality');
  });
  
  document.getElementById('loginWithFacebook').addEventListener('click', function(event) {
    event.preventDefault();
    // Redirect to Facebook login page or implement Facebook login functionality
    alert('Implement Facebook login functionality');
  });
  
  document.getElementById('loginWithGmail').addEventListener('click', function(event) {
    event.preventDefault();
    // Redirect to Gmail login page or implement Gmail login functionality
    alert('Implement Gmail login functionality');
  });
  