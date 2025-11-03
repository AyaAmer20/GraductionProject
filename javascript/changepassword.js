document.getElementById('change-password-form').addEventListener('submit', function(event) {
    event.preventDefault();
    
    // Get form input values
    var currentPassword = document.getElementById('current-password').value;
    var newPassword = document.getElementById('new-password').value;
    var confirmPassword = document.getElementById('confirm-password').value;
    
    // Check if current password is correct and new password fields match
    // For demonstration purposes, assume the current password is "password"
    if (currentPassword === 'password' && newPassword === confirmPassword) {
      // Perform action to change password (e.g., update database)
      alert('Password changed successfully');
    } else {
      // Display error message if current password is incorrect or new passwords don't match
      alert('Failed to change password. Please check your inputs.');
    }
  });
  