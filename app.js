const country = document.getElementById("country");
const city = document.getElementById ("city");
const course = document.getElementById ("course");
const campus = document.getElementById ("campus");


// Country → City
country.addEventListener("change", function () {

  city.innerHTML = '<option value="">Select city</option>';
  course.innerHTML = '<option value="">Select city first</option>';
  campus.innerHTML = '<option value="">Select course first</option>';

  if (this.value === "Pakistan") {

    city.innerHTML += `
      <option value="Karachi">Karachi</option>
      <option value="Lahore">Lahore</option>
      <option value="Islamabad">Islamabad</option>
      <option value="Hyderabad">Hyderabad</option>
      <option value="Faisalabad">Faisalabad</option>
    `;

  } else if (this.value === "UAE") {

    city.innerHTML += `
      <option value="Dubai">Dubai</option>
      <option value="Abu Dhabi">Abu Dhabi</option>
    `;

  } else if (this.value === "Other") {

    city.innerHTML += `
      <option value="Other">Other</option>
    `;
  }
});


// City → Course
city.addEventListener("change", function () {

  course.innerHTML = '<option value="">Select course</option>';
  campus.innerHTML = '<option value="">Select course first</option>';

  if (this.value !== "") {

    course.innerHTML += `
      <option>Web Development</option>
      <option>Graphic Design</option>
      <option>AI & Data Science</option>
      <option>Agentic AI</option>
      <option>Mobile App Development</option>
      <option>UI UX Design With AI</option>
      <option>Video Animation</option>
      <option>Cybersecurity</option>
    `;
  }
});


// Course → Campus
course.addEventListener("change", function () {

  campus.innerHTML = '<option value="">Select campus</option>';

  if (this.value !== "") {

    campus.innerHTML += `
      <option>Main Campus</option>
      <option>Bahadurabad Campus</option>
      <option>Gulshan Campus</option>
      <option>North Nazimabad Campus</option>
    `;
  }
});


// Address character counter
const address = document.getElementById("address");
const count = document.getElementById("count");

address.addEventListener("input", function () {
  count.textContent = this.value.length;
});


// Picture size validation
const picture = document.getElementById("picture");

picture.addEventListener("change", function () {

  const file = this.files[0];

  if (!file) return;

  // 1MB limit
  if (file.size > 1024 * 1024) {

    alert("Picture size must be less than 1MB.");

    this.value = "";
    return;
  }

  // File type
  const allowedTypes = [
    "image/jpeg",
    "image/jpg",
    "image/png"
  ];

  if (!allowedTypes.includes(file.type)) {

    alert("Only JPG, JPEG and PNG files are allowed.");

    this.value = "";
  }
});


// Form Submit
const form = document.getElementById("regForm");

form.addEventListener("submit", function (event) {

  event.preventDefault();

  alert("Registration submitted successfully!");

  form.reset();

  city.innerHTML =
    '<option value="">Select country first</option>';

  course.innerHTML =
    '<option value="">Select city first</option>';

  campus.innerHTML =
    '<option value="">Select course first</option>';

  count.textContent = "0";
});
