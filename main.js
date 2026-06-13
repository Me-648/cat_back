(function () {
  const catImg = document.getElementById("cat");
  const scoreEl = document.getElementById("score");
  const messageEl = document.getElementById("message");

  // ねこの画像
  const catBack = "./img/cat-back.png"; // 後ろ向き
  const catFront = "./img/cat.png"; // 前向き

  let isFacingFront = false; // trueならこっち向き
  let score = 0;
  let gameOver = false;

  // ねこの向きをランダムに変える
  function changeDirection() {
    if (gameOver) return;
    isFacingFront = Math.random() < 0.4; // 40%の確率でこっち向く
    catImg.src = isFacingFront ? catFront : catBack;

    // 次の向き変更までの時間（0.5〜2秒）
    const nextTime = 500 + Math.random() * 1500;
    setTimeout(changeDirection, nextTime);
  }

  // クリック（なでる）処理
  catImg.addEventListener("click", () => {
    if (gameOver) return;
    if (isFacingFront) {
      // こっち向いてる時に触ったらアウト
      messageEl.textContent = "ゲームオーバー！";
      gameOver = true;
    } else {
      // 後ろ向きならスコア加算
      score++;
      scoreEl.textContent = "スコア: " + score;
    }
  });

  // ゲーム開始
  catImg.src = catBack;
  changeDirection();
})();