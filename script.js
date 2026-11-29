
document.addEventListener("DOMContentLoaded", function () {
const themeToggle = document.getElementById("themeToggle");

  const savedTheme = localStorage.getItem("cyberTheme");

  if (savedTheme === "dark") {
    document.body.classList.add("dark");
  }

  function updateThemeButton() {
    if (themeToggle) {
      themeToggle.textContent =
        document.body.classList.contains("dark") ? "☀️" : "🌙";
    }
  }

  updateThemeButton();

  themeToggle?.addEventListener("click", function () {
    document.body.classList.toggle("dark");

    const theme = document.body.classList.contains("dark")
      ? "dark"
      : "light";

    localStorage.setItem("cyberTheme", theme);
    updateThemeButton();
  });

  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  menuToggle?.addEventListener("click", function () {
    navLinks?.classList.toggle("open");

    if (navLinks) {
      menuToggle.textContent =
        navLinks.classList.contains("open") ? "✕" : "☰";
    }
  });


  const tipSearch = document.getElementById("tipSearch");

  tipSearch?.addEventListener("input", function () {
    const search = tipSearch.value.toLowerCase().trim();

    const cards = document.querySelectorAll(".tip-card");
    let visible = 0;

    cards.forEach(function (card) {
      const match = card.textContent.toLowerCase().includes(search);

      card.hidden = !match;

      if (match) visible++;
    });

    const noTips = document.getElementById("noTips");

    if (noTips) {
      noTips.hidden = visible !== 0;
    }
  });

  const contactForm = document.getElementById("contactForm");

  if (contactForm) {

    contactForm.addEventListener("submit", async function (event) {

      event.preventDefault();

      const status = document.getElementById("contactStatus");

      const submitButton = contactForm.querySelector(
        'button[type="submit"]'
      );

      const formData = {
        name: document.getElementById("name").value.trim(),
        email: document.getElementById("email").value.trim(),
        subject: document.getElementById("subject").value.trim(),
        message: document.getElementById("message").value.trim()
      };

      if (!formData.name || !formData.email ||
          !formData.subject || !formData.message) {

        status.textContent = "Please fill in all fields.";
        status.style.color = "red";
        return;
      }

      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!emailPattern.test(formData.email)) {
        status.textContent = "Please enter a valid email address.";
        status.style.color = "red";
        return;
      }

      submitButton.disabled = true;

      status.textContent = "Sending your message...";
      status.style.color = "orange";

      try {

const response = await fetch("https://cyber-security-awarness-site.vercel.app//api/contact", {    
          method: "POST",

          headers: {
            "Content-Type": "application/json"
          },

          body: JSON.stringify(formData)
        });

        const result = await response.json();

        if (!response.ok) {
          throw new Error(
            result.message || "Message submission failed."
          );
        }

        status.textContent =
          "✓ " + result.message;

        status.style.color = "green";

        contactForm.reset();

        status.scrollIntoView({
          behavior: "smooth",
          block: "center"
        });

      } catch (error) {

        status.textContent =
          "✕ " + (error.message || "Unable to connect to server.");

        status.style.color = "red";

      } finally {

        submitButton.disabled = false;

      }

    });

  }


  const questions = [

    {
      question: "What is phishing?",
      answers: [
        "A type of computer hardware",
        "A fraudulent attempt to steal information",
        "A secure password system",
        "A software update"
      ],
      correct: 1,
      explanation: "Phishing uses deceptive messages or websites to steal information."
    },

    {
      question: "Which password is the strongest?",
      answers: [
        "12345678",
        "password123",
        "MyName2005",
        "T9#qL2!vP8@z"
      ],
      correct: 3,
      explanation: "A long, unique password with varied characters is harder to guess."
    },

    {
      question: "What does HTTPS indicate?",
      answers: [
        "An encrypted connection to the website",
        "A completely scam-free website",
        "A free internet connection",
        "A computer virus"
      ],
      correct: 0,
      explanation: "HTTPS protects data in transit but does not guarantee a website is trustworthy."
    },

    {
      question: "What is malware?",
      answers: [
        "A security certificate",
        "A type of keyboard",
        "Malicious software",
        "A backup system"
      ],
      correct: 2,
      explanation: "Malware is software designed to harm or gain unauthorized access."
    },

    {
      question: "What is 2FA?",
      answers: [
        "Two File Access",
        "Two-Factor Authentication",
        "Two Free Accounts",
        "Two Fast Applications"
      ],
      correct: 1,
      explanation: "2FA adds another verification factor to account login."
    },

    {
      question: "What should you do with a suspicious email link?",
      answers: [
        "Click it immediately",
        "Forward it to everyone",
        "Enter your password",
        "Avoid clicking and verify the sender"
      ],
      correct: 3,
      explanation: "Verify unexpected messages independently before taking action."
    },

    {
      question: "What is ransomware?",
      answers: [
        "Software that encrypts data and demands payment",
        "A type of firewall",
        "A password manager",
        "A web browser"
      ],
      correct: 0,
      explanation: "Ransomware can lock or encrypt files and demand payment."
    },

    {
      question: "Why are software updates important?",
      answers: [
        "They remove every online risk",
        "They make passwords unnecessary",
        "They can fix security vulnerabilities",
        "They disable internet access"
      ],
      correct: 2,
      explanation: "Updates often include fixes for known security vulnerabilities."
    },

    {
      question: "Which is safer on public Wi-Fi?",
      answers: [
        "Sharing your bank password",
        "Avoiding sensitive transactions on untrusted networks",
        "Disabling all security",
        "Opening unknown attachments"
      ],
      correct: 1,
      explanation: "Avoid sensitive activity on untrusted public networks."
    },

    {
      question: "What is a backup?",
      answers: [
        "A copy of important data",
        "A type of virus",
        "A suspicious email",
        "A social media account"
      ],
      correct: 0,
      explanation: "Backups help recover data if original files are lost."
    }

  ];


  const quizArea = document.getElementById("quizArea");

  if (quizArea) {

    let currentQuestion = 0;
    let score = 0;
    let timeLeft = 60;
    let timerInterval = null;
    let answered = false;

    const questionElement = document.getElementById("question");
    const answersElement = document.getElementById("answers");
    const questionCount = document.getElementById("questionCount");
    const timerElement = document.getElementById("timer");
    const progressBar = document.getElementById("progressBar");
    const feedback = document.getElementById("feedback");
    const nextBtn = document.getElementById("nextBtn");

    function startTimer() {

      clearInterval(timerInterval);

      timeLeft = 60;

      if (timerElement) {
        timerElement.textContent = timeLeft;
      }

      timerInterval = setInterval(function () {

        timeLeft--;

        if (timerElement) {
          timerElement.textContent = timeLeft;
        }

        if (timeLeft <= 0) {

          clearInterval(timerInterval);

          if (!answered) {

            answered = true;

            feedback.textContent =
              "Time is up! " +
              questions[currentQuestion].explanation;

            document.querySelectorAll(".answer-option").forEach(function (btn) {

              btn.disabled = true;

              if (
                Number(btn.dataset.index) ===
                questions[currentQuestion].correct
              ) {
                btn.classList.add("correct");
              }

            });

            nextBtn.disabled = false;

          }

        }

      }, 1000);

    }


    function loadQuestion() {

      answered = false;

      const q = questions[currentQuestion];

      questionElement.textContent = q.question;

      questionCount.textContent =
        `Question ${currentQuestion + 1} of ${questions.length}`;

      progressBar.style.width =
        `${((currentQuestion + 1) / questions.length) * 100}%`;

      answersElement.innerHTML = "";

      feedback.textContent = "";

      nextBtn.disabled = true;

      q.answers.forEach(function (answer, index) {

        const button = document.createElement("button");

        button.className = "answer-option";
        button.textContent = answer;
        button.dataset.index = index;

        button.addEventListener("click", function () {
          selectAnswer(index);
        });

        answersElement.appendChild(button);

      });

      startTimer();

    }


    function selectAnswer(index) {

      if (answered) return;

      answered = true;

      clearInterval(timerInterval);

      const q = questions[currentQuestion];

      if (index === q.correct) {

        score++;

        feedback.textContent =
          "✓ Correct! " + q.explanation;

      } else {

        feedback.textContent =
          "✕ Incorrect. " + q.explanation;

      }

      document.querySelectorAll(".answer-option").forEach(function (btn) {

        btn.disabled = true;

        const selected = Number(btn.dataset.index);

        if (selected === q.correct) {

          btn.classList.add("correct");

        } else if (selected === index) {

          btn.classList.add("wrong");

        }

      });

      nextBtn.disabled = false;

    }


    function showResult() {

      clearInterval(timerInterval);

      quizArea.hidden = true;

      const result = document.getElementById("quizResult");

      result.hidden = false;

      const percentage = Math.round(
        (score / questions.length) * 100
      );

      document.getElementById("finalScore").textContent =
        `${score} / ${questions.length} (${percentage}%)`;

      let message =
        "Keep learning and improve your cyber security knowledge!";

      if (percentage >= 80) {

        message =
          "Excellent! You are a cyber security star! 🏆";

      } else if (percentage >= 50) {

        message =
          "Good effort! Keep improving your knowledge. 👍";

      }

      document.getElementById("resultMessage").textContent = message;

      try {

        const history = JSON.parse(
          localStorage.getItem("quizHistory") || "[]"
        );

        history.push({
          score: score,
          total: questions.length,
          percentage: percentage,
          date: new Date().toLocaleDateString()
        });

        localStorage.setItem(
          "quizHistory",
          JSON.stringify(history)
        );

      } catch (error) {

        console.error("Quiz history could not be saved:", error);

      }

    }


    nextBtn.addEventListener("click", function () {

      if (!answered) return;

      currentQuestion++;

      if (currentQuestion < questions.length) {

        loadQuestion();

      } else {

        showResult();

      }

    });


    document.getElementById("restartBtn")?.addEventListener("click", function () {

      currentQuestion = 0;
      score = 0;

      document.getElementById("quizResult").hidden = true;

      quizArea.hidden = false;

      loadQuestion();

    });


    loadQuestion();

  }

});
