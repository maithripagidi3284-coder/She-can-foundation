const form =
document.getElementById("contactForm");

const successMessage =
document.getElementById("successMessage");

form.addEventListener("submit", function(event){

    event.preventDefault();

    successMessage.innerHTML = `
        <span style="color:green;">
            ✅ Message Submitted Successfully!
        </span>
        <span style="color:blue;"> We received your message!our team will contact you soon!stay tuned to your Email notifications📩📞</span>
        <span style="color:green;">Thank you for your response❤️</span>
    `;

    form.reset();

});