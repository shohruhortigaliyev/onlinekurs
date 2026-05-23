// ===== LEADERBOARD DATA =====
const leaderboardData = [
  // { rank:1,  name:'00-507',  correct:50, tests:1, score:100 },
  // { rank:2,  name:'00-915',  correct:50, tests:1, score:100 },
  // { rank:3,  name:'00-558',  correct:50, tests:1, score:100 },
  // { rank:4,  name:'00-833',  correct:49, tests:1, score:98  },
  // { rank:5,  name:'00-932',  correct:49, tests:1, score:98  },
  // { rank:6,  name:'00-711',  correct:49, tests:1, score:98  },
  // { rank:7,  name:'00-325',  correct:48, tests:1, score:96  },
  // { rank:8,  name:'00-1051', correct:48, tests:1, score:96  },
  // { rank:9,  name:'00-42',   correct:47, tests:1, score:94  },
  // { rank:10, name:'00-99',   correct:47, tests:1, score:94  },
];
("use strict");

/* =========================
   LOAD TESTS
========================= */

function loadTests() {
  const tests = JSON.parse(localStorage.getItem("public_tests")) || [];

  const container = document.getElementById("testsContainer");

  if (!container) return;

  /* empty */

  if (tests.length === 0) {
    container.innerHTML = `
      <div class="empty-box">
        <h3>Testlar mavjud emas</h3>
      </div>
    `;

    return;
  }

  /* render */

  container.innerHTML = tests
    .map(
      (test) => `
      
      <div class="test-card">

        <div class="test-card-top">

          <h3>${test.name}</h3>

          <span>${test.type}</span>

        </div>

        <div class="test-info">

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

        <button
          class="start-btn"
          onclick="startTest(${test.id})">

          Testni boshlash

        </button>

      </div>
    `,
    )
    .join("");
}

/* =========================
   START TEST
========================= */

function startTest(id) {
  localStorage.setItem("active_test_id", String(id));

  location.href = "test.html";
}

/* =========================
   INIT
========================= */

document.addEventListener("DOMContentLoaded", () => {
  loadTests();
});
const medals = ["🥇", "🥈", "🥉"];
function doLogin() {
  const login = document.getElementById("loginInput").value.trim();

  const password = document.getElementById("passInput").value.trim();

  // ===== ADMIN =====
  if (login === "admin" && password === "12345") {
    localStorage.setItem("admin_logged_in", "true");

    window.location.href = "admin.html";

    return;
  }

  // ===== USERS =====
  const users = JSON.parse(localStorage.getItem("students") || "[]");

  const foundUser = users.find(
    (user) => user.code === login && user.password === password,
  );

  if (foundUser) {
    localStorage.setItem("logged_user", JSON.stringify(foundUser));

    window.location.href = "index.html";
  } else {
    document.getElementById("loginError").textContent =
      "Login yoki parol noto'g'ri!";
  }
}
const avatarSVG = `
<svg width="14" height="14" fill="none" stroke="#bbb" stroke-width="2" viewBox="0 0 24 24">
  <circle cx="12" cy="8" r="4"/>
  <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/>
</svg>
`;

// ===== RENDER LEADERBOARD =====
function renderLeaderboard() {
  const container = document.getElementById("lb-list");
  if (!container) return;

  container.innerHTML = leaderboardData
    .map((p) => {
      const isMedal = p.rank <= 3;

      const rank = isMedal
        ? `<span class="medal">${medals[p.rank - 1]}</span>`
        : `<span class="lb-rank">${p.rank}</span>`;

      return `
      <div class="lb-row">
        ${rank}

        <div class="lb-avatar">
          ${avatarSVG}
        </div>

        <div class="lb-info">
          <div class="lb-name">${p.name}</div>
          <div class="lb-sub">
            ${p.correct} to'g'ri · ${p.tests} test
          </div>
        </div>

        <div class="lb-score">
          ${p.score}%
        </div>
      </div>
    `;
    })
    .join("");
}

// ===== ANIMATE COUNT =====
function animateCount(el, target, duration = 1200) {
  if (!el) return;

  let start = 0;
  const step = target / (duration / 16);

  const timer = setInterval(() => {
    start += step;

    if (start >= target) {
      el.textContent = target;
      clearInterval(timer);
    } else {
      el.textContent = Math.floor(start);
    }
  }, 16);
}

// ===== LOAD ADMIN TESTS =====
function loadAdminTests() {
  const tests = JSON.parse(localStorage.getItem("public_tests") || "[]");

  const section = document.getElementById("adminTestsSection");

  if (!section) return;

  if (tests.length === 0) {
    section.innerHTML = "";
    return;
  }

  section.innerHTML = tests
    .map(
      (t) => `
    <div class="admin-test-card" onclick="startTest(${t.id})">

      <h2>${t.name}</h2>

      <p>
        Savollar soni: ${t.questions.length} ta<br>
        Berilgan vaqt: ${t.time} daqiqa<br>
        Turi: ${t.type}
      </p>

      <div class="test-card-footer">

        <span class="test-year">
          <svg width="14" height="14" fill="none"
               stroke="currentColor"
               stroke-width="2"
               viewBox="0 0 24 24">

            <rect x="3" y="4"
                  width="18"
                  height="18"
                  rx="2"/>

            <path d="M16 2v4M8 2v4M3 10h18"/>
          </svg>

          ${t.year || 2026}
        </span>

        <span class="test-free">
          ${t.type}
        </span>

      </div>
    </div>
  `,
    )
    .join("");
}

// ===== START TESTS =====
function startTest(testId) {
  localStorage.setItem("active_test_id", String(testId));
  location.href = "test.html";
}

function startDefaultTest() {
  localStorage.removeItem("active_test_id");
  location.href = "test.html";
}

// ===== NAV =====
function initNotifBadge() {
  const badge = document.getElementById("notifBadge");

  if (!badge) return;

  badge.addEventListener("click", () => {
    badge.style.animation = "none";

    badge.offsetHeight;

    badge.style.animation = "pop 0.3s ease";
  });
}

function initUserCode() {
  const btn = document.getElementById("userCodeBtn");

  if (!btn) return;

  btn.addEventListener("click", () => {
    btn.style.background = "#eef2ff";

    setTimeout(() => {
      btn.style.background = "";
    }, 300);
  });
}

// ===== INIT =====
document.addEventListener("DOMContentLoaded", () => {
  renderLeaderboard();

  animateCount(document.getElementById("totalUsers"), 2000);

  animateCount(document.getElementById("onlineUsers"), 2, 600);

  initNotifBadge();

  initUserCode();

  loadAdminTests();
});
