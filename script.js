
// =======================
// NAVBAR ACTIVE LINK
// =======================

const navLinks = document.querySelectorAll(".nav-links a");
const sections = document.querySelectorAll("section");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 150;

        if (pageYOffset >= sectionTop) {
            current = section.getAttribute("id");
        }
    });

    navLinks.forEach(link => {
        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }
    });

});


// =======================
// PROJECTS ARRAY
// =======================

const projects = [
    {
        title: "Portfolio Website",
        description: "A personal portfolio built using HTML, CSS, and JavaScript."
    },
    {
        title: "Enrollment System",
        description: "A simple school enrollment system using basic programming logic."
    },
    {
        title: "Student Info System",
        description: "A system that stores and displays student data."
    }
];


// =======================
// HOBBIES ARRAY
// =======================

const hobbies = [
    {
        title: "Coding",
        description: "I enjoy building small projects and learning new technologies."
    },
    {
        title: "Watching Movies",
        description: "Helps me relax and gain inspiration."
    },
    {
        title: "Listening to Music",
        description: "Keeps me focused while studying."
    }
];


// =======================
// DISPLAY PROJECTS (FOR LOOP)
// =======================

const projectContainer = document.getElementById("projectContainer");

let projectOutput = "";

for (let i = 0; i < projects.length; i++) {

    projectOutput += `
        <div class="project-card">
            <h4>${projects[i].title}</h4>
            <p>${projects[i].description}</p>
        </div>
    `;

}

projectContainer.innerHTML = projectOutput;


// =======================
// DISPLAY HOBBIES (FOR LOOP)
// =======================

const hobbyContainer = document.getElementById("hobbyContainer");

let hobbyOutput = "";

for (let i = 0; i < hobbies.length; i++) {

    hobbyOutput += `
        <div class="hobby-card">
            <h4>${hobbies[i].title}</h4>
            <p>${hobbies[i].description}</p>
        </div>
    `;

}

hobbyContainer.innerHTML = hobbyOutput;


// =======================
// SCROLL TO TOP BUTTON
// =======================

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {

    if (document.documentElement.scrollTop > 200) {
        topBtn.style.display = "block";
    } else {
        topBtn.style.display = "none";
    }

});

topBtn.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


// =======================
// CONTACT FORM MESSAGE
// =======================

const form = document.querySelector("form");

form.addEventListener("submit", (e) => {

    e.preventDefault();

    alert("Message sent successfully! Thank you for contacting me.");

    form.reset();

});