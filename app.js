const careers = [
  { title: "Anesthesiologist", category: "Healthcare", salary: 239200, pay: "$239,200+", training: "12+ years", education: "Doctoral degree", icon: "✚", description: "Help patients safely sleep through surgery and manage pain.", skills: "Calm under pressure, biology, attention to detail", interests: ["help", "science", "focus"] },
  { title: "Psychiatrist", category: "Healthcare", salary: 226880, pay: "$226,880", training: "12+ years", education: "Doctoral degree", icon: "♡", description: "Support mental health through conversation, diagnosis, and care.", skills: "Listening, empathy, biology", interests: ["help", "people", "science"] },
  { title: "Software developer", category: "Technology", salary: 132270, pay: "$132,270", training: "2–4 years", education: "Bachelor’s (common)", icon: "⌘", description: "Build apps, websites, and tools that make life work better.", skills: "Problem-solving, coding, teamwork", interests: ["build", "tech", "logic"] },
  { title: "Data scientist", category: "Technology", salary: 108020, pay: "$108,020", training: "4+ years", education: "Bachelor’s (common)", icon: "⌁", description: "Turn complex information into patterns people can use.", skills: "Math, curiosity, coding", interests: ["numbers", "tech", "science"] },
  { title: "Dentist", category: "Healthcare", salary: 170910, pay: "$170,910", training: "8+ years", education: "Doctoral degree", icon: "✦", description: "Keep teeth and gums healthy and help people feel their best.", skills: "Precision, communication, biology", interests: ["help", "science", "focus"] },
  { title: "Financial analyst", category: "Business", salary: 99890, pay: "$99,890", training: "4 years", education: "Bachelor’s degree", icon: "↗", description: "Help people and companies make smart decisions with money.", skills: "Math, communication, detail", interests: ["numbers", "business", "logic"] },
  { title: "UX designer", category: "Creative", salary: 98700, pay: "$98,700*", training: "2–4 years", education: "Degree or portfolio", icon: "✳", description: "Make websites and apps easier and more enjoyable to use.", skills: "Creativity, empathy, design tools", interests: ["create", "tech", "people"] },
  { title: "Registered nurse", category: "Healthcare", salary: 86600, pay: "$86,600", training: "2–4 years", education: "Associate or bachelor’s", icon: "✚", description: "Care for patients, share health advice, and support families.", skills: "Empathy, teamwork, science", interests: ["help", "people", "science"] },
  { title: "Electrician", category: "Skilled trades", salary: 62700, pay: "$62,700", training: "4–5 year apprenticeship", education: "High school + training", icon: "ϟ", description: "Install and repair the power systems homes and businesses rely on.", skills: "Hands-on problem-solving, math, safety", interests: ["build", "fix", "focus"] },
  { title: "High school teacher", category: "Education", salary: 65500, pay: "$65,500", training: "4–5 years", education: "Bachelor’s + license", icon: "✎", description: "Help teens explore a subject and find confidence in learning.", skills: "Explaining, patience, subject knowledge", interests: ["teach", "people", "create"] },
  { title: "Graphic designer", category: "Creative", salary: 61000, pay: "$61,000", training: "2–4 years", education: "Degree or portfolio", icon: "◈", description: "Use images, color, and type to bring ideas to life.", skills: "Visual thinking, creativity, design tools", interests: ["create", "art", "tech"] },
  { title: "Solar installer", category: "Skilled trades", salary: 51200, pay: "$51,200", training: "Months to 2 years", education: "High school + training", icon: "☼", description: "Put clean-energy systems on homes and buildings.", skills: "Hands-on work, teamwork, safety", interests: ["build", "fix", "outdoors"] },
  { title: "Environmental scientist", category: "Science", salary: 80100, pay: "$80,100", training: "4 years", education: "Bachelor’s degree", icon: "❋", description: "Study the natural world and help solve environmental problems.", skills: "Biology, observation, writing", interests: ["outdoors", "science", "help"] },
  { title: "Marketing manager", category: "Business", salary: 156580, pay: "$156,580", training: "4+ years", education: "Bachelor’s (common)", icon: "↗", description: "Help organizations share the right message with the right people.", skills: "Creativity, communication, strategy", interests: ["business", "create", "people"] },
  { title: "Chef", category: "Creative", salary: 60400, pay: "$60,400", training: "On-the-job to 2 years", education: "Experience or training", icon: "♨", description: "Create meals, lead a kitchen, and make dining memorable.", skills: "Creativity, teamwork, staying organized", interests: ["create", "people", "focus"] },
  { title: "Carpenter", category: "Skilled trades", salary: 59600, pay: "$59,600", training: "3–4 year apprenticeship", education: "High school + training", icon: "⌁", description: "Build and repair the structures and details in our everyday spaces.", skills: "Measuring, making, practical problem-solving", interests: ["build", "fix", "focus"] },
  { title: "Veterinary technician", category: "Healthcare", salary: 45100, pay: "$45,100", training: "2–4 years", education: "Associate degree + license", icon: "♡", description: "Help veterinarians care for animals and support their people.", skills: "Animal care, science, empathy", interests: ["help", "animals", "science"] },
  { title: "Automotive technician", category: "Skilled trades", salary: 49900, pay: "$49,900", training: "6 months to 2 years", education: "High school + training", icon: "⚙", description: "Find out what’s wrong with vehicles and get them running again.", skills: "Troubleshooting, practical skills, technology", interests: ["fix", "build", "tech"] },
  { title: "Civil engineer", category: "Science", salary: 99700, pay: "$99,700", training: "4 years", education: "Bachelor’s degree", icon: "⌂", description: "Design and improve roads, bridges, water systems, and communities.", skills: "Math, design, teamwork", interests: ["build", "numbers", "outdoors"] },
  { title: "Elementary school teacher", category: "Education", salary: 63400, pay: "$63,400", training: "4–5 years", education: "Bachelor’s + license", icon: "✎", description: "Give young students a strong, joyful start to learning.", skills: "Patience, creativity, communication", interests: ["teach", "people", "create"] },
  { title: "Web developer", category: "Technology", salary: 90400, pay: "$90,400", training: "1–4 years", education: "Portfolio or degree", icon: "⌘", description: "Design and build the pages and features people use online.", skills: "Coding, creativity, detail", interests: ["tech", "create", "logic"] },
  { title: "Human resources specialist", category: "Business", salary: 72400, pay: "$72,400", training: "4 years", education: "Bachelor’s degree", icon: "♡", description: "Help workplaces hire, support, and grow their people.", skills: "Communication, organization, empathy", interests: ["people", "business", "help"] },
  { title: "Plumber", category: "Skilled trades", salary: 62300, pay: "$62,300", training: "4–5 year apprenticeship", education: "High school + training", icon: "⌁", description: "Install and fix the water systems every building needs.", skills: "Troubleshooting, practical skills, safety", interests: ["build", "fix", "focus"] },
  { title: "Medical laboratory technologist", category: "Healthcare", salary: 60800, pay: "$60,800", training: "2–4 years", education: "Associate or bachelor’s", icon: "⚗", description: "Run tests that help doctors understand what’s happening inside the body.", skills: "Biology, precision, curiosity", interests: ["science", "focus", "help"] }
];

const interestQuestions = [
  { prompt: "What sounds like a good kind of challenge?", options: [
    { label: "Figuring out how something works", tags: ["tech", "logic", "fix"] },
    { label: "Making something people can see or use", tags: ["create", "art", "build"] },
    { label: "Helping someone through a tough moment", tags: ["help", "people", "teach"] },
    { label: "Solving a puzzle with facts and numbers", tags: ["numbers", "science", "logic"] }
  ] },
  { prompt: "Where do you feel most in your element?", options: [
    { label: "On my feet, doing hands-on work", tags: ["build", "fix", "focus"] },
    { label: "With a team, sharing ideas", tags: ["people", "business", "teach"] },
    { label: "Making, sketching, or creating", tags: ["create", "art", "tech"] },
    { label: "Outside, noticing how things connect", tags: ["outdoors", "science", "build"] }
  ] },
  { prompt: "If you could get really good at one thing, what would it be?", options: [
    { label: "Designing something useful or beautiful", tags: ["create", "art", "tech"] },
    { label: "Understanding health, nature, or science", tags: ["science", "help", "animals"] },
    { label: "Teaching, coaching, or caring for people", tags: ["teach", "people", "help"] },
    { label: "Building, repairing, or improving things", tags: ["build", "fix", "focus"] }
  ] }
];

const gradeQuestions = [
  { prompt: "Where are you in school or training right now?", options: [
    { label: "Middle school", value: "middle" },
    { label: "High school", value: "high" },
    { label: "Graduated high school / some college", value: "graduate" },
    { label: "Ready to explore a new direction", value: "exploring" }
  ] },
  { prompt: "Which subjects or activities do you enjoy most?", options: [
    { label: "Science, health, or animals", value: "science" },
    { label: "Math, computers, or puzzles", value: "math" },
    { label: "Art, writing, or making things", value: "creative" },
    { label: "Helping, teaching, or working with people", value: "people" },
    { label: "Building, fixing, or being outdoors", value: "hands-on" }
  ] },
  { prompt: "How are your grades in the subjects you enjoy?", options: [
    { label: "Usually A's or B's", value: "strong" },
    { label: "Usually C's", value: "developing" },
    { label: "Still building confidence", value: "building" },
    { label: "I'm not sure / not graded yet", value: "unknown" }
  ] },
  { prompt: "What kind of next step sounds most doable?", options: [
    { label: "Start earning while I learn on the job", value: "short" },
    { label: "Try a certificate or a two-year program", value: "medium" },
    { label: "I’m open to a four-year degree", value: "degree" },
    { label: "I’d consider longer training for the right career", value: "long" }
  ] }
];

const categoryIcons = { Technology: "⌘", Healthcare: "✚", Creative: "✳", Business: "↗", Science: "❋", "Skilled trades": "⚙", Education: "✎" };
const categoryImages = {
  Technology: {
    src: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=80",
    alt: "Close-up of colorful computer hardware and circuit boards"
  },
  Healthcare: {
    src: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=900&q=80",
    alt: "Healthcare professionals discussing patient care"
  },
  Creative: {
    src: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=900&q=80",
    alt: "Artist's colorful paints and brushes on a work table"
  },
  Business: {
    src: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=80",
    alt: "Business analytics and charts displayed on a laptop"
  },
  Science: {
    src: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=900&q=80",
    alt: "Scientist working with laboratory glassware"
  },
  "Skilled trades": {
    src: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=900&q=80",
    alt: "Construction professionals working on a building site"
  },
  Education: {
    src: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=900&q=80",
    alt: "Students learning together in a classroom"
  }
};
let activeCategory = "All";
let quizMode = null;
let quizStep = 0;
let quizAnswers = [];

const careerGrid = document.querySelector("#career-grid");
const searchInput = document.querySelector("#career-search");
const sortSelect = document.querySelector("#sort-careers");
const quizPanel = document.querySelector("#quiz-panel");
const quizNext = document.querySelector("#quiz-next");
const quizBack = document.querySelector("#quiz-back");

function renderCareers() {
  const query = searchInput.value.trim().toLowerCase();
  const sort = sortSelect.value;
  const filtered = careers.filter((career) => {
    const categoryMatch = activeCategory === "All" || career.category === activeCategory;
    const searchable = `${career.title} ${career.category} ${career.description} ${career.skills} ${career.training} ${career.education}`.toLowerCase();
    return categoryMatch && searchable.includes(query);
  });
  filtered.sort((a, b) => {
    if (sort === "pay-asc") return a.salary - b.salary;
    if (sort === "name") return a.title.localeCompare(b.title);
    if (sort === "education") return trainingMonths(a.training) - trainingMonths(b.training);
    return b.salary - a.salary;
  });
  careerGrid.innerHTML = filtered.map((career) => `
    <article class="career-card">
      <img class="career-image" src="${escapeHtml(categoryImages[career.category].src)}" alt="${escapeHtml(categoryImages[career.category].alt)}" loading="lazy" decoding="async" />
      <div class="career-card-top"><span class="career-category">${escapeHtml(career.category)}</span><span class="career-icon" aria-hidden="true">${career.icon || categoryIcons[career.category]}</span></div>
      <h3>${escapeHtml(career.title)}</h3>
      <p>${escapeHtml(career.description)}</p>
      <div class="career-card-bottom"><div><div class="career-pay-label">Typical annual pay</div><div class="career-pay">${career.pay}</div></div><div class="career-training">${escapeHtml(career.training)}<br />${escapeHtml(career.education)}</div></div>
      <button class="career-detail-toggle" type="button" aria-expanded="false">Skills & details <span aria-hidden="true">＋</span></button>
      <div class="career-details" hidden><p><strong>Helpful strengths:</strong> ${escapeHtml(career.skills)}.</p><p><strong>Training:</strong> ${escapeHtml(career.training)} is a common route, but requirements vary by location and employer.</p></div>
    </article>
  `).join("");
  document.querySelector("#career-count").textContent = `(${careers.length})`;
  document.querySelector("#results-label").textContent = `${filtered.length} ${filtered.length === 1 ? "career" : "careers"} to explore`;
  document.querySelector("#empty-state").hidden = filtered.length !== 0;
  careerGrid.hidden = filtered.length === 0;
}

function trainingMonths(training) {
  if (/12\+/.test(training)) return 144;
  if (/8\+/.test(training)) return 96;
  if (/4\+/.test(training)) return 48;
  const numbers = training.match(/\d+/g);
  if (!numbers) return 48;
  const first = Number(numbers[0]);
  const last = Number(numbers[1] || numbers[0]);
  const yearBased = /year|apprenticeship/i.test(training);
  const monthBased = /month/i.test(training) && !yearBased;
  const factor = yearBased ? 12 : monthBased ? 1 : 12;
  return ((first + last) / 2) * factor;
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);
}

function openQuiz(mode) {
  quizMode = mode;
  quizStep = 0;
  quizAnswers = [];
  quizPanel.hidden = false;
  quizPanel.scrollIntoView({ behavior: "smooth", block: "nearest" });
  renderQuizStep();
}

function renderQuizStep() {
  const questions = quizMode === "interest" ? interestQuestions : gradeQuestions;
  const question = questions[quizStep];
  const answer = quizAnswers[quizStep];
  document.querySelector("#quiz-kicker").textContent = quizMode === "interest" ? "THE INTEREST QUIZ" : "THE RIGHT-NOW QUIZ";
  document.querySelector("#quiz-question").textContent = question.prompt;
  document.querySelector("#quiz-progress").textContent = `QUESTION ${quizStep + 1} OF ${questions.length}`;
  quizBack.hidden = quizStep === 0;
  quizNext.textContent = quizStep === questions.length - 1 ? "See my matches ↗" : "Continue →";
  quizNext.disabled = answer === undefined;
  document.querySelector("#quiz-content").innerHTML = `<div class="quiz-options">${question.options.map((option, index) => {
    const selected = quizMode === "interest" ? answer === index : answer === option.value;
    return `<button type="button" class="quiz-option${selected ? " selected" : ""}" data-option="${index}" aria-pressed="${selected}">${escapeHtml(option.label)}</button>`;
  }).join("")}</div>`;
}

function showQuizResults() {
  const matches = quizMode === "interest" ? getInterestMatches() : getGradeMatches();
  const modeTitle = quizMode === "interest" ? "Your interests point toward..." : "A few paths to explore from here...";
  const gradeNotes = {
    strong: "Your grades show a solid starting point for building on subjects you enjoy.",
    developing: "You have several options here; a little practice and support can help you grow your skills.",
    building: "These are ideas to explore at your own pace. Skills can grow with practice and the right support.",
    unknown: "You don’t need a grade report to start exploring what interests you."
  };
  const stageNotes = {
    middle: "Try a class, club, or activity to see what you enjoy.",
    high: "Classes, clubs, and job-shadowing can help you test these ideas.",
    graduate: "Compare certificates, apprenticeships, and college programs as possible next steps.",
    exploring: "A short course, volunteer role, or career conversation can be a low-pressure first step."
  };
  const gradeNote = gradeNotes[quizAnswers[2]] || gradeNotes.unknown;
  const stageNote = stageNotes[quizAnswers[0]] || stageNotes.exploring;
  document.querySelector("#quiz-kicker").textContent = "YOUR STARTING POINT";
  document.querySelector("#quiz-question").textContent = modeTitle;
  document.querySelector("#quiz-progress").textContent = "YOUR RESULTS";
  document.querySelector("#quiz-content").innerHTML = `
    <p class="quiz-results-intro">${quizMode === "interest"
      ? "These careers connect with the things you said you enjoy. Think of them as ideas to explore, not a final answer."
      : `${gradeNote} ${stageNote} Matches reflect the subjects you enjoy and training you’re open to. Grades are one snapshot—not a limit on what you can become.`}</p>
    <div class="quiz-result-list">${matches.map((career, index) => `<article class="quiz-result">
      <small>${index === 0 ? "A strong place to start" : career.category}</small><h4>${escapeHtml(career.title)}</h4>
      <p>${escapeHtml(career.description)} Typical pay: ${career.pay}.</p>
      <a class="result-link" href="careers.html?search=${encodeURIComponent(career.title)}">Explore this career ↗</a>
    </article>`).join("")}</div>`;
  quizBack.hidden = true;
  quizNext.textContent = "Try again";
  quizNext.disabled = false;
}

function getInterestMatches() {
  const tally = {};
  quizAnswers.forEach((answer, questionIndex) => {
    interestQuestions[questionIndex].options[answer].tags.forEach((tag) => { tally[tag] = (tally[tag] || 0) + 1; });
  });
  const ranked = careers.map((career) => ({
    career,
    score: career.interests.reduce((sum, tag) => sum + (tally[tag] || 0), 0)
  })).sort((a, b) => b.score - a.score || b.career.salary - a.career.salary);
  return ranked.slice(0, 3).map((item) => item.career);
}

function getGradeMatches() {
  const subject = quizAnswers[1];
  const training = quizAnswers[3];
  const subjectTags = {
    science: ["science", "help", "animals"], math: ["numbers", "tech", "logic"],
    creative: ["create", "art", "tech"], people: ["people", "teach", "help"],
    "hands-on": ["build", "fix", "outdoors"]
  }[subject] || ["people"];
  const maxMonths = training === "short" ? 24 : training === "medium" ? 48 : training === "degree" ? 60 : Infinity;
  const allowed = careers.filter((career) => {
    const months = trainingMonths(career.training);
    return months <= maxMonths || training === "long";
  });
  const ranked = allowed.map((career) => ({
    career,
    score: career.interests.reduce((sum, tag) => sum + (subjectTags.includes(tag) ? 2 : 0), 0)
      + (trainingMonths(career.training) <= maxMonths ? 1 : 0)
  })).sort((a, b) => b.score - a.score || a.career.salary - b.career.salary);
  return (ranked.length ? ranked : careers.map((career) => ({ career }))).slice(0, 3).map((item) => item.career);
}

if (careerGrid) {
  const initialSearch = new URLSearchParams(window.location.search).get("search");
  if (initialSearch) searchInput.value = initialSearch;

  document.querySelector("#category-filters").addEventListener("click", (event) => {
    const button = event.target.closest("[data-category]");
    if (!button) return;
    activeCategory = button.dataset.category;
    document.querySelectorAll(".filter-chip").forEach((chip) => chip.classList.toggle("active", chip === button));
    renderCareers();
  });
  searchInput.addEventListener("input", renderCareers);
  sortSelect.addEventListener("change", renderCareers);
  document.querySelector("#clear-search").addEventListener("click", () => {
    searchInput.value = "";
    activeCategory = "All";
    document.querySelectorAll(".filter-chip").forEach((chip) => chip.classList.toggle("active", chip.dataset.category === "All"));
    renderCareers();
  });
  searchInput.addEventListener("keydown", (event) => {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
      event.preventDefault();
      searchInput.focus();
    }
  });
  if (window.jQuery) {
    const jQuery = window.jQuery;
    const animationSpeed = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 180;
    jQuery(careerGrid).on("click", ".career-detail-toggle", function () {
      const button = jQuery(this);
      const details = button.next(".career-details");
      const expanded = button.attr("aria-expanded") === "true";
      button.attr("aria-expanded", String(!expanded));
      button.html(expanded
        ? 'Skills & details <span aria-hidden="true">＋</span>'
        : 'Hide details <span aria-hidden="true">−</span>');

      if (expanded) {
        details.stop(true, true).slideUp(animationSpeed, function () {
          jQuery(this).prop("hidden", true);
        });
      } else {
        details.stop(true, true).prop("hidden", false).hide().slideDown(animationSpeed);
      }
    });
  } else {
    careerGrid.addEventListener("click", (event) => {
      const button = event.target.closest(".career-detail-toggle");
      if (!button) return;
      const details = button.nextElementSibling;
      const expanded = button.getAttribute("aria-expanded") === "true";
      button.setAttribute("aria-expanded", String(!expanded));
      button.innerHTML = expanded ? 'Skills & details <span aria-hidden="true">＋</span>' : 'Hide details <span aria-hidden="true">−</span>';
      details.hidden = expanded;
    });
  }
  renderCareers();
}

const quickSearchForm = document.querySelector("#quick-search-form");
if (quickSearchForm) {
  quickSearchForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const query = document.querySelector("#quick-career-search").value.trim();
    window.location.href = `careers.html?search=${encodeURIComponent(query)}`;
  });
}

if (quizPanel) {
  document.querySelectorAll(".quiz-start").forEach((button) => {
    button.addEventListener("click", () => openQuiz(button.dataset.quiz));
  });
  document.querySelector(".close-quiz").addEventListener("click", () => { quizPanel.hidden = true; });
  quizBack.addEventListener("click", () => {
    if (quizStep > 0) { quizStep--; renderQuizStep(); }
  });
  quizNext.addEventListener("click", () => {
    const questions = quizMode === "interest" ? interestQuestions : gradeQuestions;
    if (quizStep >= questions.length) {
      quizStep = 0;
      quizAnswers = [];
      renderQuizStep();
    } else if (quizStep < questions.length - 1) {
      quizStep++;
      renderQuizStep();
    } else {
      quizStep++;
      showQuizResults();
    }
  });
  document.querySelector("#quiz-content").addEventListener("click", (event) => {
    const optionButton = event.target.closest(".quiz-option");
    if (!optionButton) return;
    const index = Number(optionButton.dataset.option);
    const questions = quizMode === "interest" ? interestQuestions : gradeQuestions;
    quizAnswers[quizStep] = quizMode === "interest" ? index : questions[quizStep].options[index].value;
    renderQuizStep();
  });
}

const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");
if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    const expanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!expanded));
    mainNav.classList.toggle("open", !expanded);
  });
  mainNav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  }));
}

const themeToggle = document.querySelector(".theme-toggle");
if (themeToggle) {
  const themeKey = "future-job-theme";
  const applyTheme = (isDark) => {
    document.body.classList.toggle("dark-theme", isDark);
    themeToggle.setAttribute("aria-pressed", String(isDark));
    themeToggle.setAttribute("aria-label", `Switch to ${isDark ? "light" : "dark"} mode`);
    themeToggle.querySelector("span").textContent = isDark ? "☀" : "☾";
    document.querySelector('meta[name="theme-color"]').content = isDark ? "#171e1a" : "#f6f7f2";
  };
  let savedTheme = null;
  try {
    savedTheme = window.localStorage.getItem(themeKey);
  } catch (error) {
    console.warn("Theme preference could not be loaded.", error);
  }
  applyTheme(savedTheme === "dark");
  themeToggle.addEventListener("click", () => {
    const isDark = !document.body.classList.contains("dark-theme");
    applyTheme(isDark);
    try {
      window.localStorage.setItem(themeKey, isDark ? "dark" : "light");
    } catch (error) {
      console.warn("Theme preference could not be saved.", error);
    }
  });
}
const year = document.querySelector("#year");
if (year) year.textContent = new Date().getFullYear();
