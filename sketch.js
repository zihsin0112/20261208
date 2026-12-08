const SERVER_URL = 'https://cfchen58.synology.me:3443';

let players = {};
let myId = null;
let lastMoveSentAt = 0;

function initMultiplayer(roomName = 'class-room', playerName = 'Player') {
  MP.connect(SERVER_URL, {
    room: roomName,
    name: playerName
  });

  // 監聽線上玩家清單與位置/狀態更新
  MP.on('players', (playerList) => {
    players = playerList || {};
    if (MP.id) {
      myId = MP.id;
    }
  });

  // 監聽自訂訊息（例如答題、事件或互動同步）
  MP.onMessage((msg) => {
    if (!msg || !msg.type) return;
    handleRemoteMessage(msg);
  });
}

// 玩家移動時呼叫（建議節流，例如每 50ms 傳送一次）
function syncPlayerMove(x, y, extra = {}) {
  const now = millis();
  if (now - lastMoveSentAt < 50) return;
  lastMoveSentAt = now;

  MP.move({ x, y, ...extra });
}

// 發送聊天訊息
function sendChatMessage(text) {
  const trimmed = (text || '').trim();
  if (!trimmed) return;
  MP.chat(trimmed);
}

// 同步關卡或作答進度
function syncProgress(progressData) {
  MP.progress(progressData);
}

// 發送自訂事件訊息
function sendCustomEvent(type, payload = {}) {
  MP.send({ type, ...payload });
}

function handleRemoteMessage(msg) {
  // 依你的遊戲或測驗事件處理遠端訊息
  // 例如：if (msg.type === 'quiz_answered') { ... }
}