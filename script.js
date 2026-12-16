const quiz = document.querySelector("form");
const result = document.querySelector("#result");

const ideas = {
  mentor: "Next time you help someone, show them the step that confused you and let them try the next one. Ask how they’d explain it to somebody else.",
  welcome: "When the teacher says to find a partner, look up before turning to your usual friend. If someone’s still looking around, ask if they want to pair up.",
  organize: "Put the next meeting time, room number, and what to bring in one message. Pin it so nobody has to scroll through fifty replies to find it."
};

quiz.addEventListener("submit", function (event) {
  event.preventDefault();
  const answers = new FormData(quiz);
  // Two matching answers win. For a three-way tie, use the legacy goal.
  let choice = answers.get("third");
  if (answers.get("first") === answers.get("second")) {
    choice = answers.get("first");
  }
  result.textContent = ideas[choice];
  result.scrollIntoView({ block: "nearest" });
});

function clearResult() {
  result.textContent = "";
}

quiz.addEventListener("reset", clearResult);
quiz.addEventListener("change", clearResult);
