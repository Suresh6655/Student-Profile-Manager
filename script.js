// 1. Array storing Student Details (At least 6 students)
const students = [
  {
    id: 1,
    name: "Suresh Yadav",
    rollNumber: "CSE101",
    course: "B.Tech Computer Science",
    skills: ["HTML", "CSS", "JavaScript", "React"],
    image: "https://i.pravatar.cc/150?img=12"
  },
  {
    id: 2,
    name: "Priya Patel",
    rollNumber: "IT102",
    course: "Information Technology",
    skills: ["Python", "Django", "PostgreSQL"],
    image: "https://i.pravatar.cc/150?img=47"
  },
  {
    id: 3,
    name: "Rohan Verma",
    rollNumber: "AI103",
    course: "Artificial Intelligence",
    skills: ["Machine Learning", "Python", "DSA"],
    image: "https://i.pravatar.cc/150?img=11"
  },
  {
    id: 4,
    name: "Ananya Iyer",
    rollNumber: "DS104",
    course: "Data Science",
    skills: ["SQL", "R", "Tableau", "Data Analysis"],
    image: "https://i.pravatar.cc/150?img=44"
  },
  {
    id: 5,
    name: "Vikram Malhotra",
    rollNumber: "SE105",
    course: "Software Engineering",
    skills: ["Java", "Spring Boot", "Docker", "Git"],
    image: "https://i.pravatar.cc/150?img=13"
  },
  {
    id: 6,
    name: "Neha Kulkarni",
    rollNumber: "CY106",
    course: "Cyber Security",
    skills: ["Linux", "Ethical Hacking", "Networking"],
    image: "https://i.pravatar.cc/150?img=20"
  }
];

// 2. Function to generate HTML for a single student card
function createStudentCard(student) {
  const skillsHTML = student.skills
    .map(skill => `<span class="skill-badge">${skill}</span>`)
    .join('');

  return `
    <div class="card">
      <div class="card-header">
        <img src="${student.image}" alt="${student.name}" class="profile-img" />
        <h3 class="student-name">${student.name}</h3>
        <p class="student-course">${student.course}</p>
      </div>

      <button class="toggle-btn" onclick="toggleCardDetails(this)">
        View Details
      </button>

      <div class="card-details">
        <div class="detail-item">
          <span class="label">Roll Number:</span>
          <span class="value">${student.rollNumber}</span>
        </div>
        
        <div class="detail-item">
          <span class="label">Skills:</span>
          <div class="skills-container">
            ${skillsHTML}
          </div>
        </div>
      </div>
    </div>
  `;
}

// 3. Render all cards dynamically into DOM
function renderApp() {
  const gridContainer = document.getElementById('student-grid');
  const countBadge = document.getElementById('student-count');

  countBadge.textContent = `${students.length} Students`;
  gridContainer.innerHTML = students.map(student => createStudentCard(student)).join('');
}

// 4. Toggle Visibility function (State handling)
function toggleCardDetails(button) {
  const cardDetails = button.nextElementSibling;
  const isVisible = cardDetails.classList.contains('show');

  if (isVisible) {
    cardDetails.classList.remove('show');
    button.classList.remove('active');
    button.textContent = 'View Details';
  } else {
    cardDetails.classList.add('show');
    button.classList.add('active');
    button.textContent = 'Hide Details';
  }
}

// Render student profile cards when page loads
document.addEventListener('DOMContentLoaded', renderApp);