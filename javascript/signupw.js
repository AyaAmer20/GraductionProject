document.getElementById('signup-form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    var firstname = document.getElementById('firstname').value;
    var lastname = document.getElementById('lastname').value;
    var email = document.getElementById('email').value;
    var password = document.getElementById('password').value;
    var experience = document.getElementById('experience').value;
    var phone = document.getElementById('phone').value;
    var address = document.getElementById('address').value;
    var jobtitle = document.getElementById('jobtitle').value;
    var age = document.getElementById('age').value;
    var year = document.getElementById('year').value;
    var month = document.getElementById('month').value;
    var day = document.getElementById('day').value;
    var nationalid = document.getElementById('nationalid').value;
    var file = document.getElementById('file').files[0];
    
    if (firstname.trim() === '' || lastname.trim() === '' || email.trim() === '' || password.trim() === '' || experience.trim() === '' || phone.trim() === '' || address.trim() === '' || jobtitle.trim() === '' || age.trim() === '' || year.trim() === '' || month.trim() === '' || day.trim() === '' || nationalid.trim() === '' || !file) {
      document.getElementById('message').innerHTML = 'Please fill in all fields';
    } else {
      // You can perform further validation here or send the form data to the server
      // For simplicity, I'll just log the form data to the console
      console.log('First Name:', firstname);
      console.log('Last Name:', lastname);
      console.log('Email:', email);
      console.log('Password:', password);
      console.log('Experience:', experience);
      console.log('Phone:', phone);
      console.log('Address:', address);
      console.log('Job Title:', jobtitle);
      console.log('Age:', age);
      console.log('Date of Birth:', year + '-' + month + '-' + day);
      console.log('National ID:', nationalid);
      console.log('File:', file.name);
      
      document.getElementById('message').innerHTML = 'Sign up successful!';
    }
  });
// Add event listener to the button
document.getElementById('signup-button').addEventListener('click', function() {
   
  
    // Check if all fields are filled
    if (firstname.trim() !== '' && lastname.trim() !== '' && email.trim() !== '' && password.trim() !== '' && experience.trim() !== '' && phone.trim() !== '' && address.trim() !== '' && jobtitle.trim() !== '' && age.trim() !== '' && year.trim() !== '' && month.trim() !== '' && day.trim() !== '' && nationalid.trim() !== '' && file) {
        // Navigate to the next page if all fields are filled
        localStorage.setItem('loggedIn', 'true');
        window.location.href = '../html/worker.html';
     
    } else {
      
        // Display error message if any required field is empty
        document.getElementById('message').innerText = 'Please fill in all required fields.';
    }
});


  