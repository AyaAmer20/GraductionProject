var student=function(name,age){
    return{
        name:name,
        age:age


    }
}
var mm=student("aya",21);
console.log(mm.age);
console.log(mm.name);
var employee=function(name,salary){
    this.name=name;
    this.salary=salary;

}
document.getElementById('signup').addEventListener('click', function(event) {
    event.preventDefault(); // Prevent default link behavior
    
    // Get form input values
    var username = document.getElementById('username').value;
    var email = document.getElementById('email').value;
    var password = document.getElementById('password').value;
    var phone = document.getElementById('phone').value;
    var address = document.getElementById('address').value;
    
    // Perform form validation
    if (username.trim() !== '' && email.trim() !== '' && password.trim() !== '' && phone.trim() !== '' && address.trim() !== '') {
      // All required fields are filled, navigate to the client page
      window.location.href = './client.html';
    } else {
      // Display error message if any required field is empty
      document.getElementById('signup').innerText = 'Please fill in all required fields.';
    }
  });
  