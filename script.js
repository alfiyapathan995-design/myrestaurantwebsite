document.addEventListener("DOMContentLoaded", function () {

  /* ================= CONTACT FORM ================= */
  const contactForm = document.getElementById("contactForm");

  if (contactForm) {
    const name = document.getElementById("name");
    const email = document.getElementById("email");
    const message = document.getElementById("message");
    const error = document.getElementById("error");

    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();

      const nameValue = name.value.trim();
      const emailValue = email.value.trim();
      const messageValue = message.value.trim();

      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      error.style.display = "block";

      if (nameValue === "" || emailValue === "" || messageValue === "") {
        error.innerHTML = "⚠️ All fields are required";
        error.style.color = "red";
      }
      else if (!emailPattern.test(emailValue)) {
        error.innerHTML = "⚠️ Please enter a valid email address";
        error.style.color = "red";
      }
      else {
        error.innerHTML = "✅ Message sent successfully!";
        error.style.color = "green";
        contactForm.reset();
      }
    });
  }

  /* ================= BOOKING FORM ================= */
  const bookingForm = document.getElementById("bookingForm");

  if (bookingForm) {
    bookingForm.addEventListener("submit", function (e) {
      e.preventDefault();

      const name = document.getElementById("bname").value.trim();
      const email = document.getElementById("bemail").value.trim();
      const date = document.getElementById("bdate").value;
      const time = document.getElementById("btime").value;
      const people = document.getElementById("bpeople").value;
      const msg = document.getElementById("bookingMsg");

      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      msg.style.display = "block";

      if (name === "" || email === "" || date === "" || time === "" || people === "") {
        msg.innerHTML = "❌ Please fill all details correctly.";
        msg.style.color = "red";
      }
      else if (name.length < 3) {
        msg.innerHTML = "❌ Please enter a valid name.";
        msg.style.color = "red";
      }
      else if (!emailPattern.test(email)) {
        msg.innerHTML = "❌ Please enter a valid email address.";
        msg.style.color = "red";
      }
      else if (people <= 0) {
        msg.innerHTML = "❌ Number of guests must be greater than 0.";
        msg.style.color = "red";
      }
      else {
        msg.innerHTML = "✅ Table booked successfully!";
        msg.style.color = "green";
        bookingForm.reset();
      }
    });
  }

});
