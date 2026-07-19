const quizSets = {
  html: [
    { question: 'What does HTML stand for?', options: ['Hyperlinks and Text Markup Language', 'Home Tool Markup Language', 'Hyper Text Markup Language', 'Hyperlinking Text Mark Language'], answer: 2 },
    { question: 'Which tag is used for the largest heading?', options: ['<head>', '<h1>', '<heading>', '<h6>'], answer: 1 },
    { question: 'How do you create a hyperlink in HTML?', options: ['<a href="url">link</a>', '<link src="url">link</link>', '<hyperlink url="url">link</hyperlink>', '<a>url</a>'], answer: 0 },
    { question: 'Which element is used to represent an image?', options: ['<img>', '<image>', '<src>', '<picture>'], answer: 0 },
    { question: 'What attribute is required for <img>?', options: ['href', 'src', 'alt', 'title'], answer: 1 },
    { question: 'Which tag defines a paragraph?', options: ['<p>', '<para>', '<text>', '<paragraph>'], answer: 0 },
    { question: 'How do you add a comment in HTML?', options: ['<!-- Comment -->', '// Comment', '/* Comment */', '<comment>Comment</comment>'], answer: 0 },
    { question: 'Which tag is used to create an unordered list?', options: ['<ol>', '<ul>', '<li>', '<list>'], answer: 1 },
    { question: 'Which attribute is used to add inline CSS?', options: ['style', 'class', 'id', 'css'], answer: 0 },
    { question: 'Which tag is used to make text bold?', options: ['<strong>', '<b>', '<bold>', 'Both A and B'], answer: 3 },
    { question: 'Which tag is used to create a table row?', options: ['<tr>', '<td>', '<th>', '<table>'], answer: 0 },
    { question: 'What does the <title> tag define?', options: ['The page heading', 'The browser title bar text', 'A paragraph title', 'A section title'], answer: 1 },
    { question: 'Which tag is used for a line break?', options: ['<break>', '<lb>', '<br>', '<newline>'], answer: 2 },
    { question: 'Which tag defines the HTML document type?', options: ['<doctype html>', '<document>', '<html>', '<!DOCTYPE html>'], answer: 3 },
    { question: 'Which element is used to group input controls?', options: ['<fieldset>', '<group>', '<div>', '<form>'], answer: 0 },
    { question: 'What is the correct HTML element for playing video files?', options: ['<movie>', '<media>', '<video>', '<film>'], answer: 2 },
    { question: 'Which tag is used to create a drop-down list?', options: ['<select>', '<dropdown>', '<list>', '<option>'], answer: 0 },
    { question: 'Which element is used for an ordered list?', options: ['<ol>', '<ul>', '<list>', '<order>'], answer: 0 },
    { question: 'How do you create a checkbox in HTML?', options: ['<input type="checkbox">', '<checkbox>', '<input checkbox>', '<check>'], answer: 0 },
    { question: 'Which tag is used to define a table header cell?', options: ['<td>', '<th>', '<tr>', '<tablehead>'], answer: 1 },
    { question: 'How do you create a text input field?', options: ['<input type="text">', '<textfield>', '<textinput>', '<input text>'], answer: 0 },
    { question: 'Which attribute specifies an alternate text for an image?', options: ['alt', 'title', 'src', 'text'], answer: 0 },
    { question: 'Which HTML element is used to define important text?', options: ['<strong>', '<b>', '<important>', '<em>'], answer: 0 },
    { question: 'How do you specify a footer in HTML?', options: ['<footer>', '<foot>', '<bottom>', '<section>'], answer: 0 },
    { question: 'Which tag is used to define a navigation section?', options: ['<nav>', '<menu>', '<navigate>', '<section>'], answer: 0 },
    { question: 'What element contains metadata about the document?', options: ['<meta>', '<body>', '<head>', '<header>'], answer: 2 },
    { question: 'Which attribute is used to specify the language of the page?', options: ['lang', 'type', 'charset', 'language'], answer: 0 },
    { question: 'What is the correct element for playing audio?', options: ['<sound>', '<music>', '<audio>', '<voice>'], answer: 2 },
    { question: 'Which tag is used for a multi-line text input?', options: ['<textarea>', '<input multiline>', '<textinput>', '<multitext>'], answer: 0 },
    { question: 'Which HTML element is used to define a section in a document?', options: ['<section>', '<div>', '<article>', '<aside>'], answer: 0 }
  ],
  css: [
    { question: 'Which CSS property controls the text color?', options: ['font-color', 'color', 'text-color', 'foreground'], answer: 1 },
    { question: 'How do you select an element with id "header"?', options: ['.header', '#header', 'header', '*header'], answer: 1 },
    { question: 'Which property adds space inside an element?', options: ['margin', 'padding', 'border', 'spacing'], answer: 1 },
    { question: 'How do you make text bold in CSS?', options: ['font-weight: bold;', 'text-weight: bold;', 'font-style: bold;', 'font:bold;'], answer: 0 },
    { question: 'Which property centers an element horizontally?', options: ['margin: 0 auto;', 'text-align:center;', 'align:center;', 'horizontal-align:center;'], answer: 0 },
    { question: 'What is the default display value of a <div>?', options: ['inline', 'block', 'inline-block', 'flex'], answer: 1 },
    { question: 'Which property changes the background color?', options: ['background-color', 'bgcolor', 'color', 'background-style'], answer: 0 },
    { question: 'Which property makes text uppercase?', options: ['text-transform: uppercase;', 'text-style: uppercase;', 'font-transform: uppercase;', 'transform: uppercase;'], answer: 0 },
    { question: 'How do you apply a font size of 24px?', options: ['font-size:24px;', 'text-size:24px;', 'size:24px;', 'font:24px;'], answer: 0 },
    { question: 'Which property controls the space between lines?', options: ['line-height', 'letter-spacing', 'word-spacing', 'text-spacing'], answer: 0 },
    { question: 'Which selector selects all <p> elements?', options: ['p', '.p', '#p', 'paragraph'], answer: 0 },
    { question: 'Which property adds rounded corners?', options: ['border-radius', 'border-round', 'radius', 'corner-radius'], answer: 0 },
    { question: 'How do you set a CSS rule for hover state?', options: [':hover', '.hover', '#hover', 'hover'], answer: 0 },
    { question: 'Which property is used for flexible containers?', options: ['display: flex;', 'display: grid;', 'position: flex;', 'flex-direction: row;'], answer: 0 },
    { question: 'Which value hides an element but keeps its space?', options: ['visibility: hidden;', 'display: none;', 'opacity: 0;', 'hide: true;'], answer: 0 },
    { question: 'Which property changes the order of flex items?', options: ['order', 'position', 'z-index', 'flex-order'], answer: 0 },
    { question: 'How do you set a background image?', options: ['background-image:url(image.jpg);', 'bg-image:url(image.jpg);', 'image:url(image.jpg);', 'background:url(image.jpg);'], answer: 0 },
    { question: 'How do you apply a grid layout?', options: ['display: grid;', 'display: block;', 'display: inline-grid;', 'display:grid-layout;'], answer: 0 },
    { question: 'What property controls the box shadow?', options: ['box-shadow', 'shadow', 'text-shadow', 'box-style'], answer: 0 },
    { question: 'Which property defines spacing between flex items?', options: ['gap', 'space', 'margin', 'padding'], answer: 0 },
    { question: 'Which pseudo-class applies to the first child?', options: [':first-child', ':first', ':nth-child(1)', ':child:first'], answer: 0 },
    { question: 'How do you set a responsive image width?', options: ['max-width: 100%;', 'width: auto;', 'width: 100px;', 'responsive: true;'], answer: 0 },
    { question: 'Which property fixes an element while scrolling?', options: ['position: fixed;', 'position: absolute;', 'position: relative;', 'position: sticky;'], answer: 0 },
    { question: 'Which property changes font family?', options: ['font-family', 'font-style', 'font-weight', 'font-type'], answer: 0 },
    { question: 'How do you hide overflow content?', options: ['overflow: hidden;', 'overflow: none;', 'hidden: true;', 'content-overflow: hide;'], answer: 0 },
    { question: 'Which property sets element opacity?', options: ['opacity', 'visibility', 'display', 'alpha'], answer: 0 },
    { question: 'How do you use a class selector?', options: ['.button', '#button', 'button', '*button'], answer: 0 },
    { question: 'How do you align text right?', options: ['text-align: right;', 'align-text: right;', 'text-right: true;', 'justify-content: right;'], answer: 0 },
    { question: 'Which property adds a border?', options: ['border', 'outline', 'box', 'frame'], answer: 0 },
    { question: 'Which property sets the height of an element?', options: ['height', 'size', 'element-height', 'h'], answer: 0 },
    { question: 'What is the shorthand for margin?', options: ['margin', 'marg', 'mg', 'spacing'], answer: 0 }
  ],
  js: [
    { question: 'Which keyword declares a variable with block scope?', options: ['var', 'let', 'const', 'declare'], answer: 1 },
    { question: 'What does === compare?', options: ['value only', 'type only', 'value and type', 'reference'], answer: 2 },
    { question: 'How do you write a function in JS?', options: ['function myFunc() {}', 'def myFunc() {}', 'func myFunc() {}', 'function: myFunc() {}'], answer: 0 },
    { question: 'How do you select an element by id?', options: ['document.querySelector("#id")', 'document.getElementByClassName("id")', 'document.query("#id")', 'document.getElement("#id")'], answer: 0 },
    { question: 'Which method parses JSON?', options: ['JSON.parse()', 'JSON.stringify()', 'JSON.convert()', 'JSON.decode()'], answer: 0 },
    { question: 'How do you add an event listener?', options: ['element.on("click", fn)', 'element.addEventListener("click", fn)', 'element.listen("click", fn)', 'element.handle("click", fn)'], answer: 1 },
    { question: 'Which keyword creates a constant?', options: ['let', 'const', 'var', 'constant'], answer: 1 },
    { question: 'How do you write an arrow function?', options: ['() => {}', 'function() {}', '=> {}', 'func => {}'], answer: 0 },
    { question: 'Which method adds an item to the end of an array?', options: ['push()', 'pop()', 'shift()', 'unshift()'], answer: 0 },
    { question: 'How do you convert a number to a string?', options: ['String(123)', 'Number("123")', 'toString(123)', 'parseString(123)'], answer: 0 },
    { question: 'Which value is falsy?', options: ['"0"', '[]', 'null', '"false"'], answer: 2 },
    { question: 'Which operator adds values?', options: ['-', '*', '+', '/'], answer: 2 },
    { question: 'How do you stop a loop early?', options: ['stop;', 'exit;', 'break;', 'return;'], answer: 2 },
    { question: 'How do you get the length of an array?', options: ['arr.length', 'arr.size', 'length(arr)', 'arr.len'], answer: 0 },
    { question: 'Which object stores key/value pairs?', options: ['Array', 'Set', 'Object', 'Map'], answer: 2 },
    { question: 'How do you make a promise?', options: ['new Promise()', 'Promise.create()', 'Promise.new()', 'Promise.make()'], answer: 0 },
    { question: 'Which method removes the first array item?', options: ['shift()', 'unshift()', 'pop()', 'splice()'], answer: 0 },
    { question: 'How do you create a template literal?', options: ['`Hello`', '"Hello"', "'Hello'", '<Hello>'], answer: 0 },
    { question: 'Which keyword is used in a class?', options: ['class', 'object', 'struct', 'module'], answer: 0 },
    { question: 'How do you check if x is not equal to y?', options: ['x != y', 'x == y', 'x === y', 'x <> y'], answer: 0 },
    { question: 'How do you log to the console?', options: ['console.log()', 'print()', 'log()', 'console.print()'], answer: 0 },
    { question: 'Which method removes the last array item?', options: ['push()', 'pop()', 'shift()', 'unshift()'], answer: 1 },
    { question: 'Which keyword creates a function?', options: ['func', 'function', 'define', 'method'], answer: 1 },
    { question: 'Which method returns a new array?', options: ['map()', 'forEach()', 'push()', 'pop()'], answer: 0 },
    { question: 'How do you write a strict equality check?', options: ['===', '==', '=', '!=='], answer: 0 },
    { question: 'Which keyword declares a variable with function scope?', options: ['let', 'const', 'var', 'static'], answer: 2 },
    { question: 'What is the result of 2 + "2"?', options: ['4', '22', 'NaN', 'undefined'], answer: 1 },
    { question: 'Which method finds the index of an element?', options: ['indexOf()', 'findIndex()', 'search()', 'lookup()'], answer: 0 },
    { question: 'How do you declare an array?', options: ['[1,2,3]', 'array(1,2,3)', '{1,2,3}', '<1,2,3>'], answer: 0 },
    { question: 'How do you create an object?', options: ['{ key: "value" }', '( key: "value" )', '[ key: "value" ]', '< key: "value" >'], answer: 0 }
  ]
};

const questionNumberEl = document.getElementById('question-number');
const timerEl = document.getElementById('timer');
const questionEl = document.getElementById('question');
const optionsEl = document.getElementById('options');
const nextBtn = document.getElementById('next-btn');
const prevBtn = document.getElementById('prev-btn');
const resultEl = document.getElementById('result');
const scoreOutputEl = document.getElementById('score-output');
const homeBtn = document.getElementById('home-btn');

let currentQuestionIndex = 0;
let score = 0;
let timeLeft = 300;
let timerInterval;
let quizData = [];
let userAnswers = [];

function getQuizType() {
  const quizPage = document.querySelector('body.quiz-page');
  if (!quizPage) return 'html';
  return quizPage.dataset.quizType || 'html';
}

function formatTime(seconds) {
  const minutes = Math.floor(seconds / 60).toString().padStart(2, '0');
  const secs = (seconds % 60).toString().padStart(2, '0');
  return `${minutes}:${secs}`;
}

function startTimer() {
  timerEl.textContent = `Time left: ${formatTime(timeLeft)}`;

  timerInterval = setInterval(() => {
    timeLeft -= 1;
    timerEl.textContent = `Time left: ${formatTime(timeLeft)}`;

    if (timeLeft <= 0) {
      clearInterval(timerInterval);
      timerEl.textContent = 'Time left: 00:00';
      endQuiz();
    }
  }, 1000);
}

function loadQuestion() {
  const current = quizData[currentQuestionIndex];
  questionEl.textContent = current.question;
  questionNumberEl.textContent = `Question ${currentQuestionIndex + 1} / ${quizData.length}`;

  const optionInputs = optionsEl.querySelectorAll('label.option');
  optionInputs.forEach((label, index) => {
    const input = label.querySelector('input');
    const span = label.querySelector('span');
    input.value = index;
    span.textContent = current.options[index];
    input.checked = userAnswers[currentQuestionIndex] === index;
  });

  if (currentQuestionIndex === 0) {
    prevBtn.disabled = true;
  } else {
    prevBtn.disabled = false;
  }

  nextBtn.textContent = currentQuestionIndex === quizData.length - 1 ? 'Finish' : 'Next';
}

function getSelectedOptionIndex() {
  const selected = optionsEl.querySelector('input[name="option"]:checked');
  return selected ? Number(selected.value) : null;
}

function showResult() {
  document.querySelector('.quiz-box').classList.add('quiz-finished');
  optionsEl.classList.add('hide');
  nextBtn.classList.add('hide');
  prevBtn.classList.add('hide');
  questionNumberEl.classList.add('hide');
  timerEl.classList.add('hide');
  questionEl.textContent = 'Quiz Completed';
  resultEl.classList.remove('hide');

  const percentage = Math.round((score / quizData.length) * 100);
  scoreOutputEl.textContent = `You scored ${score} out of ${quizData.length}. (${percentage}%)`;
}

function endQuiz() {
  clearInterval(timerInterval);
  showResult();
}

function recordAnswer() {
  const selectedIndex = getSelectedOptionIndex();
  if (selectedIndex === null) return false;
  userAnswers[currentQuestionIndex] = selectedIndex;
  return true;
}

function calculateScore() {
  score = userAnswers.reduce((total, answer, index) => {
    if (answer === quizData[index].answer) {
      return total + 1;
    }
    return total;
  }, 0);
}

function handleNext() {
  if (!recordAnswer()) {
    alert('Please select an answer before moving on.');
    return;
  }

  if (currentQuestionIndex >= quizData.length - 1) {
    calculateScore();
    endQuiz();
    return;
  }

  currentQuestionIndex += 1;
  loadQuestion();
}

function handlePrevious() {
  if (currentQuestionIndex === 0) return;
  currentQuestionIndex -= 1;
  loadQuestion();
}

function initQuiz() {
  if (!document.querySelector('body.quiz-page')) return;

  const type = getQuizType();
  quizData = quizSets[type] || quizSets.html;
  userAnswers = Array(quizData.length).fill(null);

  loadQuestion();
  startTimer();

  nextBtn.addEventListener('click', handleNext);
  prevBtn.addEventListener('click', handlePrevious);
  homeBtn.addEventListener('click', () => {
    window.location.href = 'index.html';
  });
}

initQuiz();
