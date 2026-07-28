function openGame(g) {
    localStorage.setItem("game", g);
    location.href = "game.html";
}

function goBack() {
    location.href = "index.html";
}

window.onload = function () {
    let g = localStorage.getItem("game");
    if (!g) return;

    if (g === "tic") loadTic();
    if (g === "guess") loadGuess();
    if (g === "memory") loadMemory();
    if (g === "quiz") loadQuiz();
    if (g === "puzzle") loadPuzzle();
    if (g === "rps") loadRPS();
    if (g === "dice") loadDice();
    if (g === "coin") loadCoin();
    if (g === "react") loadReaction();
    if (g === "click") loadClick();
};



// 🎮 1. Tic Tac Toe
function loadTic() {
    title.innerText = "Tic Tac Toe";
    let board = Array(9).fill("");
    let player = "X";

    gameArea.innerHTML = '<div class="grid">' +
        board.map((_, i) =>
            `<div class="cell" onclick="move(${i})" id="c${i}"></div>`
        ).join("") + "</div>";

    window.move = (i) => {
        if (board[i]) return;
        board[i] = player;
        document.getElementById("c" + i).innerText = player;
        player = player === "X" ? "O" : "X";
    };
}



// 🎯 2. Number Guess
function loadGuess() {
    title.innerText = "Guess Number";
    let num = Math.floor(Math.random() * 100);

    gameArea.innerHTML = `
        <input id="g">
        <button onclick="check()">Check</button>
        <p id="res"></p>
    `;

    window.check = () => {
        let g = document.getElementById("g").value;
        res.innerText = g == num ? "Correct 🎉" : (g > num ? "High" : "Low");
    };
}



// 🧠 3. Memory
function loadMemory() {
    title.innerText = "Memory Game";
    let arr = ["A","A","B","B","C","C"];
    arr.sort(()=>0.5-Math.random());

    gameArea.innerHTML = arr.map(v =>
        `<button onclick="this.innerText='${v}'">?</button>`
    ).join("");
}



// 📚 4. Quiz
function loadQuiz() {
    title.innerText = "Quiz";

    let q = [
        {q:"2+2?", a:["3","4","5"], c:1},
        {q:"HTML stands for?", a:["Hyper","High","None"], c:0}
    ];

    let i = 0, score = 0;

    function show() {
        let x = q[i];
        gameArea.innerHTML = `
            <h3>${x.q}</h3>
            ${x.a.map((o,idx)=>
                `<button onclick="ans(${idx})">${o}</button>`
            ).join("")}
        `;
    }

    window.ans = (idx)=>{
        if(idx===q[i].c) score++;
        i++;
        if(i<q.length) show();
        else gameArea.innerHTML = "Score: "+score;
    };

    show();
}



// 🔢 5. Puzzle
function loadPuzzle() {
    title.innerText = "Puzzle";
    let arr = [1,2,3,4,5,6,7,8,""];
    arr.sort(()=>0.5-Math.random());

    gameArea.innerHTML = arr.map(v =>
        `<button onclick="swap(this)">${v}</button>`
    ).join("");

    window.swap = (btn)=>{
        btn.innerText = "";
    };
}



// ✊ 6. Rock Paper
function loadRPS() {
    title.innerText = "RPS";

    gameArea.innerHTML = `
        <button onclick="play('rock')">Rock</button>
        <button onclick="play('paper')">Paper</button>
        <button onclick="play('scissors')">Scissors</button>
        <p id="r"></p>
    `;

    window.play = (u)=>{
        let c = ["rock","paper","scissors"][Math.floor(Math.random()*3)];
        r.innerText = u===c ? "Draw" : "Played vs "+c;
    };
}



// 🎲 7. Dice
function loadDice() {
    title.innerText = "Dice";

    gameArea.innerHTML = `
        <button onclick="roll()">Roll</button>
        <h2 id="d"></h2>
    `;

    window.roll = ()=>{
        d.innerText = Math.floor(Math.random()*6)+1;
    };
}



// 🪙 8. Coin
function loadCoin() {
    title.innerText = "Coin Toss";

    gameArea.innerHTML = `
        <button onclick="toss()">Toss</button>
        <h2 id="c"></h2>
    `;

    window.toss = ()=>{
        c.innerText = Math.random()>0.5?"Heads":"Tails";
    };
}



// ⚡ 9. Reaction
function loadReaction() {
    title.innerText = "Reaction Test";

    gameArea.innerHTML = `<button id="btn">Wait...</button>`;
    let start;

    setTimeout(()=>{
        btn.innerText="Click!";
        start=Date.now();
    },2000);

    btn.onclick=()=>{
        if(start){
            alert("Time: "+(Date.now()-start)+" ms");
        }
    };
}



// 🖱 10. Click Speed
function loadClick() {
    title.innerText = "Click Speed";

    let count = 0;

    gameArea.innerHTML = `
        <button onclick="inc()">Click</button>
        <p id="c">0</p>
    `;

    window.inc = ()=>{
        count++;
        document.getElementById("c").innerText = count;
    };

    setTimeout(()=>{
        alert("Final Score: "+count);
    },5000);
}