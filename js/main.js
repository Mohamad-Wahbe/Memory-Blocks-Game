// -----------------------------
// Start Game & Get Player Name
// -----------------------------
document.querySelector(".control-buttons span").onclick = function () {
  let yourName = prompt("What Is Your Name ?");
  if (!yourName) {
    document.querySelector(".name span").innerHTML = "User";
  } else {
    document.querySelector(".name span").innerHTML = yourName;
  }
  document.querySelector(".control-buttons").remove();
};

// -----------------------------
// Game Variables
// -----------------------------
let duration = 1000; // Time to show unmatched blocks
let blocksContainer = document.querySelector(".memory-game-blocks");
let blocks = Array.from(blocksContainer.children);
let orderRange = [...Array(blocks.length).keys()]; // Array of indexes

// Shuffle Blocks and Set Order
shuffle(orderRange);
blocks.forEach((block, index) => {
  block.style.order = orderRange[index];
  block.addEventListener("click", () => flipBlock(block));
});

// -----------------------------
// Flip Block
// -----------------------------
function flipBlock(selectedBlock) {
  selectedBlock.classList.add("is-flipped");

  // Get all flipped blocks
  let allFlippedBlocks = blocks.filter((flippedBlock) =>
    flippedBlock.classList.contains("is-flipped"),
  );

  if (allFlippedBlocks.length === 2) {
    stopClicking(); // prevent clicking more blocks
    checkMatchedBlocks(allFlippedBlocks[0], allFlippedBlocks[1]);
  }
}

// -----------------------------
// Stop Clicking Temporarily
// -----------------------------
function stopClicking() {
  blocksContainer.classList.add("no-clicking");
  setTimeout(() => {
    blocksContainer.classList.remove("no-clicking");
  }, duration);
}

// -----------------------------
// Check Matched Blocks
// -----------------------------
function checkMatchedBlocks(firstBlock, secondBlock) {
  let triesElement = document.querySelector(".tries span");

  if (firstBlock.dataset.technology === secondBlock.dataset.technology) {
    firstBlock.classList.remove("is-flipped");
    secondBlock.classList.remove("is-flipped");
    firstBlock.classList.add("has-match");
    secondBlock.classList.add("has-match");
    document.getElementById("success").play();
  } else {
    // Increase wrong tries
    triesElement.innerHTML = parseInt(triesElement.innerHTML) + 1;

    // Flip back after delay
    setTimeout(() => {
      firstBlock.classList.remove("is-flipped");
      secondBlock.classList.remove("is-flipped");
    }, duration);

    document.getElementById("fail").play();
  }
}

// -----------------------------
// Shuffle Function
// -----------------------------
function shuffle(array) {
  let current = array.length,
    temp,
    random;

  while (current > 0) {
    random = Math.floor(Math.random() * current);
    current--;
    temp = array[current];
    array[current] = array[random];
    array[random] = temp;
  }

  return array;
}
