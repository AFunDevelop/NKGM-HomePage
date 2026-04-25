const likeBtn = document.getElementById("likeBtn");
const likesCount = document.getElementById("likesCount");

let liked = false;
let count = 2148;

likeBtn?.addEventListener("click", () => {
  liked = !liked;
  count += liked ? 1 : -1;

  likeBtn.textContent = liked ? "♥" : "♡";
  likeBtn.classList.toggle("liked", liked);
  likesCount.textContent = count.toLocaleString("ja-JP");
});
