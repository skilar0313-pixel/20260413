let gridSize = 20;
let cellSize;
let bombX, bombY;
let gameOver = false;
let startTime;
let gameDuration = 30; // 30秒倒計時

function setup() {
  createCanvas(windowWidth, windowHeight);
  cellSize = min(width, height) / gridSize;
  // 隨機選擇炸彈位置
  bombX = floor(random(gridSize));
  bombY = floor(random(gridSize));
  startTime = millis();
}

function draw() {
  // 可愛的背景：淺粉紅
  background(255, 182, 193);
  
  // 計算偏移
  let offsetX = (width - gridSize * cellSize) / 2;
  let offsetY = (height - gridSize * cellSize) / 2;
  
  // 繪製網格
  for (let i = 0; i < gridSize; i++) {
    for (let j = 0; j < gridSize; j++) {
      // 可愛的邊框：熱粉紅
      stroke(255, 105, 180);
      strokeWeight(2);
      // 可愛的填充：淺藍
      fill(173, 216, 230);
      // 繪製圓角方格
      rect(i * cellSize + offsetX, j * cellSize + offsetY, cellSize, cellSize, 10);
    }
  }
  
  // 計算炸彈中心位置
  let bombCenterX = bombX * cellSize + offsetX + cellSize / 2;
  let bombCenterY = bombY * cellSize + offsetY + cellSize / 2;
  
  // 計算鼠標到炸彈的距離
  let distance = dist(mouseX, mouseY, bombCenterX, bombCenterY);
  let maxDistance = dist(0, 0, width, height); // 最大可能距離
  let circleSize = map(distance, 0, maxDistance, 100, 10); // 越近越大
  
  // 繪製鼠標圓圈（如果遊戲未結束）
  if (!gameOver) {
    noFill();
    stroke(255, 0, 0, 150); // 紅色半透明
    strokeWeight(3);
    ellipse(mouseX, mouseY, circleSize, circleSize);
  }
  
  // 檢查鼠標位置
  let mouseGridX = floor((mouseX - offsetX) / cellSize);
  let mouseGridY = floor((mouseY - offsetY) / cellSize);
  
  // 檢查時間倒計時
  let elapsed = millis() - startTime;
  let remaining = gameDuration * 1000 - elapsed;
  if (remaining <= 0 && !gameOver) {
    gameOver = true;
    // 勝利
  }
  
  if (!gameOver && mouseGridX >= 0 && mouseGridX < gridSize && mouseGridY >= 0 && mouseGridY < gridSize) {
    if (mouseGridX === bombX && mouseGridY === bombY) {
      gameOver = true;
      // 爆炸
    }
  }
  
  // 顯示倒計時
  fill(0);
  textSize(24);
  textAlign(LEFT, TOP);
  text("時間：" + ceil(max(0, remaining / 1000)) + "秒", 10, 10);
  
  if (gameOver) {
    if (remaining <= 0) {
      // 時間到，勝利
      fill(0, 255, 0, 150); // 綠色半透明
      noStroke();
      ellipse(width / 2, height / 2, 200, 200);
      
      textSize(100);
      textAlign(CENTER, CENTER);
      text("🎉", width / 2, height / 2 - 50);
      
      fill(0, 128, 0);
      textSize(50);
      text("時間到！勝利啦！ 😊", width / 2, height / 2 + 50);
    } else {
      // 爆炸
      fill(255, 69, 0, 150); // 橙紅半透明
      noStroke();
      ellipse(width / 2, height / 2, 200, 200);
      
      textSize(100);
      textAlign(CENTER, CENTER);
      text("💣", width / 2, height / 2 - 50);
      
      fill(255, 20, 147);
      textSize(50);
      text("爆炸啦！遊戲結束 😢", width / 2, height / 2 + 50);
      
      // 顯示炸彈位置
      fill(255, 0, 0);
      stroke(0);
      strokeWeight(3);
      rect(bombX * cellSize + offsetX, bombY * cellSize + offsetY, cellSize, cellSize, 10);
    }
  }
}
