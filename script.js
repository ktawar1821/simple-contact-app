const form = document.getElementById("contactForm");
const responseMessage = document.getElementById("responseMessage");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  // Clear previous messages
  document.querySelectorAll(".error").forEach(e => e.textContent = "");
  responseMessage.textContent = "";

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  // Basic validation
  let valid = true;
  if (name === "") {
    document.getElementById("nameError").textContent = "Name is required.";
    valid = false;
  }
  if (!/^[^@]+@[^@]+\.[^@]+$/.test(email)) {
    document.getElementById("emailError").textContent = "Enter a valid email.";
    valid = false;
  }
  if (message.length < 10) {
    document.getElementById("messageError").textContent = "Message must be at least 10 characters.";
    valid = false;
  }

  if (!valid) return;

  const btn = document.getElementById("submitBtn");
  btn.disabled = true;
  btn.textContent = "Sending...";

  try {
    const res = await fetch("http://localhost:5000/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, message }),
    });

    const data = await res.json();

    if (data.success) {
      responseMessage.textContent = "✅ Message sent successfully!";
      responseMessage.style.color = "#b7ffb7";
      form.reset();
    } else {
      responseMessage.textContent = "⚠️ Something went wrong. Try again!";
      responseMessage.style.color = "#ffb7b7";
    }
  } catch (error) {
    responseMessage.textContent = "❌ Failed to connect to server!";
    responseMessage.style.color = "#ffb7b7";
  }

  btn.disabled = false;
  btn.textContent = "Send Message";
});
