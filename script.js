const characters = {
  simorgh: {
    name: "سیمرغ",
    image: "images/simorgh.png",
    tagline: "نماد خرد، دانایی و راهنمایی",
    description: "تو شخصیتی عمیق، آگاه و حمایتگری داری. معمولاً قبل از تصمیم‌گیری به جوانب مختلف فکر می‌کنی و دوست داری به اطرافیانت کمک کنی مسیر خودشان را پیدا کنند. آرامش و خرد از ویژگی‌های برجسته تو هستند.",
    traits: ["خردمند", "صبور", "حمایتگر", "آگاه", "دوراندیش"]
  },
  rakhsh: {
    name: "رخش",
    image: "images/rakhsh.png",
    tagline: "نماد وفاداری، شجاعت و استواری",
    description: "تو قابل اعتماد و بااراده‌ای. وقتی به کسی یا چیزی اهمیت می‌دهی، پای آن می‌ایستی. در موقعیت‌های سخت تلاش می‌کنی قوی بمانی و برای رسیدن به هدفت از تلاش دست نمی‌کشی.",
    traits: ["وفادار", "شجاع", "پرانرژی", "استوار", "قابل اعتماد"]
  },
  div: {
    name: "دیو",
    image: "images/div.png",
    tagline: "نماد قدرت، استقلال و سرکشی",
    description: "تو شخصیتی مستقل و نترس داری. دوست نداری همیشه طبق انتظار دیگران رفتار کنی و ترجیح می‌دهی راه خودت را پیدا کنی. انرژی زیادی داری و از به چالش کشیدن محدودیت‌ها نمی‌ترسی.",
    traits: ["مستقل", "جسور", "قدرتمند", "مصمم", "غیرقابل پیش‌بینی"]
  },
  homa: {
    name: "هما",
    image: "images/homa.png",
    tagline: "نماد امید، خوش‌اقبالی و بزرگواری",
    description: "تو نگاهی امیدوارانه به زندگی داری و می‌توانی در روزهای سخت هم جنبه‌های روشن ماجرا را ببینی. برای مهربانی و آرامش ارزش قائلی و دوست داری اطرافیانت هم احساس خوبی داشته باشند.",
    traits: ["امیدوار", "مهربان", "بزرگوار", "خوش‌بین", "آرام"]
  },
  pari: {
    name: "پری",
    image: "images/pari.png",
    tagline: "نماد خیال، زیبایی و خلاقیت",
    description: "تو ذهنی خیال‌پرداز و خلاق داری. جزئیات کوچک را می‌بینی و از هنر، زیبایی و تجربه‌های تازه لذت می‌بری. احساسات و تخیلت بخش مهمی از دنیای درونی تو هستند.",
    traits: ["خلاق", "خیال‌پرداز", "ظریف‌بین", "هنردوست", "احساساتی"]
  },
  phoenix: {
    name: "ققنوس",
    image: "images/phoenix.png",
    tagline: "نماد دگرگونی، امید و دوباره برخاستن",
    description: "تو توانایی شروع دوباره و سازگار شدن با تغییرات را در خودت داری. حتی وقتی مسیر دشوار می‌شود، به آینده فکر می‌کنی و برای ساختن نسخه تازه‌ای از خودت انگیزه پیدا می‌کنی.",
    traits: ["تاب‌آور", "مصمم", "امیدوار", "پرتلاش", "تغییرپذیر"]
  }
};

// در هر سؤال شش انتخاب وجود دارد؛ هر انتخاب به یکی از شش اسطوره امتیاز می‌دهد.
const questions = [
  {
    text: "وقتی با یک چالش بزرگ روبه‌رو می‌شی، اولین واکنشت چیه؟",
    answers: [
      ["اول خوب فکر می‌کنم و راه درست رو پیدا می‌کنم.", "simorgh"],
      ["با شجاعت وارد عمل می‌شم.", "rakhsh"],
      ["مستقیم باهاش روبه‌رو می‌شم و عقب نمی‌کشم.", "div"],
      ["سعی می‌کنم امیدم رو حفظ کنم.", "homa"],
      ["از زاویه‌ای متفاوت به مسئله نگاه می‌کنم.", "pari"],
      ["خودم رو با شرایط تازه وفق می‌دم و دوباره شروع می‌کنم.", "phoenix"]
    ]
  },
  {
    text: "کدوم ویژگی برات از همه مهم‌تره؟",
    answers: [
      ["دانایی و خرد", "simorgh"],
      ["وفاداری و تعهد", "rakhsh"],
      ["آزادی و استقلال", "div"],
      ["مهربانی و امید", "homa"],
      ["خلاقیت و تخیل", "pari"],
      ["قدرت شروع دوباره", "phoenix"]
    ]
  },
  {
    text: "دوست داری دیگران تو رو با چه چیزی به یاد بیارن؟",
    answers: [
      ["با راهنمایی‌ها و حرف‌های عاقلانه‌ام", "simorgh"],
      ["با اینکه همیشه می‌شه روم حساب کرد", "rakhsh"],
      ["با اینکه هیچ‌وقت شبیه بقیه نبودم", "div"],
      ["با انرژی مثبت و مهربونی‌ام", "homa"],
      ["با ایده‌ها و دنیای متفاوت ذهنم", "pari"],
      ["با اینکه بعد از هر تغییر قوی‌تر شدم", "phoenix"]
    ]
  },
  {
    text: "اگر می‌تونستی یک قدرت ویژه داشته باشی، کدوم رو انتخاب می‌کردی؟",
    answers: [
      ["دیدن حقیقت پشت اتفاقات", "simorgh"],
      ["قدرت و سرعت بی‌نظیر", "rakhsh"],
      ["قدرتی که هیچ مانعی جلوم نباشه", "div"],
      ["پخش کردن امید و خوش‌شانسی", "homa"],
      ["ساختن دنیاهای خیالی", "pari"],
      ["توانایی تولد دوباره و تغییر شکل", "phoenix"]
]
  },
  {
    text: "در یک گروه معمولاً چه نقشی داری؟",
    answers: [
      ["کسی که به بقیه مشورت می‌ده", "simorgh"],
      ["کسی که پشت بقیه می‌ایسته", "rakhsh"],
      ["کسی که مسیر خودش رو می‌ره", "div"],
      ["کسی که جو گروه رو بهتر می‌کنه", "homa"],
      ["کسی که ایده‌های تازه می‌ده", "pari"],
      ["کسی که در شرایط جدید خودش رو پیدا می‌کنه", "phoenix"]
    ]
  },
  {
    text: "کدوم فضا بیشتر به دنیای تو شبیهه؟",
    answers: [
      ["کتابخانه‌ای آرام در دل کوهستان", "simorgh"],
      ["دشت‌های باز و مسیرهای پرماجرا", "rakhsh"],
      ["قلعه‌ای اسرارآمیز و دور از دسترس", "div"],
      ["باغی روشن و پر از شکوفه", "homa"],
      ["جنگلی جادویی و پر از نورهای رنگی", "pari"],
      ["آسمانی پر از نور و شعله‌های طلایی", "phoenix"]
    ]
  },
  {
    text: "وقتی یکی از نزدیکانت به کمک نیاز داره، چه کار می‌کنی؟",
    answers: [
      ["با دقت گوش می‌دم و راهنمایی می‌کنم.", "simorgh"],
      ["تا جایی که بتونم کنارش می‌مونم.", "rakhsh"],
      ["کمکش می‌کنم روی پای خودش بایسته.", "div"],
      ["بهش امید و دلگرمی می‌دم.", "homa"],
      ["سعی می‌کنم با یک راه خلاقانه خوشحالش کنم.", "pari"],
      ["بهش یادآوری می‌کنم که می‌تونه دوباره شروع کنه.", "phoenix"]
    ]
  },
  {
    text: "کدوم جمله رو بیشتر دوست داری؟",
    answers: [
      ["خرد، چراغ راه انسان است.", "simorgh"],
      ["وفاداری در روزهای سخت معنا پیدا می‌کند.", "rakhsh"],
      ["برای متفاوت بودن اجازه نمی‌گیرم.", "div"],
      ["همیشه می‌توان نوری پیدا کرد.", "homa"],
      ["خیال، آغاز هر آفرینش است.", "pari"],
      ["پایان هر فصل می‌تواند آغاز فصل تازه‌ای باشد.", "phoenix"]
    ]
  },
  {
    text: "اگر قرار بود سفری طولانی بری، چه چیزی رو با خودت می‌بردی؟",
    answers: [
      ["یک کتاب پر از دانستنی", "simorgh"],
      ["یک همراه قابل اعتماد", "rakhsh"],
      ["نقشه‌ای برای کشف مسیرهای ناشناخته", "div"],
      ["امید به اتفاق‌های خوب", "homa"],
      ["دفتر طراحی و خیال‌پردازی", "pari"],
      ["انگیزه‌ای برای تجربه دوباره", "phoenix"]
    ]
  },
  {
    text: "کدوم عنصر بیشتر به حال‌وهوات نزدیکه؟",
    answers: [
      ["آسمان و باد", "simorgh"],
      ["خاک و زمین", "rakhsh"],
      ["سنگ و کوه", "div"],
      ["نور و آفتاب", "homa"],
      ["آب و نسیم", "pari"],
      ["آتش و شعله", "phoenix"]
    ]
  },
  {
    text: "وقتی برنامه‌هات طبق انتظار پیش نمی‌رن، چه می‌کنی؟",
    answers: [
      ["دوباره شرایط رو بررسی می‌کنم.", "simorgh"],
      ["با پشتکار ادامه می‌دم.", "rakhsh"],
      ["یک راه کاملاً متفاوت انتخاب می‌کنم.", "div"],
      ["آرامشم رو حفظ می‌کنم و امیدوار می‌مونم.", "homa"],
      ["از فرصت پیش‌اومده ایده تازه می‌سازم.", "pari"],
      ["از نو برنامه‌ریزی می‌کنم.", "phoenix"]
    ]
  },
  {
    text: "کدوم هدیه بیشتر خوشحالت می‌کنه؟",
    answers: [
      ["کتابی پر از راز و دانایی", "simorgh"],
      ["چیزی باارزش که نشونه وفاداری باشه", "rakhsh"],
      ["وسیله‌ای خاص و متفاوت", "div"],
      ["گل و هدیه‌ای پر از محبت", "homa"],
      ["یک اثر هنری دست‌ساز", "pari"],
      ["چیزی که شروع یک تجربه تازه باشه", "phoenix"]
    ]
  },
  {
    text: "در یک داستان افسانه‌ای دوست داری چه نقشی داشته باشی؟",
    answers: [
      ["راهنمای دانا و رازآگاه", "simorgh"],
      ["همراه قهرمان و پشتیبانش", "rakhsh"],
      ["شخصیتی قدرتمند و مرموز", "div"],
      ["نگهبان امید و خوش‌اقبالی", "homa"],
      ["موجودی جادویی و خیال‌انگیز", "pari"],
      ["پرنده‌ای که دوباره از خاکستر برمی‌خیزد", "phoenix"]
    ]
  },
  {
    text: "وقتی به آینده فکر می‌کنی، بیشتر دنبال چی هستی؟",
    answers: [
      ["شناخت بیشتر خودم و جهان", "simorgh"],
      ["ساختن زندگی‌ای محکم و قابل اعتماد", "rakhsh"],
      ["آزادی برای انتخاب مسیر خودم", "div"],
      ["آرامش و اتفاق‌های خوب", "homa"],
      ["فرصت برای خلق چیزهای تازه", "pari"],
      ["تغییر و تجربه فصل‌های جدید", "phoenix"]
    ]
  },
  {
    text: "در پایان این سفر، دوست داری کدوم حس همراهت باشه؟",
    answers: [
      ["حس دانایی و آرامش", "simorgh"],
      ["حس قدرت و اطمینان", "rakhsh"],
      ["حس آزادی و جسارت", "div"],
      ["حس امید و روشنایی", "homa"],
      ["حس شگفتی و خیال", "pari"],
      ["حس تازگی و شروعی دوباره", "phoenix"]
    ]
  }
];
const screens = {
  home: document.getElementById("home-screen"),
  quiz: document.getElementById("quiz-screen"),
  result: document.getElementById("result-screen")
};

const startButton = document.getElementById("start-button");
const questionCounter = document.getElementById("question-counter");
const progressPercent = document.getElementById("progress-percent");
const progressBar = document.getElementById("progress-bar");
const questionText = document.getElementById("question-text");
const answersContainer = document.getElementById("answers-container");
const backButton = document.getElementById("back-button");

let currentQuestion = 0;
let selectedAnswers = [];
let finalCharacter = null;

function showScreen(screenName) {
  Object.values(screens).forEach(screen => {
    screen.classList.remove("active");
  });

  screens[screenName].classList.add("active");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function startQuiz() {
  currentQuestion = 0;
  selectedAnswers = [];
  renderQuestion();
  showScreen("quiz");
}

function renderQuestion() {
  const question = questions[currentQuestion];
  const number = currentQuestion + 1;
  const percent = Math.round((number / questions.length) * 100);

  questionCounter.textContent = سؤال ${number} از ${questions.length};
  progressPercent.textContent = ${percent}٪;
  progressBar.style.width = ${percent}%;
  questionText.textContent = question.text;

  answersContainer.innerHTML = "";

  question.answers.forEach(([answerText, characterId]) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "answer-option";
    button.textContent = answerText;

    button.addEventListener("click", () => {
      selectedAnswers[currentQuestion] = characterId;

      if (currentQuestion < questions.length - 1) {
        currentQuestion++;
        renderQuestion();
      } else {
        showResult();
      }
    });

    answersContainer.appendChild(button);
  });

  backButton.disabled = currentQuestion === 0;
}

function goBack() {
  if (currentQuestion === 0) return;

  currentQuestion--;
  renderQuestion();
}

function calculateScores() {
  const scores = {
    simorgh: 0,
    rakhsh: 0,
    div: 0,
    homa: 0,
    pari: 0,
    phoenix: 0
  };

  selectedAnswers.forEach(characterId => {
    if (scores[characterId] !== undefined) {
      scores[characterId]++;
    }
  });

  return scores;
}

function showResult() {
  const scores = calculateScores();
  const maxScore = Math.max(...Object.values(scores));

  // اگر چند شخصیت امتیاز برابر داشته باشند، یکی از آن‌ها انتخاب می‌شود.
  const winners = Object.keys(scores).filter(
    id => scores[id] === maxScore
  );

  finalCharacter = winners[
    Math.floor(Math.random() * winners.length)
  ];

  const character = characters[finalCharacter];

  const image = document.getElementById("result-image");
  const imageWrap = document.querySelector(".result-image-wrap");

  image.style.display = "block";
  imageWrap.classList.remove("image-missing");
  imageWrap.querySelector(".image-fallback")?.remove();

  image.src = character.image;
  image.alt = تصویر ${character.name};

  image.onerror = function () {
    this.style.display = "none";

    if (!imageWrap.querySelector(".image-fallback")) {
      const fallback = document.createElement("span");
      fallback.className = "image-fallback";
      fallback.textContent = "✦";
      imageWrap.appendChild(fallback);
    }
  };

  document.getElementById("result-name").textContent = character.name;
  document.getElementById("result-tagline").textContent = character.tagline;
  document.getElementById("result-description").textContent = character.description;

  const traitsContainer = document.getElementById("result-traits");
  traitsContainer.innerHTML = "";

  character.traits.forEach(trait => {
    const pill = document.createElement("span");
    pill.className = "trait-pill";
    pill.textContent = trait;
    traitsContainer.appendChild(pill);
  });
const scoresContainer = document.getElementById("scores-container");
  scoresContainer.innerHTML = "";

  Object.entries(scores)
    .sort((a, b) => b[1] - a[1])
    .forEach(([id, score]) => {
      const percentage = Math.round((score / questions.length) * 100);

      const row = document.createElement("div");
      row.className = "score-row";

      const label = document.createElement("div");
      label.className = "score-label";

      const name = document.createElement("span");
      name.textContent = characters[id].name;

      const value = document.createElement("strong");
      value.textContent = ${percentage}٪;

      label.append(name, value);

      const track = document.createElement("div");
      track.className = "score-track";

      const fill = document.createElement("div");
      fill.className = "score-fill";
      fill.style.width = ${percentage}%;

      track.appendChild(fill);
      row.append(label, track);
      scoresContainer.appendChild(row);
    });

  document.getElementById("share-feedback").textContent = "";
  showScreen("result");
}

async function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text);
    return;
  }

  const temporaryInput = document.createElement("textarea");
  temporaryInput.value = text;
  temporaryInput.style.position = "fixed";
  temporaryInput.style.opacity = "0";

  document.body.appendChild(temporaryInput);
  temporaryInput.select();

  const successful = document.execCommand("copy");
  temporaryInput.remove();

  if (!successful) {
    throw new Error("Copy failed");
  }
}

async function copyQuizLink() {
  const feedback = document.getElementById("share-feedback");

  try {
    await copyText(window.location.href);
    feedback.textContent = "لینک آزمون کپی شد! می‌تونی برای دوستات بفرستی.";
  } catch {
    feedback.textContent = "کپی خودکار انجام نشد. لینک بالای مرورگر رو کپی کن.";
  }
}

async function shareResult() {
  const feedback = document.getElementById("share-feedback");

  if (!finalCharacter) return;

  const character = characters[finalCharacter];
  const text = من در آزمون «تو کدوم اسطوره‌ای؟» به ${character.name} رسیدم! تو هم امتحان کن و ببین کدوم اسطوره‌ای.;

  if (navigator.share) {
    try {
      await navigator.share({
        title: "تو کدوم اسطوره‌ای؟",
        text,
        url: window.location.href
      });
      feedback.textContent = "نتیجه‌ات آماده اشتراک‌گذاری شد.";
      return;
    } catch (error) {
      if (error.name === "AbortError") return;
    }
  }

  try {
    await copyText(${text}\n${window.location.href});
    feedback.textContent = "متن نتیجه و لینک آزمون کپی شد!";
  } catch {
    feedback.textContent = "اشتراک‌گذاری در این مرورگر در دسترس نیست.";
  }
}

function restartQuiz() {
  currentQuestion = 0;
  selectedAnswers = [];
  finalCharacter = null;
  showScreen("home");
}

startButton.addEventListener("click", startQuiz);
backButton.addEventListener("click", goBack);

document.getElementById("restart-button")
  .addEventListener("click", restartQuiz);

document.getElementById("copy-link-button")
  .addEventListener("click", copyQuizLink);

document.getElementById("share-result-button")
  .addEventListener("click", shareResult);

// سال جاری به صورت خودکار نمایش داده می‌شود.
document.getElementById("current-year").textContent =
  new Date().getFullYear();

// لینک پایین سایت به آدرس فعلی آزمون اشاره می‌کند.
document.getElementById("footer-quiz-link").href =
  window.location.href;
