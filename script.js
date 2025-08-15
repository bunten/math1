// 学年別問題データ（各学年10問）
const problems = {
  1: [
    { q: "3 + 5 = ?", a: 8, steps: ["3に5を足す", "答えは8"] },
    { q: "10 - 4 = ?", a: 6, steps: ["10から4を引く", "答えは6"] },
    { q: "7 + 2 = ?", a: 9, steps: ["7に2を足す", "答えは9"] },
    { q: "8 - 3 = ?", a: 5, steps: ["8から3を引く", "答えは5"] },
    { q: "5 + 6 = ?", a: 11, steps: ["5に6を足す", "答えは11"] },
    { q: "9 - 5 = ?", a: 4, steps: ["9から5を引く", "答えは4"] },
    { q: "4 + 4 = ?", a: 8, steps: ["4に4を足す", "答えは8"] },
    { q: "6 - 1 = ?", a: 5, steps: ["6から1を引く", "答えは5"] },
    { q: "2 + 9 = ?", a: 11, steps: ["2に9を足す", "答えは11"] },
    { q: "7 - 2 = ?", a: 5, steps: ["7から2を引く", "答えは5"] }
  ],
  2: [
    { q: "12 + 8 = ?", a: 20, steps: ["12に8を足す", "答えは20"] },
    { q: "20 - 7 = ?", a: 13, steps: ["20から7を引く", "答えは13"] },
    { q: "15 + 6 = ?", a: 21, steps: ["15に6を足す", "答えは21"] },
    { q: "30 - 12 = ?", a: 18, steps: ["30から12を引く", "答えは18"] },
    { q: "5 × 3 = ?", a: 15, steps: ["5を3倍する", "答えは15"] },
    { q: "24 ÷ 6 = ?", a: 4, steps: ["24を6で割る", "答えは4"] },
    { q: "9 × 2 = ?", a: 18, steps: ["9を2倍する", "答えは18"] },
    { q: "16 ÷ 4 = ?", a: 4, steps: ["16を4で割る", "答えは4"] },
    { q: "25 + 17 = ?", a: 42, steps: ["25に17を足す", "答えは42"] },
    { q: "40 - 28 = ?", a: 12, steps: ["40から28を引く", "答えは12"] }
  ],
  3: [
    { q: "45 + 37 = ?", a: 82, steps: ["45に37を足す", "答えは82"] },
    { q: "90 - 54 = ?", a: 36, steps: ["90から54を引く", "答えは36"] },
    { q: "12 × 8 = ?", a: 96, steps: ["12を8倍する", "答えは96"] },
    { q: "81 ÷ 9 = ?", a: 9, steps: ["81を9で割る", "答えは9"] },
    { q: "100 - 78 = ?", a: 22, steps: ["100から78を引く", "答えは22"] },
    { q: "7 × 7 = ?", a: 49, steps: ["7を7倍する", "答えは49"] },
    { q: "144 ÷ 12 = ?", a: 12, steps: ["144を12で割る", "答えは12"] },
    { q: "56 + 29 = ?", a: 85, steps: ["56に29を足す", "答えは85"] },
    { q: "63 - 27 = ?", a: 36, steps: ["63から27を引く", "答えは36"] },
    { q: "9 × 6 = ?", a: 54, steps: ["9を6倍する", "答えは54"] }
  ],
  4: [
    { q: "3/4 + 1/4 = ?", a: 1, steps: ["分母が同じなので分子を足す", "3+1=4/4", "4/4=1"] },
    { q: "2/3 + 1/3 = ?", a: 1, steps: ["分母が同じなので分子を足す", "2+1=3/3", "3/3=1"] },
    { q: "15 × 5 = ?", a: 75, steps: ["15を5倍する", "答えは75"] },
    { q: "84 ÷ 7 = ?", a: 12, steps: ["84を7で割る", "答えは12"] },
    { q: "1/2 + 1/4 = ?", a: 0.75, steps: ["分母を4にそろえる", "2/4 + 1/4 = 3/4", "3/4=0.75"] },
    { q: "125 ÷ 5 = ?", a: 25, steps: ["125を5で割る", "答えは25"] },
    { q: "7 × 12 = ?", a: 84, steps: ["7を12倍する", "答えは84"] },
    { q: "100 - 37 = ?", a: 63, steps: ["100から37を引く", "答えは63"] },
    { q: "50 + 75 = ?", a: 125, steps: ["50に75を足す", "答えは125"] },
    { q: "3/5 + 2/5 = ?", a: 1, steps: ["分母が同じなので分子を足す", "3+2=5/5", "5/5=1"] }
  ],
  5: [
    { q: "2.5 + 3.7 = ?", a: 6.2, steps: ["小数同士を足す", "答えは6.2"] },
    { q: "5.6 - 2.4 = ?", a: 3.2, steps: ["小数同士を引く", "答えは3.2"] },
    { q: "3/4 × 2 = ?", a: 1.5, steps: ["分子を2倍する", "3/4×2=6/4=1.5"] },
    { q: "7/8 - 1/8 = ?", a: 0.75, steps: ["分母が同じなので分子を引く", "6/8=0.75"] },
    { q: "45 ÷ 0.5 = ?", a: 90, steps: ["0.5で割る=2倍する", "45×2=90"] },
    { q: "12% の 200 = ?", a: 24, steps: ["200×0.12=24"] },
    { q: "8 × 12 = ?", a: 96, steps: ["8を12倍する", "答えは96"] },
    { q: "1.2 × 3 = ?", a: 3.6, steps: ["1.2を3倍する", "答えは3.6"] },
    { q: "7.5 - 2.8 = ?", a: 4.7, steps: ["小数同士を引く", "答えは4.7"] },
    { q: "0.6 × 0.5 = ?", a: 0.3, steps: ["0.6×0.5=0.30", "答えは0.3"] }
  ],
  6: [
    { q: "√49 = ?", a: 7, steps: ["7×7=49", "答えは7"] },
    { q: "1/2 × 3/4 = ?", a: 0.375, steps: ["分子同士と分母同士を掛ける", "3/8=0.375"] },
    { q: "5² = ?", a: 25, steps: ["5×5=25"] },
    { q: "100 ÷ 0.25 = ?", a: 400, steps: ["0.25で割る=4倍する", "100×4=400"] },
    { q: "2.4 × 1.5 = ?", a: 3.6, steps: ["2.4×1.5=3.60"] },
    { q: "12% の 350 = ?", a: 42, steps: ["350×0.12=42"] },
    { q: "3/5 ÷ 2/3 = ?", a: 0.9, steps: ["3/5×3/2=9/10=0.9"] },
    { q: "0.8² = ?", a: 0.64, steps: ["0.8×0.8=0.64"] },
    { q: "√81 = ?", a: 9, steps: ["9×9=81", "答えは9"] },
    { q: "7³ = ?", a: 343, steps: ["7×7×7=343"] }
  ],
  7: [
    { q: "x+5=12 のとき x=?", a: 7, steps: ["両辺から5を引く", "x=7"] },
    { q: "3x=18 のとき x=?", a: 6, steps: ["両辺を3で割る", "x=6"] },
    { q: "x-4=9 のとき x=?", a: 13, steps: ["両辺に4を足す", "x=13"] },
    { q: "5x=25 のとき x=?", a: 5, steps: ["両辺を5で割る", "x=5"] },
    { q: "12÷x=4 のとき x=?", a: 3, steps: ["両辺をxで掛ける→12=4x", "4で割る", "x=3"] },
    { q: "2x+3=11 のとき x=?", a: 4, steps: ["両辺から3を引く→2x=8", "2で割る", "x=4"] },
    { q: "7x=49 のとき x=?", a: 7, steps: ["49を7で割る", "x=7"] },
    { q: "x/5=9 のとき x=?", a: 45, steps: ["両辺に5を掛ける", "x=45"] },
    { q: "4x-2=10 のとき x=?", a: 3, steps: ["両辺に2を足す→4x=12", "4で割る", "x=3"] },
    { q: "9x=81 のとき x=?", a: 9, steps: ["81を9で割る", "x=9"] }
  ],
  8: [
    { q: "x+2y=10, x-y=2 のとき x=?", a: 4, steps: ["x-y=2 → y=x-2", "x+2(x-2)=10", "3x-4=10", "3x=14", "x=14/3≈4.67（整数でなければ丸め）"] },
    { q: "2x+3=9 のとき x=?", a: 3, steps: ["両辺から3を引く→2x=6", "2で割る", "x=3"] },
    { q: "y=2x, x=3 のとき y=?", a: 6, steps: ["y=2×3=6"] },
    { q: "x²=49 のとき x=?", a: 7, steps: ["正の数の場合", "x=7"] },
    { q: "5x=3x+12 のとき x=?", a: 6, steps: ["5x-3x=12", "2x=12", "x=6"] },
    { q: "x/4=5 のとき x=?", a: 20, steps: ["両辺に4を掛ける", "x=20"] },
    { q: "x²=64 のとき x=?", a: 8, steps: ["正の数の場合", "x=8"] },
    { q: "3x-7=5 のとき x=?", a: 4, steps: ["3x=12", "x=4"] },
    { q: "2(x+3)=10 のとき x=?", a: 2, steps: ["x+3=5", "x=2"] },
    { q: "4x=2x+10 のとき x=?", a: 5, steps: ["2x=10", "x=5"] }
  ],
  9: [
    { q: "x²-9=0 のとき x=?", a: 3, steps: ["x²=9", "x=±3（正の解を採用）"] },
    { q: "√x=5 のとき x=?", a: 25, steps: ["両辺を2乗する", "x=25"] },
    { q: "2x+5=0 のとき x=?", a: -2.5, steps: ["2x=-5", "x=-2.5"] },
    { q: "x²=121 のとき x=?", a: 11, steps: ["x=±11（正の解を採用）"] },
    { q: "3x=2x+7 のとき x=?", a: 7, steps: ["x=7"] },
    { q: "5x-15=0 のとき x=?", a: 3, steps: ["5x=15", "x=3"] },
    { q: "x/3=7 のとき x=?", a: 21, steps: ["両辺に3を掛ける", "x=21"] },
    { q: "x²=36 のとき x=?", a: 6, steps: ["x=±6（正の解を採用）"] },
    { q: "4x+8=0 のとき x=?", a: -2, steps: ["4x=-8", "x=-2"] },
    { q: "x²-25=0 のとき x=?", a: 5, steps: ["x²=25", "x=±5（正の解を採用）"] }
  ]
};

// DOM取得
const gradeButtonsDiv = document.getElementById("grade-buttons");
const quizDiv = document.getElementById("quiz");
const questionDiv = document.getElementById("question");
const answerInput = document.getElementById("answer");
const resultDiv = document.getElementById("result");
const stepsDiv = document.getElementById("steps");
const checkBtn = document.getElementById("check-btn");
const skipBtn = document.getElementById("skip-btn");

let currentGrade = null;
let currentProblem = null;

// 学年ボタン生成
for (let g = 1; g <= 9; g++) {
  const btn = document.createElement("button");
  btn.textContent = g + "年生";
  btn.onclick = () => startQuiz(g);
  gradeButtonsDiv.appendChild(btn);
}

function startQuiz(grade) {
  currentGrade = grade;
  document.getElementById("grade-select").style.display = "none";
  quizDiv.style.display = "block";
  nextProblem();
}

function nextProblem() {
  const list = problems[currentGrade];
  const randomIndex = Math.floor(Math.random() * list.length);
  currentProblem = list[randomIndex];
  questionDiv.textContent = currentProblem.q;
  answerInput.value = "";
  resultDiv.textContent = "";
  stepsDiv.textContent = "";
}

checkBtn.onclick = () => {
  const userAnswer = Number(answerInput.value);
  if (userAnswer === currentProblem.a) {
    resultDiv.textContent = "正解！";
    setTimeout(nextProblem, 1000);
  } else {
    resultDiv.textContent = "不正解";
    showSteps();
  }
};

skipBtn.onclick = () => {
  resultDiv.textContent = "解説を見てみましょう";
  showSteps();
};

function showSteps() {
  stepsDiv.innerHTML = currentProblem.steps.map(s => "・" + s).join("<br>");
}
