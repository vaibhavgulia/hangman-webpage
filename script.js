const WORDS = [
  {w:"algorithm",  c:"CS"},
  {w:"compiler",   c:"CS"},       {w:"database",   c:"CS"},       {w:"function",   c:"CS"},
  {w:"variable",   c:"CS"},       {w:"recursion",  c:"CS"},       {w:"interface",  c:"CS"},
  {w:"network",    c:"CS"},  
  {w:"elephant",   c:"Animal"},   {w:"giraffe",    c:"Animal"},   {w:"penguin",    c:"Animal"},
  {w:"octopus",    c:"Animal"},   {w:"dolphin",    c:"Animal"},   {w:"cheetah",    c:"Animal"},
  {w:"violin",     c:"Instrument"},{w:"saxophone",  c:"Instrument"},{w:"trumpet",    c:"Instrument"},
  {w:"piano",      c:"Instrument"},{w:"guitar",     c:"Instrument"},{w:"flute",      c:"Instrument"},
  {w:"basketball", c:"Sport"},     {w:"cricket",    c:"Sport"},     {w:"tennis",     c:"Sport"},
  {w:"football",   c:"Sport"},     {w:"hockey",     c:"Sport"},     {w:"swimming",   c:"Sport"},
  {w:"apple",      c:"Fruits"},    {w:"banana",     c:"Fruits"},    {w:"orange",     c:"Fruits"},
  {w:"grape",      c:"Fruits"},    {w:"mango",      c:"Fruits"},    {w:"peach",      c:"Fruits"},
  
];

const PARTS     = ['p-head','p-body','p-larm','p-rarm','p-lleg','p-rleg'];
const ROWS      = ['qwertyuiop', 'asdfghjkl', 'zxcvbnm'];
const MAX_WRONG = 6;

let word, guessed, wrong, score = 0, gameOver;

function buildKeyboard() {
  ROWS.forEach((row, i) => {
    const div = document.getElementById('row' + (i + 1));
    div.innerHTML = '';
    [...row].forEach(letter => {
      const btn       = document.createElement('button');
      btn.className   = 'key';
      btn.textContent = letter;
      btn.id          = 'key-' + letter;
      btn.onclick     = () => guess(letter);
      div.appendChild(btn);
    });
  });
}

function startGame() {
  const pick = WORDS[Math.floor(Math.random() * WORDS.length)];
  word     = pick.w.toLowerCase();
  guessed  = new Set();
  wrong    = 0;
  gameOver = false;

  document.getElementById('hint-line').textContent   = 'Category: ' + pick.c;
  document.getElementById('message').textContent     = '';
  document.getElementById('message').className       = 'message';
  document.getElementById('wrong-letters').innerHTML = '';
  document.getElementById('wrong-count').textContent = '0';

  PARTS.forEach(id => document.getElementById(id).setAttribute('opacity', '0'));
  buildKeyboard();
  renderWord();
}

function renderWord() {
  const display = document.getElementById('word-display');
  display.innerHTML = '';
  [...word].forEach(ch => {
    const slot      = document.createElement('div');
    slot.className  = 'letter-slot';

    const char      = document.createElement('div');
    char.className  = guessed.has(ch) ? 'letter-char revealed' : 'letter-char';
    char.textContent = guessed.has(ch) ? ch.toUpperCase() : '';

    const line      = document.createElement('div');
    line.className  = 'letter-line';

    slot.appendChild(char);
    slot.appendChild(line);
    display.appendChild(slot);
  });
}

function guess(letter) {
  if (gameOver || guessed.has(letter)) return;
  guessed.add(letter);

  const btn    = document.getElementById('key-' + letter);
  btn.disabled = true;

  if (word.includes(letter)) {
    btn.classList.add('correct');
    renderWord();

    const allGuessed = [...word].every(ch => guessed.has(ch));
    if (allGuessed) {
      score += Math.max(10, 50 - wrong * 8);
      document.getElementById('score').textContent = score;
      showMessage('You saved them! 🎉', 'win');
      gameOver = true;
      lockAllKeys();
    }

  } else {
    btn.classList.add('wrong');

    const span       = document.createElement('span');
    span.className   = 'wrong-letter';
    span.textContent = letter.toUpperCase();
    document.getElementById('wrong-letters').appendChild(span);

    document.getElementById(PARTS[wrong]).setAttribute('opacity', '1');
    wrong++;
    document.getElementById('wrong-count').textContent = wrong;

    if (wrong >= MAX_WRONG) {
      showMessage('Hanged! Word: ' + word.toUpperCase(), 'lose');
      gameOver = true;
      revealFullWord();
      lockAllKeys();
    }
  }
}

function showMessage(text, type) {
  const el     = document.getElementById('message');
  el.textContent = text;
  el.className   = 'message ' + type;
}

function revealFullWord() {
  [...word].forEach((ch, i) => {
    const slots = document.querySelectorAll('.letter-char');
    slots[i].textContent = ch.toUpperCase();
    if (!guessed.has(ch)) slots[i].style.color = '#b87a7a';
  });
}

function lockAllKeys() {
  document.querySelectorAll('.key').forEach(k => k.disabled = true);
}

document.addEventListener('keydown', e => {
  const l = e.key.toLowerCase();
  if (/^[a-z]$/.test(l)) guess(l);
});

window.onload = startGame;