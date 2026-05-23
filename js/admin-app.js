const ADMIN_LOGIN = "admin";
const ADMIN_PASSWORD = "12345";

// ===== LOGIN =====
function doLogin() {
  const login = document.getElementById("loginInput").value.trim();

  const pass = document.getElementById("passInput").value.trim();

  const error = document.getElementById("loginError");

  if (login === ADMIN_LOGIN && pass === ADMIN_PASSWORD) {
    // login saqlash
    localStorage.setItem("admin_logged_in", "true");

    // login oynasini yopish
    document.getElementById("loginOverlay").style.display = "none";

    // admin panelni ochish
    document.getElementById("adminLayout").style.display = "flex";
  } else {
    error.textContent = "Login yoki parol noto'g'ri!";
  }
}
// ===== STORAGE =====
function getTests() {
  return JSON.parse(localStorage.getItem("tests") || "[]");
}

function saveTests(data) {
  localStorage.setItem("tests", JSON.stringify(data));
}

// ===== PAGE SWITCH =====
function showPage(page) {
  // pages
  document.querySelectorAll(".page").forEach((p) => {
    p.classList.remove("active");
  });

  // sidebar buttons
  document.querySelectorAll(".sb-btn").forEach((btn) => {
    btn.classList.remove("active");
  });

  // open page
  document.getElementById(`page-${page}`).classList.add("active");

  // active sidebar
  document.getElementById(`sb-${page}`).classList.add("active");

  // title
  const titles = {
    dashboard: "Bosh sahifa",
    students: "O'quvchilar",
    tests: "Testlar",
    results: "Natijalar",
    settings: "Sozlamalar",
  };

  document.getElementById("topbarTitle").textContent = titles[page];

  // render tests
  if (page === "tests") {
    renderTests();
  }
}

// ===== OPEN MODAL =====
function openModal(name) {
  document.getElementById(`modal-${name}`).style.display = "flex";
}

// ===== CLOSE MODAL =====
function closeModal(name) {
  document.getElementById(`modal-${name}`).style.display = "none";
}

// ===== RENDER TESTS =====
function renderTests() {
  const grid = document.getElementById("testsGrid");

  if (!grid) return;

  const tests = getTests();

  // empty
  if (tests.length === 0) {
    grid.innerHTML = `
      <div class="card"
           style="
             padding:40px;
             text-align:center;
             width:100%;
           ">

        <h3>Hozircha testlar yo‘q</h3>

      </div>
    `;

    return;
  }

  // render
  grid.innerHTML = tests
    .map(
      (test) => `

    <div class="test-card">

      <div class="test-top">

        <div>

          <h3>${test.name}</h3>

          <p>
            ${test.type || "Bepul"}
          </p>

        </div>

        <span class="test-year">
          ${test.year || 2026}
        </span>

      </div>

      <div class="test-stats">

        <div>
          <strong>
            ${test.questions?.length || 0}
          </strong>
          <span>Savol</span>
        </div>

        <div>
          <strong>
            ${test.time || 120}
          </strong>
          <span>Daqiqa</span>
        </div>

      </div>

      <div class="test-actions">

        <button
          class="btn-sm"
          onclick="deleteTest(${test.id})">

          O‘chirish

        </button>

      </div>

    </div>

  `,
    )
    .join("");
}

// ===== ADD TEST =====
function addTest() {
  const name = document.getElementById("tName").value.trim();

  const count = parseInt(document.getElementById("tCount").value) || 50;

  const time = parseInt(document.getElementById("tTime").value) || 120;

  const type = document.getElementById("tType").value;

  const raw = document.getElementById("tQuestions").value.trim();

  if (!name) {
    alert("Test nomini kiriting!");

    return;
  }

  let questions = [];

  if (raw) {
    questions = raw
      .split("\n")
      .filter((line) => line.trim() !== "")
      .map((line, i) => {
        const p = line.split("|");

        return {
          id: i + 1,

          section: 1,

          text: p[0] || "",

          options: [p[1] || "", p[2] || "", p[3] || "", p[4] || ""],

          correct: parseInt(p[5]) || 0,
        };
      });
  }

  const newTest = {
    id: Date.now(),

    name,

    count,

    time,

    type,

    year: 2026,

    participants: 0,

    questions,
  };

  // save
  const tests = getTests();

  tests.push(newTest);

  saveTests(tests);

  // public save
  const pub = JSON.parse(localStorage.getItem("public_tests") || "[]");

  pub.push(newTest);

  localStorage.setItem("public_tests", JSON.stringify(pub));
  // Set the newly created test as active so public test page loads it
  localStorage.setItem("active_test_id", String(newTest.id));

  // close modal
  closeModal("addTest");

  // rerender
  renderTests();

  // clear
  document.getElementById("tName").value = "";

  document.getElementById("tQuestions").value = "";

  alert("✅ Test qo‘shildi!");
}

// ===== DELETE TEST =====
function deleteTest(id) {
  const ok = confirm("Test o‘chirilsinmi?");

  if (!ok) return;

  // admin
  const tests = getTests().filter((t) => t.id !== id);

  saveTests(tests);

  // public
  const pub = JSON.parse(localStorage.getItem("public_tests") || "[]");

  localStorage.setItem(
    "public_tests",
    JSON.stringify(pub.filter((t) => t.id !== id)),
  );

  renderTests();
}

// ===== INIT =====
document.addEventListener("DOMContentLoaded", () => {
  renderTests();
});

// ===== LOGOUT =====
function doLogout() {
  localStorage.removeItem("admin_logged_in");

  location.reload();
}

// ===== AUTO LOGIN =====
document.addEventListener("DOMContentLoaded", () => {
  const logged = localStorage.getItem("admin_logged_in");

  if (logged === "true") {
    document.getElementById("loginOverlay").style.display = "none";

    document.getElementById("adminLayout").style.display = "flex";
  }
});
function addTest() {
  const name = document.getElementById("tName").value.trim();

  const count = parseInt(document.getElementById("tCount").value) || 50;

  const time = parseInt(document.getElementById("tTime").value) || 120;

  const type = document.getElementById("tType").value;

  const raw = document.getElementById("tQuestions").value.trim();

  // ===== VALIDATION =====
  if (!name) {
    alert("❌ Test nomi kiritilmadi!");

    return;
  }

  // ===== QUESTIONS =====
  let questions = [];

  if (raw) {
    questions = raw
      .split("\n")
      .filter((line) => line.trim() !== "")
      .map((line, i) => {
        const p = line.split("|");

        return {
          id: i + 1,

          section: 1,

          text: p[0] || "",

          options: [p[1] || "", p[2] || "", p[3] || "", p[4] || ""],

          correct: parseInt(p[5]) || 0,
        };
      });
  }

  // ===== CREATE TEST =====
  const newTest = {
    id: Date.now(),

    name,

    count,

    time,

    type,

    year: 2026,

    participants: 0,

    questions,
  };

  // ===== ADMIN PANEL SAVE =====
  const tests = getTests();

  tests.push(newTest);

  saveTests(tests);

  // ===== PUBLIC SAVE =====
  const pub = JSON.parse(localStorage.getItem("public_tests") || "[]");

  pub.push(newTest);

  localStorage.setItem("public_tests", JSON.stringify(pub));

  // ===== UI UPDATE =====
  closeModal("addTest");

  renderTests();

  renderDashboard();

  // ===== CLEAR INPUTS =====
  document.getElementById("tName").value = "";

  document.getElementById("tCount").value = "";

  document.getElementById("tTime").value = "";

  document.getElementById("tQuestions").value = "";

  // ===== SUCCESS =====
  alert("✅ Test muvaffaqiyatli qo‘shildi!\nFoydalanuvchi saytida ko‘rinadi.");
}

// ===== DELETE TEST =====
function deleteTest(id) {
  const confirmDelete = confirm("Testni o‘chirishni tasdiqlaysizmi?");

  if (!confirmDelete) return;

  // ===== ADMIN DELETE =====
  const filteredTests = getTests().filter((t) => t.id !== id);

  saveTests(filteredTests);

  // ===== PUBLIC DELETE =====
  const pub = JSON.parse(localStorage.getItem("public_tests") || "[]");

  const filteredPublic = pub.filter((t) => t.id !== id);

  localStorage.setItem("public_tests", JSON.stringify(filteredPublic));

  // ===== UI UPDATE =====
  renderTests();

  renderDashboard();

  // ===== SUCCESS =====
  alert("🗑 Test o‘chirildi!");
}
