const byId = (id) => document.getElementById(id);
const dialog = byId("dog-booth");
const open = byId("booth-open");
const frame = byId("booth-frame");
const video = byId("booth-video");
const overlay = byId("booth-overlay");
const canvas = byId("booth-canvas");
const ctx = canvas.getContext("2d", { alpha: false });
const size = byId("booth-size");
const say = (message) => { byId("booth-status").textContent = message; };
let stream, photo, dog, dogTask, cachedCutout, generation = 0, sourceRequest = 0;
let downloads = new Set();

function imageFrom(src) {
  const image = new Image();
  image.src = src;
  return image.decode().then(() => image);
}

function asData(blob) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
}

function newCanvas(w, h) {
  return Object.assign(document.createElement("canvas"), { width: w, height: h });
}

function clamp01(n) { return Math.max(0, Math.min(n, 1)); }

// This fixed portrait has a navy studio backdrop and warm fur. Key the backdrop
// at the edges only; cool detail inside the face and chest stays untouched.
async function portraitCutout(href) {
  if (!cachedCutout) cachedCutout = (async () => {
    const img = await imageFrom(href);
    const plate = newCanvas(1024, 1536);
    const layer = plate.getContext("2d", { willReadFrequently: true });
    layer.drawImage(img, 0, 0, plate.width, plate.height);
    const pixels = layer.getImageData(0, 0, plate.width, plate.height);
    const d = pixels.data;
    for (let y = 0; y < plate.height; y++) {
      for (let x = 0; x < plate.width; x++) {
        const i = (y * plate.width + x) * 4;
        if (y >= 300 && x >= 245 && x <= 779) continue;
        if (y >= 1140) continue;
        const warmth = clamp01((d[i] - d[i + 2] + 5) / 24);
        const t = warmth * warmth * (3 - 2 * warmth);
        d[i + 3] = Math.round(255 * t);
      }
    }
    layer.putImageData(pixels, 0, 0);
    return plate.toDataURL("image/png");
  })().catch((error) => { cachedCutout = null; throw error; });
  return cachedCutout;
}

async function snapshotDog() {
  const source = byId("composition");
  const svg = source.cloneNode(true);
  svg.setAttribute("width", "1024");
  svg.setAttribute("height", "1536");
  svg.querySelector("#effects-layer")?.remove();
  for (const group of svg.querySelectorAll(".arrival")) group.removeAttribute("class");
  await Promise.all([...svg.querySelectorAll("image")].map(async (img) => {
    const src = new URL(img.getAttribute("href"), location.href);
    if (src.origin !== location.origin) throw Error("Portrait asset origin");
    const data = img.id === "base" ? await portraitCutout(src.href) : await (async () => {
      const response = await fetch(src, { credentials: "same-origin" });
      if (!response.ok) throw Error("Portrait asset unavailable");
      return asData(await response.blob());
    })();
    img.setAttribute("href", data);
  }));
  const xml = new XMLSerializer().serializeToString(svg);
  const url = URL.createObjectURL(new Blob([xml], { type: "image/svg+xml;charset=utf-8" }));
  try {
    const rendered = await imageFrom(url);
    const cropped = newCanvas(1024, 1328);
    const brush = cropped.getContext("2d");
    brush.drawImage(rendered, 0, -208);
    // Feather the side edges into the photo just above the lower corners.
    brush.globalCompositeOperation = "destination-in";
    const fade = brush.createLinearGradient(0, 0, cropped.width, 0);
    fade.addColorStop(0, "transparent"); fade.addColorStop(.023, "black");
    fade.addColorStop(.977, "black"); fade.addColorStop(1, "transparent");
    brush.fillStyle = fade; brush.fillRect(0, 0, cropped.width, cropped.height);
    return imageFrom(cropped.toDataURL("image/png"));
  } finally { URL.revokeObjectURL(url); }
}

function side() { return dialog.querySelector('input[name="booth-side"]:checked').value; }

function cover(brush, image, w, h, mirrored) {
  const sw = image.videoWidth || image.naturalWidth || image.width;
  const sh = image.videoHeight || image.naturalHeight || image.height;
  const scale = Math.max(w / sw, h / sh);
  brush.save();
  if (mirrored) { brush.translate(w, 0); brush.scale(-1, 1); }
  brush.drawImage(image, (w - sw * scale) / 2, (h - sh * scale) / 2, sw * scale, sh * scale);
  brush.restore();
}

function stamp(brush, w, h, opposite) {
  const sw = 342, sh = 151;
  brush.save();
  brush.translate(opposite === "left" ? 32 : w - sw - 32, h - sh - 35);
  brush.fillStyle = "#fff4df";
  brush.strokeStyle = "#80602c";
  brush.lineWidth = 5;
  brush.beginPath();
  brush.roundRect(0, 0, sw, sh, 18);
  brush.fill(); brush.stroke();
  brush.strokeStyle = "#b38b50"; brush.lineWidth = 2; brush.setLineDash([5, 5]);
  brush.strokeRect(10, 10, sw - 20, sh - 20); brush.setLineDash([]);
  brush.textAlign = "center";
  brush.direction = "rtl";
  brush.fillStyle = "#17233c"; brush.font = '700 21px "Geeza Pro", "Noto Sans Arabic", Tahoma, Arial, sans-serif';
  brush.fillText("توقيع النجمة", 171, 39, 290);
  brush.font = '700 46px "Geeza Pro", "Noto Sans Arabic", Tahoma, Arial, sans-serif';
  brush.fillText("دوغ", 159, 94, 180);
  brush.fillStyle = "#63471d"; brush.font = '650 18px "Geeza Pro", "Noto Sans Arabic", Tahoma, Arial, sans-serif';
  brush.fillText("© دوغ · بختم النجمة", 171, 131, 290);
  for (const [x, y, rx, ry] of [[251, 87, 14, 10],[234, 74, 5, 8],[246, 65, 5, 7],[258, 64, 5, 7],[270, 73, 5, 8]]) {
    brush.beginPath(); brush.ellipse(x, y, rx, ry, 0, 0, 2 * Math.PI); brush.fill();
  }
  brush.restore();
}

function draw() {
  if (!photo || !dog) return;
  const w = canvas.width, h = canvas.height;
  cover(ctx, photo, w, h, false);
  const dw = w * Number(size.value) / 100;
  const dh = dw * dog.naturalHeight / dog.naturalWidth;
  ctx.save();
  ctx.shadowColor = "rgba(10,12,22,.40)"; ctx.shadowBlur = 22; ctx.shadowOffsetX = side() === "left" ? 4 : -4;
  ctx.drawImage(dog, side() === "left" ? 0 : w - dw, h - dh, dw, dh);
  ctx.restore();
  stamp(ctx, w, h, side() === "left" ? "right" : "left");
}

function adjust() {
  overlay.dataset.side = side();
  overlay.style.setProperty("--dog-size", size.value + "%");
  draw();
}

function stopCamera() {
  stream?.getTracks().forEach((track) => track.stop());
  stream = null;
  video.pause(); video.srcObject = null;
}

function mode(name) {
  frame.dataset.mode = name;
  for (const [id, show] of Object.entries({
    "booth-video": name === "camera",
    "booth-overlay": name === "camera" && Boolean(dog),
    "booth-canvas": name === "photo",
    "booth-placeholder": name === "empty",
    "booth-position": name !== "empty",
    "booth-snap": name === "camera",
    "booth-save": name === "photo",
  })) byId(id).hidden = !show;
}

async function camera() {
  const request = ++sourceRequest;
  stopCamera();
  if (!navigator.mediaDevices?.getUserMedia) {
    say("المعاينة المباشرة ما تشتغل هنا. استخدموا كاميرا الجوال أو اختاروا صورة.");
    byId("booth-native").hidden = false;
    return;
  }
  say("اسمحوا للكاميرا تشتغل عشان تشوفون معاينة السيلفي.");
  try {
    const feed = await navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: "user" }, width: { ideal: 1280 } }, audio: false });
    if (!dialog.open || request !== sourceRequest) {
      feed.getTracks().forEach((track) => track.stop());
      return;
    }
    stream = feed; video.srcObject = feed;
    await video.play();
    if (!dialog.open || request !== sourceRequest) return;
    mode("camera"); adjust();
    say("خلّوا دوغ على طرف ووقفوا بالطرف الثاني، وبعدين خذوا الصورة.");
  } catch {
    if (request !== sourceRequest || !dialog.open) return;
    stopCamera();
    byId("booth-native").hidden = false;
    say("ما قدرنا نفتح الكاميرا. استخدموا كاميرا الجوال أو اختاروا صورة.");
  }
}

async function photoReady(source, request) {
  try {
    await dogTask;
    if (!dialog.open || request !== sourceRequest) return;
    stopCamera(); photo = source; mode("photo"); adjust();
    say("صورتكم جاهزة. عدّلوا حجم دوغ أو مكانها، وبعدين نزّلوا الصورة بصيغة JPEG.");
    byId("booth-save").focus();
  } catch {
    if (request !== sourceRequest || !dialog.open) return;
    say("ما ظهرت طلّة دوغ. سكّروا ركن التصوير وجرّبوا مرّة ثانية لا ظهرت الرسمة.");
  }
}

byId("booth-snap").addEventListener("click", () => {
  if (!video.videoWidth) { say("الكاميرا للحين تجهّز."); return; }
  const selfie = newCanvas(canvas.width, canvas.height);
  cover(selfie.getContext("2d"), video, selfie.width, selfie.height, true);
  stopCamera(); mode("empty"); say("نضيف دوغ لصورتكم…");
  void photoReady(selfie, ++sourceRequest);
});

async function loadFile(input) {
  const file = input.files?.[0]; input.value = "";
  if (!file) return;
  const request = ++sourceRequest;
  if (/svg/i.test(file.type) || /\.svgz?$/i.test(file.name) || file.size > 40 * 1024 * 1024) {
    say("اختاروا صورة عادية حجمها ٤٠ ميغابايت أو أقل. صيغتا JPEG وPNG هنّ الأنسب.");
    return;
  }
  const url = URL.createObjectURL(file);
  say("نفتح صورتكم على هالجهاز…");
  try { await photoReady(await imageFrom(url), request); }
  catch {
    if (dialog.open && request === sourceRequest) say("ما انفتحت هالصورة. جرّبوا صورة بصيغة JPEG أو PNG.");
  } finally { URL.revokeObjectURL(url); }
}

for (const [button, input] of [["booth-upload", "booth-file"], ["booth-native", "booth-capture"]]) {
  byId(button).addEventListener("click", () => byId(input).click());
  byId(input).addEventListener("change", () => void loadFile(byId(input)));
}
byId("booth-camera").addEventListener("click", () => void camera());
byId("booth-position").addEventListener("input", adjust);
byId("booth-save").addEventListener("click", () => {
  if (!photo || !dog) return;
  const current = generation;
  canvas.toBlob((blob) => {
    if (!dialog.open || generation !== current) return;
    if (!blob) { say("ما قدرنا نجهّز الصورة بصيغة JPEG. جرّبوا مرّة ثانية."); return; }
    const url = URL.createObjectURL(blob);
    downloads.add(url);
    const link = document.createElement("a");
    link.href = url; link.download = "dog-diva-approved.jpg";
    document.body.append(link); link.click(); link.remove();
    setTimeout(() => { URL.revokeObjectURL(url); downloads.delete(url); }, 60000);
    say("الصورة جاهزة للتنزيل بصيغة JPEG.");
  }, "image/jpeg", .93);
});
byId("booth-close").addEventListener("click", () => dialog.close());
dialog.addEventListener("close", () => {
  ++generation; ++sourceRequest;
  stopCamera(); photo = null; dog = null; dogTask = null;
  overlay.removeAttribute("src");
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  mode("empty"); say("");
  open.focus();
});
window.addEventListener("pagehide", () => {
  stopCamera();
  downloads.forEach((url) => URL.revokeObjectURL(url));
  downloads.clear();
});
open.addEventListener("click", () => {
  const current = ++generation;
  dialog.showModal(); mode("empty");
  byId("booth-native").hidden = !navigator.maxTouchPoints && !!navigator.mediaDevices?.getUserMedia;
  say("نجهّز دوغ للقطة المقرّبة…");
  dogTask = snapshotDog().then((cutout) => {
    if (generation === current && dialog.open) {
      dog = cutout; overlay.src = cutout.src;
      if (frame.dataset.mode === "camera") mode("camera");
      adjust();
      if (byId("booth-status").textContent === "نجهّز دوغ للقطة المقرّبة…") say("");
    }
    return cutout;
  });
  dogTask.catch(() => {
    if (generation === current && dialog.open) say("ما ظهرت طلّة دوغ. سكّروا ركن التصوير وجرّبوا مرّة ثانية.");
  });
});
const interactive = byId("interactive");
const baseError = byId("base-error");
function syncOpen() { open.hidden = interactive.hidden || !baseError.hidden; }
const observer = new MutationObserver(syncOpen);
for (const element of [interactive, baseError]) observer.observe(element, { attributes: true, attributeFilter: ["hidden"] });
syncOpen();
