/*  JavaScript 7th Edition
    Chapter 2
    Project: Form Handling & localStorage
    Author: Joshua Correa
    Date: 10/01/25

    Filename: contact.js
*/
// Chapter 8 + Chapter 9 Case Project
document.addEventListener("DOMContentLoaded", function(){
  console.log("DOM Loaded");
  const form = document.getElementById("contactForm");
  const resultBox = document.getElementById("formResult");
  
  console.log("Form element:", form);
  console.log("Result box:", resultBox);

  let savedData = JSON.parse(localStorage.getItem("contactFormData"));
  if(savedData){
    if(savedData.name) document.getElementById("name").value = savedData.name;
    if(savedData.email) document.getElementById("email").value = savedData.email;
    if(savedData.phone) document.getElementById("phone").value = savedData.phone;
    if(savedData.message) document.getElementById("message").value = savedData.message;
    
    if(savedData.contact_method){
      let method = document.querySelector(`input[name='contact_method'][value='${savedData.contact_method}']`);
      if(method) method.checked = true;
    }

    if(savedData.features && savedData.features.length > 0){
      savedData.features.forEach(feat =>{
        let box = document.querySelector(`input[name='features'][value='${feat}']`);
        if(box) box.checked = true;
      });
    }
  }
  

  document.getElementById("contactForm").addEventListener("submit", function(e){
    e.preventDefault();
    console.log("Form submitted!");

    try{
      let name = document.getElementById("name").value.trim();
      let email = document.getElementById("email").value.trim();
      let phone = document.getElementById("phone").value.trim();
      let message = document.getElementById("message").value.trim();
      let contactMethod = document.querySelector("input[name='contact_method']:checked")?.value || "unspecified";

      let features = [];
      document.querySelectorAll("input[name='features']:checked").forEach(cb =>{
        features.push(cb.value);
      });

      let contact = new Contact(name, email, phone, message, features, contactMethod);
      
      console.log("Contact object:", contact);
      console.log("Is valid?", contact.isValid());

      if(contact.isValid()){
        localStorage.setItem("contactFormData", JSON.stringify(contact));

        resultBox.className = 'success';
        resultBox.innerHTML = `<p>${contact.getSummary()}</p>`;
      } else {
        resultBox.className = 'error';
        resultBox.innerHTML = `<p>Form has errors. Please review your input.</p>`;
      }
    }
    catch(err){
      resultBox.innerHTML = `<p style="color:red">Unexpected error: ${err.message}</p>`;
    }
  })
});