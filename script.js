document.addEventListener("DOMContentLoaded", function () {

    // Registration Form
    const registerForm =
        document.getElementById("registerForm");

    if (registerForm) {
        registerForm.addEventListener("submit", function (e) {
            e.preventDefault();

            let patient = {
                fullname:
                    document.querySelector('[name="fullname"]').value,
                age:
                    document.querySelector('[name="age"]').value,
                gender:
                    document.querySelector('[name="gender"]').value,
                phone:
                    document.querySelector('[name="phone"]').value,
                address:
                    document.querySelector('[name="address"]').value
            };

            let patients =
                JSON.parse(localStorage.getItem("patients")) || [];

            patients.push(patient);

            localStorage.setItem(
                "patients",
                JSON.stringify(patients)
            );

            alert("Patient Registered");
            registerForm.reset();
        });
    }

    // Appointment Form
    const appointmentForm =
        document.getElementById("appointmentForm");

    if (appointmentForm) {

        appointmentForm.addEventListener("submit", function (e) {

            e.preventDefault();

            let appointment = {
                patientname:
                    document.getElementById("patientname").value,
                doctor:
                    document.getElementById("doctor").value,
                date:
                    document.getElementById("date").value
            };

            let appointments =
                JSON.parse(
                    localStorage.getItem("appointments")
                ) || [];

            appointments.push(appointment);

            localStorage.setItem(
                "appointments",
                JSON.stringify(appointments)
            );

            console.log(appointments);

            alert("Appointment Saved");

            appointmentForm.reset();
        });

    }

});