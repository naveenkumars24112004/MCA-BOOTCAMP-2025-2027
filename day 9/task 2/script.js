function showData() {
  let name = document.getElementById("name").value;
  let gender = document.getElementById("gender").value;
  let dob = document.getElementById("dob").value;
  let email = document.getElementById("email").value;
  let phone = document.getElementById("phone").value;
  let address = document.getElementById("address").value;
  let nationality = document.getElementById("nationality").value;
  let education = document.getElementById("education").value;
  let experience = document.getElementById("experience").value;
  let skills = document.getElementById("skills").value;

  let tableHTML = `
    <tr><th>Field</th><th>Details</th></tr>
    <tr><td>Name</td><td>${name}</td></tr>
    <tr><td>Gender</td><td>${gender}</td></tr>
    <tr><td>Date of Birth</td><td>${dob}</td></tr>
    <tr><td>Email</td><td>${email}</td></tr>
    <tr><td>Phone</td><td>${phone}</td></tr>
    <tr><td>Address</td><td>${address}</td></tr>
    <tr><td>Nationality</td><td>${nationality}</td></tr>
    <tr><td>Education</td><td>${education}</td></tr>
    <tr><td>Experience</td><td>${experience}</td></tr>
    <tr><td>Skills</td><td>${skills}</td></tr>
  `;

  document.getElementById("outputTable").innerHTML = tableHTML;
}