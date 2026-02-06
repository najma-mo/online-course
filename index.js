// SHOW / HIDE SECTIONS (DOM + EVENT)
function showSection(id) {
  let sections = document.querySelectorAll("section");
  sections.forEach(function(sec) {
    sec.classList.add("hide");
  });
  document.getElementById(id).classList.remove("hide");
}

// ARRAY: COURSES
let courses = ["HTML Basics", "CSS Basics", "JavaScript Basics"];

// DISPLAY COURSES USING DOM
let courseList = document.getElementById("courseList");
courses.forEach(function(course) {
  let li = document.createElement("li");
  li.textContent = course;
  courseList.appendChild(li);
});

// SIGNUP VALIDATION
function signup() {
  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  let password = document.getElementById("password").value;

  if (name === "" || email === "" || password === "") {
    document.getElementById("signupMsg").textContent =
      "Fadlan buuxi dhammaan meelaha";
  } else if (password.length < 6) {
    document.getElementById("signupMsg").textContent =
      "Password ugu yaraan 6 xaraf";
  } else {
    document.getElementById("signupMsg").textContent =
      "Signup waa guuleystay";
  }
}

// LOGIN VALIDATION
function login() {
  let email = document.getElementById("loginEmail").value;
  let password = document.getElementById("loginPassword").value;

  if (email === "" || password === "") {
    document.getElementById("loginMsg").textContent =
      "Email iyo password geli";
  } else {
    document.getElementById("loginMsg").textContent =
      "Login waa guuleystay";
  }
}

// CONTACT VALIDATION
function sendMessage() {
  let name = document.getElementById("contactName").value;
  let message = document.getElementById("message").value;

  if (name === "" || message === "") {
    document.getElementById("contactMsg").textContent =
      "Fadlan buuxi dhammaan meelaha";
  } else {
    document.getElementById("contactMsg").textContent =
      "Waad ku mahadsan tahay fariintaada";
  }
}