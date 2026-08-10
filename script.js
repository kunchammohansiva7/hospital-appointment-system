// ==========================================
// HOSPITAL APPOINTMENT SYSTEM
// ==========================================


// ================= DOCTORS DATA =================

const doctors = [

    {
        id: 1,
        name: "Dr. Ananya Rao",
        department: "Cardiology",
        experience: "12 Years Experience",
        rating: "4.9",
        available: true
    },

    {
        id: 2,
        name: "Dr. Rahul Sharma",
        department: "Neurology",
        experience: "10 Years Experience",
        rating: "4.8",
        available: true
    },

    {
        id: 3,
        name: "Dr. Priya Reddy",
        department: "Dermatology",
        experience: "8 Years Experience",
        rating: "4.9",
        available: true
    },

    {
        id: 4,
        name: "Dr. Arjun Kumar",
        department: "Orthopedics",
        experience: "15 Years Experience",
        rating: "4.7",
        available: true
    },

    {
        id: 5,
        name: "Dr. Sneha Patel",
        department: "Cardiology",
        experience: "9 Years Experience",
        rating: "4.8",
        available: true
    },

    {
        id: 6,
        name: "Dr. Vikram Singh",
        department: "Neurology",
        experience: "14 Years Experience",
        rating: "4.9",
        available: true
    }

];


// ================= LOAD DOCTORS =================

function displayDoctors(list = doctors) {

    const doctorGrid =
        document.getElementById("doctorGrid");

    doctorGrid.innerHTML = "";

    if (list.length === 0) {

        doctorGrid.innerHTML = `
            <div style="
                grid-column:1/-1;
                text-align:center;
                padding:50px;
                color:#8291a3;
            ">
                <i class="fa-solid fa-user-doctor"
                   style="font-size:40px;margin-bottom:15px;">
                </i>

                <h3>No doctors found</h3>

                <p>
                    Try searching with another name or department.
                </p>
            </div>
        `;

        return;
    }


    list.forEach(doctor => {

        const card = document.createElement("div");

        card.className = "doctor-card";

        card.innerHTML = `

            <div class="doctor-avatar">

                <i class="fa-solid fa-user-doctor"></i>

            </div>

            <div class="doctor-info">

                <h3>${doctor.name}</h3>

                <div class="specialization">
                    ${doctor.department}
                </div>

                <div class="rating">
                    <i class="fa-solid fa-star"></i>
                    ${doctor.rating}
                    <span style="color:#8795a7;">
                        Patient Rating
                    </span>
                </div>

                <div class="doctor-experience">
                    <i class="fa-solid fa-briefcase"></i>
                    ${doctor.experience}
                </div>

                <button
                    class="book-doctor-btn"
                    onclick="bookDoctor(${doctor.id})">

                    <i class="fa-solid fa-calendar-check"></i>
                    Book Appointment

                </button>

            </div>
        `;

        doctorGrid.appendChild(card);

    });

}


// ================= SEARCH DOCTORS =================

function searchDoctors() {

    const searchValue =
        document
            .getElementById("doctorSearch")
            .value
            .toLowerCase()
            .trim();

    const department =
        document
            .getElementById("departmentFilter")
            .value;


    const filtered = doctors.filter(doctor => {

        const matchesName =
            doctor.name
                .toLowerCase()
                .includes(searchValue);

        const matchesDepartment =
            department === "all" ||
            doctor.department === department;

        return matchesName && matchesDepartment;

    });


    displayDoctors(filtered);
}


// ================= FILTER DOCTORS =================

function filterDoctors() {
    searchDoctors();
}


// ================= FILTER DEPARTMENT =================

function filterDepartment(department) {

    document.getElementById("departmentFilter").value =
        department;

    document.getElementById("doctorSearch").value = "";

    searchDoctors();

}


// ================= BOOK DOCTOR =================

function bookDoctor(id) {

    const doctor =
        doctors.find(d => d.id === id);

    if (!doctor) return;


    openAppointmentModal();


    document.getElementById(
        "appointmentDepartment"
    ).value = doctor.department;


    updateDoctorsForAppointment();


    document.getElementById(
        "appointmentDoctor"
    ).value = doctor.name;

}


// ================= MODAL =================

function openAppointmentModal() {

    document
        .getElementById("appointmentModal")
        .classList.add("active");

}


function closeAppointmentModal() {

    document
        .getElementById("appointmentModal")
        .classList.remove("active");

}


// Close modal when clicking outside

document
    .getElementById("appointmentModal")
    .addEventListener("click", function(event) {

        if (event.target === this) {
            closeAppointmentModal();
        }

    });


// ================= UPDATE DOCTORS =================

function updateDoctorsForAppointment() {

    const department =
        document.getElementById(
            "appointmentDepartment"
        ).value;


    const doctorSelect =
        document.getElementById(
            "appointmentDoctor"
        );


    doctorSelect.innerHTML =
        '<option value="">Select Doctor</option>';


    if (!department) return;


    const filteredDoctors =
        doctors.filter(
            doctor =>
                doctor.department === department
        );


    filteredDoctors.forEach(doctor => {

        const option =
            document.createElement("option");

        option.value = doctor.name;

        option.textContent = doctor.name;

        doctorSelect.appendChild(option);

    });

}


// ================= DATE =================

const dateInput =
    document.getElementById(
        "appointmentDate"
    );


// Prevent selecting previous dates

const today =
    new Date().toISOString().split("T")[0];

dateInput.min = today;


// ================= APPOINTMENT SUBMIT =================

document
    .getElementById("appointmentForm")
    .addEventListener("submit", function(event) {

        event.preventDefault();


        const patientName =
            document.getElementById(
                "patientName"
            ).value.trim();


        const patientPhone =
            document.getElementById(
                "patientPhone"
            ).value.trim();


        const patientEmail =
            document.getElementById(
                "patientEmail"
            ).value.trim();


        const department =
            document.getElementById(
                "appointmentDepartment"
            ).value;


        const doctor =
            document.getElementById(
                "appointmentDoctor"
            ).value;


        const date =
            document.getElementById(
                "appointmentDate"
            ).value;


        const time =
            document.getElementById(
                "appointmentTime"
            ).value;


        const reason =
            document.getElementById(
                "appointmentReason"
            ).value.trim();


        if (
            !patientName ||
            !patientPhone ||
            !patientEmail ||
            !department ||
            !doctor ||
            !date ||
            !time
        ) {

            showToast(
                "Please fill all required fields.",
                true
            );

            return;
        }


        // Check duplicate appointment

        const appointments =
            getAppointments();


        const duplicate =
            appointments.some(
                appointment =>
                    appointment.doctor === doctor &&
                    appointment.date === date &&
                    appointment.time === time
            );


        if (duplicate) {

            showToast(
                "This time slot is already booked.",
                true
            );

            return;
        }


        const appointment = {

            id: Date.now(),

            patientName,

            patientPhone,

            patientEmail,

            department,

            doctor,

            date,

            time,

            reason,

            status: "Confirmed"

        };


        appointments.push(appointment);


        localStorage.setItem(
            "hospitalAppointments",
            JSON.stringify(appointments)
        );


        this.reset();


        closeAppointmentModal();


        displayAppointments();


        updateAppointmentCount();


        showToast(
            "Appointment booked successfully!"
        );


        // Scroll to appointments

        setTimeout(() => {

            document
                .getElementById("appointments")
                .scrollIntoView({
                    behavior: "smooth"
                });

        }, 400);

    });


// ================= GET APPOINTMENTS =================

function getAppointments() {

    return JSON.parse(
        localStorage.getItem(
            "hospitalAppointments"
        )
    ) || [];

}


// ================= DISPLAY APPOINTMENTS =================

function displayAppointments() {

    const container =
        document.getElementById(
            "appointmentsContainer"
        );


    const appointments =
        getAppointments();


    if (appointments.length === 0) {

        container.innerHTML = `

            <div class="empty-appointments">

                <i class="fa-regular fa-calendar-xmark"></i>

                <h3>No Appointments Yet</h3>

                <p>
                    Book your first appointment with
                    one of our specialists.
                </p>

                <button
                    class="primary-btn"
                    style="margin-top:20px;"
                    onclick="openAppointmentModal()">

                    Book Appointment

                </button>

            </div>

        `;

        return;

    }


    // Sort by date

    appointments.sort(
        (a, b) =>
            new Date(a.date) -
            new Date(b.date)
    );


    container.innerHTML = "";


    appointments.forEach(appointment => {

        const date =
            new Date(appointment.date);


        const day =
            date.getDate();


        const month =
            date.toLocaleString(
                "en-US",
                { month: "short" }
            );


        const card =
            document.createElement("div");

        card.className =
            "appointment-card";


        card.innerHTML = `

            <div class="appointment-info">

                <div class="appointment-date">

                    <strong>${day}</strong>

                    <small>${month}</small>

                </div>


                <div class="appointment-details">

                    <h3>
                        ${appointment.doctor}
                    </h3>

                    <p>
                        ${appointment.department}
                    </p>

                    <p>
                        <i class="fa-regular fa-clock"></i>
                        ${appointment.time}
                    </p>

                    <p>
                        Patient:
                        ${appointment.patientName}
                    </p>

                </div>

            </div>


            <div>

                <div style="
                    color:#10b981;
                    font-size:11px;
                    font-weight:600;
                    margin-bottom:8px;
                    text-align:right;
                ">
                    <i class="fa-solid fa-circle-check"></i>
                    ${appointment.status}
                </div>

                <button
                    class="cancel-btn"
                    onclick="cancelAppointment(${appointment.id})">

                    Cancel

                </button>

            </div>

        `;


        container.appendChild(card);

    });

}


// ================= CANCEL APPOINTMENT =================

function cancelAppointment(id) {

    const confirmCancel =
        confirm(
            "Are you sure you want to cancel this appointment?"
        );


    if (!confirmCancel) return;


    let appointments =
        getAppointments();


    appointments =
        appointments.filter(
            appointment =>
                appointment.id !== id
        );


    localStorage.setItem(
        "hospitalAppointments",
        JSON.stringify(appointments)
    );


    displayAppointments();

    updateAppointmentCount();


    showToast(
        "Appointment cancelled successfully."
    );

}


// ================= COUNT =================

function updateAppointmentCount() {

    const count =
        getAppointments().length;


    document.getElementById(
        "appointmentCount"
    ).textContent = count;

}


// ================= TOAST =================

function showToast(message, error = false) {

    const toast =
        document.getElementById("toast");


    const toastMessage =
        document.getElementById(
            "toastMessage"
        );


    toastMessage.textContent =
        message;


    const icon =
        toast.querySelector("i");


    if (error) {

        icon.className =
            "fa-solid fa-circle-exclamation";

        icon.style.color =
            "#ef4444";

    } else {

        icon.className =
            "fa-solid fa-circle-check";

        icon.style.color =
            "#22c55e";

    }


    toast.classList.add("show");


    setTimeout(() => {

        toast.classList.remove("show");

    }, 3000);

}


// ================= MOBILE MENU =================

function toggleMenu() {

    document
        .getElementById("navMenu")
        .classList.toggle("active");

}


// ================= INITIAL LOAD =================

displayDoctors();

displayAppointments();

updateAppointmentCount();


// ================= ESC KEY =================

document.addEventListener(
    "keydown",
    function(event) {

        if (event.key === "Escape") {
            closeAppointmentModal();
        }

    }
);