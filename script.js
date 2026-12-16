const quiz = document.querySelector("form");
const result = document.querySelector("#result");

const ideas = {
  mentor: "Try mentoring. This week, ask a classmate if they want to work through a tricky problem together. Let them try the next one.",
  welcome: "Help someone feel welcome. At your next meeting, introduce yourself to someone new and invite them to sit with you.",
  organize: "Start a tradition. Ask your group to spend the first five minutes of each meeting pairing up new and returning members."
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
