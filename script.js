const quiz = document.querySelector("form");
const result = document.querySelector("#result");

const ideas = {
  mentor: "Mentor — Next time a classmate gets stuck, show them the step that confused you. Let them try the next one.",
  welcome: "Welcomer — When it’s time to pair up, look around before turning to your usual friend. Ask someone who’s still looking if they want to work together.",
  organize: "Organizer — Put the next meeting time, room number, and what to bring in one message. Pin it so nobody has to scroll through fifty replies.",
  mentor_welcome: "Mentor + Welcomer — Invite someone new to work with you. Show them how to get started, then switch roles so they get a turn while you’re there to help.",
  mentor_organize: "Mentor + Organizer — Save an example of a finished assignment with a few notes about the trickiest steps. Ask your teacher if they can share it with next year’s class.",
  organize_welcome: "Organizer + Welcomer — Add a meeting spot to the next event reminder. Offer to meet first-timers there so they have someone to walk in with.",
  balanced: "Balanced — At your next group project, ask everyone which part they’d like to try. Pair up on anything unfamiliar and write down who’s doing what before you leave."
};

quiz.addEventListener("submit", function (event) {
  event.preventDefault();
  const answers = new FormData(quiz);
  // Count each category once. Sorting gives each pair the same key in either order.
  const categories = [...new Set(answers.values())].sort();
  const choice = categories.length === 3 ? "balanced" : categories.join("_");
  result.textContent = ideas[choice];
  result.scrollIntoView({ block: "nearest" });
});

function clearResult() {
  result.textContent = "";
}

quiz.addEventListener("reset", clearResult);
quiz.addEventListener("change", clearResult);
