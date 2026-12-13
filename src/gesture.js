// 手势识别：MediaPipe Hand Landmarker，21 个手部关键点
// 输出两件事：手的姿势（open 张开 / fist 握拳）和手掌中心位置（0~1，已镜像）。
// MediaPipe 体积较大，点「手势控制」时才下载

const WASM = 'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@1.2.3/wasm';
const MODEL = 'https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task';

const TIPS = [8, 12, 16, 20];   // 食指、中指、无名指、小指指尖
const PIPS = [6, 10, 14, 18];   // 对应的第二关节
const STABLE_FRAMES = 4;        // 同一姿势连续出现几帧才算数，防止误触
const LABEL = { open: '张开手掌 · 散开', fist: '握拳 · 聚合', pinch: '捏合 · 打开照片', other: '已识别到手', none: '把手放到镜头前' };

const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y, (a.z - b.z) * 0.5);

export function classify(lm) {
  const wrist = lm[0];
  // 捏合：拇指尖和食指尖碰在一起
  if (dist(lm[4], lm[8]) < dist(lm[0], lm[9]) * 0.28) return 'pinch';
  let extended = 0;
  for (let i = 0; i < 4; i++) {
    if (dist(lm[TIPS[i]], wrist) > dist(lm[PIPS[i]], wrist) * 1.12) extended++;
  }
  if (extended >= 4) return 'open';
  if (extended === 0) return 'fist';
  return 'other';
}

async function createLandmarker() {
  const { FilesetResolver, HandLandmarker } = await import('@mediapipe/tasks-vision');
  const files = await FilesetResolver.forVisionTasks(WASM);
  const opts = (delegate) => ({
    baseOptions: { modelAssetPath: MODEL, delegate },
    runningMode: 'VIDEO', numHands: 1,
    minHandDetectionConfidence: 0.6, minHandPresenceConfidence: 0.6, minTrackingConfidence: 0.5,
  });
  try { return await HandLandmarker.createFromOptions(files, opts('GPU')); }
  catch { return await HandLandmarker.createFromOptions(files, opts('CPU')); }
}

export async function startGesture({ video, canvas, label, onPose, onHand }) {
  if (!navigator.mediaDevices?.getUserMedia) throw Object.assign(new Error('no mediaDevices'), { name: 'SecurityError' });

  // 先请求摄像头，用户能立刻看到授权弹窗；模型同时下载
  const [stream, landmarker] = await Promise.all([
    navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user', width: { ideal: 640 }, height: { ideal: 480 } }, audio: false }),
    createLandmarker(),
  ]);
  video.srcObject = stream;
  await video.play();

  const ctx = canvas.getContext('2d');
  let running = true, lastTime = -1, raw = 'none', count = 0, stable = 'none';
  const smooth = { x: 0.5, y: 0.5, ready: false };
  label.textContent = LABEL.none;

  function draw(lm) {
    canvas.width = canvas.clientWidth * devicePixelRatio;
    canvas.height = canvas.clientHeight * devicePixelRatio;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    if (!lm) return;
    ctx.fillStyle = '#f2c76a';
    for (const p of lm) {
      ctx.beginPath();
      ctx.arc(p.x * canvas.width, p.y * canvas.height, 2.2 * devicePixelRatio, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function loop() {
    if (!running) return;
    if (video.readyState >= 2 && video.currentTime !== lastTime) {
      lastTime = video.currentTime;
      const res = landmarker.detectForVideo(video, performance.now());
      const lm = res.landmarks && res.landmarks[0];
      draw(lm);

      const pose = lm ? classify(lm) : 'none';
      count = pose === raw ? count + 1 : 1;
      raw = pose;
      if (count >= STABLE_FRAMES && pose !== stable) {
        stable = pose;
        label.textContent = LABEL[pose];
        if (pose === 'open' || pose === 'fist' || pose === 'pinch') onPose(pose, { x: smooth.x, y: smooth.y });
      }

      if (lm) {
        // 手掌中心 = 手腕和中指根部的中点；画面是镜像的，所以 x 取反
        const x = 1 - (lm[0].x + lm[9].x) / 2, y = (lm[0].y + lm[9].y) / 2;
        if (!smooth.ready) { smooth.x = x; smooth.y = y; smooth.ready = true; }
        smooth.x += (x - smooth.x) * 0.25;
        smooth.y += (y - smooth.y) * 0.25;
        // 中间留一块“死区”，手放在中间时树不会乱转
        const dx = smooth.x - 0.5;
        onHand({ x: 0.5 + Math.sign(dx) * Math.max(0, Math.abs(dx) - 0.08), y: smooth.y, rawX: smooth.x });
      } else {
        smooth.ready = false;
        onHand(null);
      }
    }
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);

  return {
    stop() {
      running = false;
      stream.getTracks().forEach((t) => t.stop());
      video.srcObject = null;
      landmarker.close();
      draw(null);
    },
  };
}
