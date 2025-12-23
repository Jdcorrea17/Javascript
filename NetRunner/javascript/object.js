/*  JavaScript 7th Edition
    Chapter 2
    Project: Class/Constructor & Prototypes
    Author: Joshua Correa
    Date: 10/01/25

    Filename: object.js
*/
//Case project Chapter 8 Objects
function Contact(name, email, phone, message, features, contact_method){
    this.name = name;
    this.email = email;
    this.phone = phone || "";
    this.message = message;
    this.features = features || [];
    this.contact_method = contact_method;
}

Contact.prototype.getSummary = function (){
    return `Form Submitted. Thank you ${this.name}, we will contact you via ${this.contact_method} within 24-36 hours. These are the selections you made: ${this.features.join(", ") || "None"}`;
}

Contact.prototype.isValid = function(){
    if(!this.name) return false;
    if(!this.email.includes("@")) return false;
    if(this.message.length < 10) return false;
    return true;
}