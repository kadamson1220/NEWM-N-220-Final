let storyData = {};
let currentNode = "start";
let playerName = "player";

async function loadStory() {
  const res = await fetch("story.json");
  storyData = await res.json();
  showNode(currentNode);
}

function applyScene(scene) {
  //change background
  document.body.style.background = scene.color;

  //falling emojis
  for (let i = 0; i < 15; i++) {
    const emoji = document.createElement("div");
    emoji.classList.add("falling");
    emoji.textContent = scene.emoji;

    emoji.style.left = Math.random() * 100 + "%";
    emoji.style.animationDuration = Math.random() * 3 + 2 + "s";

    document.body.appendChild(emoji);
  }
}

//story node
function showNode(nodeKey) {
  const storyDiv = document.getElementById("story");
  const choicesDiv = document.getElementById("choices");

  const node = storyData[nodeKey];

  if (node.scene) {
    applyScene(node.scene);
  }
  //update text
  storyDiv.classList.remove("show");
  setTimeout(() => {
    let text = node.text.replace("{name}", playerName);
    storyDiv.innerHTML = text;
    storyDiv.classList.add("show");
  }, 100);

  //clear old choices
  choicesDiv.innerHTML = "";

  //create new buttons
  node.choices.forEach((choice) => {
    const btn = document.createElement("button");
    btn.textContent = choice.text;

    btn.addEventListener("click", () => {
      currentNode = choice.next;
      showNode(currentNode);
    });

    choicesDiv.appendChild(btn);
  });
}

// START
loadStory();
document.getElementById("startBtn").addEventListener("click", () => {
  const input = document.getElementById("playerName").value;

  if (input.trim() !== "") {
    playerName = input;
    //hide input screen
    document.getElementById("startScreen").style.display = "none";

    showNode(currentNode);
  }
});
