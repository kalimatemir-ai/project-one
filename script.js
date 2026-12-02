const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.textContent = isOpen ? "✕" : "☰";
});

mainNav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});

const questions = [
  {
    question: "Журналистиканың басты міндеттерінің бірі қандай?",
    answers: ["Тек көңіл көтеру", "Қоғамға сенімді ақпарат жеткізу", "Жарнама сату", "Ойын ұйымдастыру"],
    correct: 1,
    note: "Журналистика қоғамға маңызды, тексерілген ақпарат ұсынуға бағытталған."
  },
  {
    question: "Оқиға орнынан дайындалатын журналистік жанр қалай аталады?",
    answers: ["Репортаж", "Рецензия", "Ертегі", "Өлең"],
    correct: 0,
    note: "Репортаж оқиға орнындағы көрініс пен куәгерлер пікірін жеткізеді."
  },
  {
    question: "Жарияламас бұрын ақпаратпен не істеу керек?",
    answers: ["Бірден тарату", "Тек тақырыбын өзгерту", "Дереккөздер арқылы тексеру", "Достарға жіберу"],
    correct: 2,
    note: "Ақпаратты бірнеше сенімді дереккөзбен салыстырып тексеру қажет."
  },
  {
    question: "Фотожурналистика нені пайдаланады?",
    answers: ["Тек музыканы", "Құжатсыз пікірді", "Фотосуреттерді", "Математикалық формулаларды"],
    correct: 2,
    note: "Фотожурналистика оқиға мен адам тарихын деректі фотосурет арқылы баяндайды."
  },
  {
    question: "Журналистің маңызды кәсіби қасиеті қайсы?",
    answers: ["Жалған ақпарат тарату", "Жауапкершілік пен әділдік", "Деректі жасыру", "Бір пікірді ғана тыңдау"],
    correct: 1,
    note: "Жауапкершілік, әділдік және дәлдік — сапалы журналистиканың негізі."
  }
];

let currentQuestion = 0;
let score = 0;
let answered = false;

const questionCounter = document.getElementById("questionCounter");
const progressBar = document.getElementById("progressBar");
const questionText = document.getElementById("questionText");
const answersBox = document.getElementById("answers");
const feedback = document.getElementById("feedback");
const nextButton = document.getElementById("nextQuestion");
const quizResult = document.getElementById("quizResult");

function renderQuestion() {
  const item = questions[currentQuestion];
  answered = false;
  questionCounter.textContent = `${currentQuestion + 1} / ${questions.length}`;
  progressBar.style.width = `${(currentQuestion / questions.length) * 100}%`;
  questionText.textContent = item.question;
  feedback.textContent = "Дұрыс жауапты таңда.";
  nextButton.disabled = true;
  nextButton.textContent = currentQuestion === questions.length - 1 ? "Нәтижені көру →" : "Келесі сұрақ →";
  answersBox.innerHTML = "";

  item.answers.forEach((answer, index) => {
    const button = document.createElement("button");
    button.className = "answer";
    button.type = "button";
    button.textContent = `${String.fromCharCode(65 + index)}. ${answer}`;
    button.addEventListener("click", () => selectAnswer(index));
    answersBox.appendChild(button);
  });
}

function selectAnswer(index) {
  if (answered) return;
  answered = true;
  const item = questions[currentQuestion];
  const buttons = [...answersBox.querySelectorAll(".answer")];
  buttons.forEach(button => button.disabled = true);
  buttons[item.correct].classList.add("correct");

  if (index === item.correct) {
    score++;
    feedback.textContent = "Дұрыс! " + item.note;
  } else {
    buttons[index].classList.add("wrong");
    feedback.textContent = "Бұл жолы дұрыс емес. " + item.note;
  }
  nextButton.disabled = false;
}

function showResult() {
  questionText.hidden = true;
  answersBox.hidden = true;
  document.querySelector(".quiz-bottom").hidden = true;
  document.querySelector(".quiz-top").hidden = true;
  const percent = Math.round((score / questions.length) * 100);
  let message = score >= 4 ? "Тамаша нәтиже! Сен журналистика негіздерін жақсы білесің." :
                score >= 2 ? "Жақсы талпыныс! Тағы біраз оқып, біліміңді толықтыр." :
                "Қайта оқып көр! Журналистика әлемінде әлі талай қызық бар.";
  quizResult.hidden = false;
  quizResult.innerHTML = `<strong>${score}/${questions.length}</strong><h3>Тест аяқталды!</h3><p>${message}</p><button class="button button-primary" id="restartQuiz">Қайта өту ↻</button>`;
  progressBar.style.width = "100%";
  document.getElementById("restartQuiz").addEventListener("click", restartQuiz);
}

function restartQuiz() {
  currentQuestion = 0;
  score = 0;
  questionText.hidden = false;
  answersBox.hidden = false;
  document.querySelector(".quiz-bottom").hidden = false;
  document.querySelector(".quiz-top").hidden = false;
  quizResult.hidden = true;
  renderQuestion();
}

nextButton.addEventListener("click", () => {
  if (!answered) return;
  if (currentQuestion < questions.length - 1) {
    currentQuestion++;
    renderQuestion();
  } else {
    showResult();
  }
});

renderQuestion();
