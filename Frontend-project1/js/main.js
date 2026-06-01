const pageFile = location.pathname.split('/').pop() || 'index.html';
const themeToggle = document.getElementById('theme-toggle');
const scrollTopButton = document.getElementById('scroll-top');
const navLinks = document.querySelectorAll('.nav-list a');

const pageData = {
  'html.html': {
    name: 'HTML',
    icon: '🌐',
    quiz: [
      {
        question: 'What does HTML stand for?',
        choices: ['HyperText Markup Language', 'HighTone Media Language', 'Home Tool Markup Listing'],
        answer: 0,
      },
      {
        question: 'Which element defines the main navigation of a page?',
        choices: ['<main>', '<nav>', '<section>'],
        answer: 1,
      },
      {
        question: 'Which attribute is required for an image element?',
        choices: ['src', 'href', 'alt'],
        answer: 0,
      },
    ],
  },
  'css.html': {
    name: 'CSS',
    icon: '🎨',
    quiz: [
      {
        question: 'Which CSS property controls spacing between lines?',
        choices: ['line-height', 'letter-spacing', 'margin'],
        answer: 0,
      },
      {
        question: 'What does the flex property do?',
        choices: ['Defines flexible items inside a container', 'Sets font style', 'Changes background opacity'],
        answer: 0,
      },
      {
        question: 'Which pseudo-class applies when hovering?',
        choices: [':active', ':hover', ':focus'],
        answer: 1,
      },
    ],
  },
  'javascript.html': {
    name: 'JavaScript',
    icon: '⚡',
    quiz: [
      {
        question: 'Which keyword defines a constant value?',
        choices: ['let', 'var', 'const'],
        answer: 2,
      },
      {
        question: 'How do you select an element by id?',
        choices: ['querySelector(".id")', 'getElementById("id")', 'getElementsByClassName("id")'],
        answer: 1,
      },
      {
        question: 'What is a promise used for?',
        choices: ['Declaring variables', 'Handling asynchronous operations', 'Styling elements'],
        answer: 1,
      },
    ],
  },
  'python.html': {
    name: 'Python',
    icon: '🐍',
    quiz: [
      {
        question: 'Which symbol starts a comment in Python?',
        choices: ['//', '#', '/*'],
        answer: 1,
      },
      {
        question: 'What is the result of len([1, 2, 3])?',
        choices: ['2', '3', '4'],
        answer: 1,
      },
      {
        question: 'Which flow control statement loops over items?',
        choices: ['for', 'if', 'switch'],
        answer: 0,
      },
    ],
  },
  'git.html': {
    name: 'Git',
    icon: '🔧',
    quiz: [
      {
        question: 'Which command shows commit history?',
        choices: ['git log', 'git status', 'git branch'],
        answer: 0,
      },
      {
        question: 'How do you create a new branch?',
        choices: ['git checkout -b branch', 'git commit -m branch', 'git push origin branch'],
        answer: 0,
      },
      {
        question: 'What command stages files for commit?',
        choices: ['git add', 'git merge', 'git reset'],
        answer: 0,
      },
    ],
  },
};

function setTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem('theme', theme);
  if (themeToggle) {
    themeToggle.textContent = theme === 'dark' ? '☀️' : '🌙';
  }
}

function initializeTheme() {
  const savedTheme = localStorage.getItem('theme');
  const initialTheme = savedTheme || 'dark';
  setTheme(initialTheme);
}

function toggleTheme() {
  const currentTheme = document.documentElement.getAttribute('data-theme');
  setTheme(currentTheme === 'dark' ? 'light' : 'dark');
}

function highlightNavigation() {
  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href === pageFile || (href === 'index.html' && pageFile === '')) {
      link.classList.add('active');
    } else if (href === pageFile) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
}

function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', event => {
      event.preventDefault();
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
}

function initScrollTopButton() {
  if (!scrollTopButton) return;
  window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
      scrollTopButton.classList.add('visible');
    } else {
      scrollTopButton.classList.remove('visible');
    }
  });
  scrollTopButton.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

function renderQuiz() {
  const skill = pageData[pageFile];
  if (!skill) return;
  const quizContainer = document.getElementById('quiz-container');
  const submitButton = document.getElementById('submit-quiz');
  if (!quizContainer || !submitButton) return;
  quizContainer.innerHTML = skill.quiz
    .map((item, index) => {
      return `
        <div class="quiz-card">
          <h3>Question ${index + 1}</h3>
          <p>${item.question}</p>
          <div class="quiz-options">
            ${item.choices
              .map(
                (choice, choiceIndex) => `
                  <label>
                    <input type="radio" name="question-${index}" value="${choiceIndex}" />
                    ${choice}
                  </label>
                `
              )
              .join('')}
          </div>
        </div>
      `;
    })
    .join('');

  submitButton.addEventListener('click', event => {
    event.preventDefault();
    const answers = skill.quiz.map((item, index) => {
      const checked = document.querySelector(
        `input[name="question-${index}"]:checked`
      );
      return checked ? Number(checked.value) : -1;
    });
    let score = 0;
    answers.forEach((answer, index) => {
      if (answer === skill.quiz[index].answer) score += 1;
    });
    const resultContainer = document.getElementById('quiz-result');
    if (!resultContainer) return;
    const percentage = Math.round((score / skill.quiz.length) * 100);
    const feedback =
      percentage === 100
        ? 'Excellent work! You have a strong foundation.'
        : percentage >= 66
        ? 'Great job! A little more practice and you will master this skill.'
        : 'Keep learning — focus on the fundamentals and review the concepts.';
    resultContainer.innerHTML = `
      <div class="quiz-result">
        <strong>Score:</strong> ${score} / ${skill.quiz.length} (${percentage}%)
        <p>${feedback}</p>
      </div>
    `;
    resultContainer.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
}

function animateProgressBars(entries) {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const bars = entry.target.querySelectorAll('.progress-bar-fill');
    bars.forEach(bar => {
      const targetWidth = bar.dataset.target;
      bar.style.width = targetWidth;
    });
    observer.unobserve(entry.target);
  });
}

const observer = new IntersectionObserver(animateProgressBars, {
  threshold: 0.35,
});

function prepareProgressSections() {
  document.querySelectorAll('.progress-section').forEach(section => {
    observer.observe(section);
  });
}

function initNavToggle() {
  const menuToggle = document.getElementById('menu-toggle');
  const navList = document.getElementById('nav-list');
  if (!menuToggle || !navList) return;
  menuToggle.addEventListener('click', () => {
    const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', `${!expanded}`);
    navList.classList.toggle('open');
  });
}

function initPage() {
  initializeTheme();
  if (themeToggle) {
    themeToggle.addEventListener('click', toggleTheme);
  }
  highlightNavigation();
  initSmoothScroll();
  initScrollTopButton();
  initNavToggle();
  renderQuiz();
  prepareProgressSections();
}

document.addEventListener('DOMContentLoaded', initPage);
