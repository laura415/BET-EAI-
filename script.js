const reels = [
  "🐯",
  "👑",
  "💲",
  "💸",
  "🍀",
  "💎",
  "💣",
];

let balance = 500;
let totalApostado = 0;
let totalGanho = 0;

const r1 = document.getElementById("r1");
const r2 = document.getElementById("r2");
const r3 = document.getElementById("r3");
const r4 = document.getElementById("r1");
const r5 = document.getElementById("r2");
const r6 = document.getElementById("r3");
const r7 = document.getElementById("r1");
const r8 = document.getElementById("r2");
const r9 = document.getElementById("r3");

const message = document.getElementById("message");
const balanceEl = document.getElementById("balance");
const betInput = document.getElementById("bet");
const spinBtn = document.getElementById("spinBtn");
const totalApostadoEl = document.getElementById("totalApostado");
const totalGanhoEl = document.getElementById("totalGanho");
const dividaEl = document.getElementById("divida");
const bonusBtn = document.getElementById("bonusBtn");

function updateUI() {
  balanceEl.textContent = balance;
  totalApostadoEl.textContent = totalApostado;
  totalGanhoEl.textContent = totalGanho;
  const divida = totalApostado - totalGanho;
  dividaEl.textContent = divida > 0 ? divida : 0;
  if(divida > 0) {
    dividaEl.style.color = "red";
  } else {
    dividaEl.style.color = "#4a148c";
  }
}

function spin() {
  let aposta = parseInt(betInput.value);

  if(isNaN(aposta) || aposta < 5) {
    message.textContent = "⚠️ A aposta mínima é R$ 5⚠️";
    return;
  }

  if(aposta > balance) {
    message.textContent = "💸 Saldo insuficiente para essa aposta.";
    return;
  }

  balance -= aposta;
  totalApostado += aposta;
  updateUI();

  message.textContent = "Girando... 🎲";
  spinBtn.disabled = true;

  let count = 0;
const interval = setInterval(() => {
  r1.textContent = reels[Math.floor(Math.random() * reels.length)];
  r2.textContent = reels[Math.floor(Math.random() * reels.length)];
  r3.textContent = reels[Math.floor(Math.random() * reels.length)];
  count++;
  if(count > 15) {
    clearInterval(interval);
    finishSpin(aposta);
  }
}, 100);
}

function finishSpin(aposta) {
  const chance = Math.random();
  let ganho = 0;
  if(chance < 0.10) { // 10% jackpot
    ganho = aposta * 5;
    message.textContent = `🎉 JACKPOT! Você ganhou R$ ${ganho}!`;
  } else if(chance < 0.20) { // 5% pequeno prêmio
    ganho = aposta * 2;
    message.textContent = `👏 Ganhou um prêmio de R$ ${ganho}!`;
  } else {
    message.textContent = "😞 Não ganhou desta vez...";
  }

  balance += ganho;
  totalGanho += ganho;
  updateUI();

  const divida = totalApostado - totalGanho;
  if(divida > 300 && divida < 700) {
    message.textContent += "\n📉 Você já perdeu mais do que ganhou...";
  } else if(divida >= 700) {
    message.textContent += "\n⚠️ Atenção! Dívida acumulada muito alta!";
  }

  spinBtn.disabled = false;
}

// Bonus para primeira aposta
bonusBtn.addEventListener("click", () => {
  if(bonusBtn.disabled) return;
  balance += 50;
  updateUI();
  message.textContent = "🎁 Bônus de R$ 50 creditado!";
  bonusBtn.disabled = true;
});

spinBtn.addEventListener("click", spin);

updateUI();
