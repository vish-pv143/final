const form = document.getElementById("passwordForm");
const message = document.getElementById("message");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const currentPassword = form.currentPassword.value.trim();
  const newPassword = form.newPassword.value.trim();
  const confirmPassword = form.confirmPassword.value.trim();

  // Validate current password length >= 9
  if (currentPassword.length < 9) {
    message.textContent = "Current Password must be at least 9 characters.";
    message.style.color = "red";
    return;
  }

  // Validate new password pattern: minimum 9 characters, exactly 2 uppercase, at least 1 special char
  const pattern = /^(?=(?:.*[A-Z]){2})(?=.*[\W_]).{9,}$/;
  if (!pattern.test(newPassword)) {
    message.textContent = "New Password must have at least 9 chars, exactly 2 uppercase letters, and at least 1 special symbol.";
    message.style.color = "red";
    return;
  }

  // Validate confirm password matches new password
  if (newPassword !== confirmPassword) {
    message.textContent = "Confirm Password does not match New Password.";
    message.style.color = "red";
    return;
  }

  // If all validations pass
  message.textContent = "Password successfully changed!";
  message.style.color = "green";
  form.reset();
});
