// Date & Time

function showDateTime(){
    document.getElementById("datetime").innerHTML=new Date().toLocaleString();
}

setInterval(showDateTime,1000);


// Add To Cart

function cart(){
    alert("Product Added Successfully!");
}


// Contact Form Validation

function validateForm(){

let name=document.getElementById("name").value;
let email=document.getElementById("email").value;

if(name=="" || email==""){
    alert("Please fill all fields");
    return false;
}

alert("Message Sent Successfully!");
return true;

}