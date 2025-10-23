const slot1 = document.getElementById("slot1");
const slot2 = document.getElementById("slot2");
const slot3 = document.getElementById("slot3");
const message = document.getElementById("message");
const scoreDisplay = document.getElementById("score");
const lever = document.getElementById("lever");

const symbols = ["🍋", "🍒", "🍇", "🍉", "🍊"];
let score = 0;

function spinSlot(slot, symbol) {
  slot.classList.add("spinning");
  setTimeout(() => {
    slot.textContent = symbol;
    slot.classList.remove("spinning");
  }, 600);
}

lever.addEventListener("click", () => {
  const s1 = symbols[Math.floor(Math.random() * symbols.length)];
  const s2 = symbols[Math.floor(Math.random() * symbols.length)];
  const s3 = symbols[Math.floor(Math.random() * symbols.length)];

  spinSlot(slot1, s1);
  spinSlot(slot2, s2);
  spinSlot(slot3, s3);

  setTimeout(() => {
    if (s1 === s2 && s2 === s3) {
      score += 100;
      message.textContent = "🎉 Вы победили!";
      message.style.color = "green";
    } else {
      score -= 1;
      message.textContent = "😢 Счёт уменьшен";
      message.style.color = "red";
    }
    scoreDisplay.textContent = score;
  }, 650);
});