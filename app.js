const appointmentForm = document.getElementById("appointmentForm");
const formMessage = document.getElementById("formMessage");
const visitDateInput = document.getElementById("visitDate");

if (visitDateInput) {
  const today = new Date().toISOString().split("T")[0];
  visitDateInput.min = today;
}

if (appointmentForm) {
  appointmentForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const patientName = document.getElementById("patientName").value.trim();
    const patientPhone = document.getElementById("patientPhone").value.trim();
    const department = document.getElementById("department").value.trim();
    const visitDate = document.getElementById("visitDate").value;
    const notes = document.getElementById("notes").value.trim();

    if (!patientName || !patientPhone || !department || !visitDate) {
      formMessage.textContent = "Please fill in all required appointment details.";
      formMessage.className = "form-message error";
      return;
    }

    formMessage.textContent =
      `Appointment request received for ${patientName} on ${visitDate}. Our clinic team will call ${patientPhone} soon.` +
      (notes ? " Notes added successfully." : "");

    formMessage.className = "form-message success";
    appointmentForm.reset();
    visitDateInput.min = new Date().toISOString().split("T")[0];
  });
}
