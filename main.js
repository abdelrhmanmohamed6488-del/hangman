const latters = 'abcdefghijklmnopqrstuvwxyz';
let lattersArray = Array.from(latters);
let latterscontainer = document.querySelector(".latters");
lattersArray.forEach(latter => {
    let span = document.createElement("span");
    let thelatter = document.createTextNode(latter);
    span.appendChild(thelatter);
    span.className = 'lattercontainer';
    latterscontainer.appendChild(span);
});
const words = {
    movies: ["mdj sdf", "dsjdkjafhad", "smadlskd jfaksl", "sakasfj"],
    people: ["mohamed", "karr em", "omar", "ab ood"],
    animal: ["cat", "dog"],
    countries: ["egypt", "morcoo"]
};
let AllKeys = Object.keys(words);
let randompropnumber = Math.floor(Math.random() * AllKeys.length);
let randompropname = AllKeys[randompropnumber];
let randompropvalue = words[randompropname];
let randomvaluenumber = Math.floor(Math.random() * randompropvalue.length);
let randomvaluevalue = randompropvalue[randomvaluenumber];
document.querySelector(".gameinfo .category span").innerHTML = randompropname;
let lattergusscontainer = document.querySelector(".lettrs-guss");
let lattersandspace = Array.from(randomvaluevalue);
lattersandspace.forEach(latter => {
    let span = document.createElement("span");
    if (latter === ' ') {
        span.className = 'withspace';
    }
    lattergusscontainer.appendChild(span);
});
let gussspan = document.querySelectorAll(".lettrs-guss span");
let wrongAttempts = 0;
const maxAttempts = 8;
let thedrow = document.querySelector(".hangman-draw");
document.addEventListener("click", (e) => {
    if (e.target.className === 'lattercontainer' && !e.target.classList.contains("clicked")) {
        e.target.classList.add("clicked");
        let clickedlatter = e.target.innerHTML.toLowerCase();
        let thechoseword = Array.from(randomvaluevalue.toLowerCase());
        let isCorrectGuess = false;
        thechoseword.forEach((wordlatter, wordindex) => {
            if (clickedlatter === wordlatter) {
                isCorrectGuess = true;
                gussspan[wordindex].innerHTML = clickedlatter;
            }
        });
        if (!isCorrectGuess) {
            wrongAttempts++;
            if (wrongAttempts <= maxAttempts) {
                thedrow.classList.add(`Wrong-${wrongAttempts}`);
            }
            if (wrongAttempts === maxAttempts) {
                document.querySelector(".lattercontainer").style.pointerEvents = "none";
                setTimeout(() => {
                    alert(`You lose! The word was: ${randomvaluevalue}`);
                }, 100);
            }
        } else {
            let isWordGuessed = true;
            gussspan.forEach(span => {
                if (span.textContent === '' && !span.classList.contains('withspace')) {
                    isWordGuessed = false;
                }
            });
            if (isWordGuessed) {
                document.querySelector(".lattercontainer").style.pointerEvents = "none";
                setTimeout(() => {
                    alert("You win!");
                }, 100);
            }
        }
    }
});