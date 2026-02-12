function checkpassword(){
    const password = document.getElementById("password").value;
    const password1 = document.getElementById("password1").value;
    const message = document.getElementById("message")
       const email =document.getElementById("email").value;

if(email !== "vlegri100@gmail.com"){
         message.textContent='Email do not much';
        message.style.color='green';
        return;
    }



if(password === password1){
    message.textContent = "Passwords match";
    message.style.color= "green";
}
else{
     message.textContent = "Passwords do not match";
    message.style.color= "red";
};
}

