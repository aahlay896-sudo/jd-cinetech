
import { FFmpeg } from '@ffmpeg/ffmpeg';
import { toBlobURL } from '@ffmpeg/util';
import JSZip from 'jszip';
import './style.css';

const app = document.querySelector('#app');

app.innerHTML = `
<div class="app-shell">
  <aside class="sidebar">
    <div class="brand">
      <div class="brand-mark">JD</div>
      <div class="brand-copy">
        <div class="brand-name">JD CineTech</div>
        <div class="brand-sub">CREATIVE STUDIO</div>
      </div>
    </div>
    <nav>
      <div class="nav-label">WORKSPACE</div>
      <button class="nav-item active" type="button">
        <span class="nav-text">▶ Video Splitter</span>
      </button>
    </nav>
    <div class="sidebar-bottom">
      <div class="local-note">
        <div class="local-note-head"><span class="dot"></span> Local processing</div>
        <p>သင့် Video ကို Server သို့ Upload မလုပ်ပါ။ Browser ထဲမှာပဲ ဖြတ်တောက်ပါသည်။</p>
      </div>
    </div>
  </aside>

  <main class="content">
    <div class="topbar">
      <div class="breadcrumb">JD CineTech / <strong>Video Splitter</strong></div>
      <div class="top-actions"><span class="status-pill"><span class="dot"></span> Free Studio</span></div>
    </div>

    <section class="hero">
      <div>
        <div class="eyebrow"><span class="dot"></span> VIDEO TOOLS</div>
        <h1>Smart Video Splitter</h1>
        <p>ဗီဒီယိုတစ်ဖိုင်ကို သတ်မှတ်ထားသော မိနစ်အလိုက် အပိုင်းများစွာ အလိုအလျောက် ခွဲပါ။</p>
      </div>
      <div class="hero-tag">✦ No monthly server fee</div>
    </section>

    <section class="workspace">
      <div class="card">
        <div class="card-head">
          <div>
            <div class="card-title">① Video ဖိုင်ရွေးပါ</div>
            <div class="card-subtitle">MP4 · M4V · MOV</div>
          </div>
          <span class="status-pill"><span class="dot"></span> Private</span>
        </div>

        <div class="card-body">
          <div class="upload-zone" id="dropZone" role="button" tabindex="0">
            <div class="upload-icon">↑</div>
            <div class="upload-main">Video ဖိုင်ကို ဒီနေရာမှာ ဆွဲထည့်ပါ</div>
            <div class="upload-hint">သို့မဟုတ် အောက်က ခလုတ်ကိုနှိပ်ပြီး Computer ထဲမှ ရွေးပါ</div>
            <button class="primary-btn btn-small" id="chooseBtn" type="button">Browse Video</button>
            <div class="file-types"><span>MP4</span><span>M4V</span><span>MOV</span></div>
            <input class="hidden" id="fileInput" type="file" accept=".mp4,.m4v,.mov,video/mp4,video/quicktime">
          </div>

          <div class="file-summary hidden" id="fileSummary">
            <div>
              <div class="file-name" id="fileName"></div>
              <div class="file-meta" id="fileSize"></div>
            </div>
            <button class="ghost-btn btn-small" id="removeBtn" type="button">ဖယ်ရှားမယ်</button>
          </div>

          <div class="preview-wrap">
            <div class="preview-top">
              <span>VIDEO PREVIEW</span>
              <span id="previewState">No video selected</span>
            </div>
            <div class="empty-preview" id="emptyPreview">Video ရွေးလိုက်ပါက Preview ဒီနေရာမှာ ပေါ်လာပါမယ်</div>
            <video id="videoPreview" class="hidden" controls playsinline></video>
          </div>

          <div class="info-grid">
            <div class="info-item"><div class="info-label">DURATION</div><div class="info-value" id="durationInfo">—</div></div>
            <div class="info-item"><div class="info-label">FILE SIZE</div><div class="info-value" id="sizeInfo">—</div></div>
            <div class="info-item"><div class="info-label">RESOLUTION</div><div class="info-value" id="resolutionInfo">—</div></div>
          </div>
        </div>
      </div>

      <div class="card">
        <div class="card-head">
          <div>
            <div class="card-title">② Split Settings</div>
            <div class="card-subtitle">တစ်ပိုင်းစီ ကြာချိန် သတ်မှတ်ပါ</div>
          </div>
          <span class="auto-label">AUTO</span>
        </div>

        <div class="card-body">
          <div class="setting-block">
            <label class="field-label">တစ်ပိုင်းကို ဘယ်နှမိနစ်ထားမလဲ?</label>
            <div class="part-options" id="minuteOptions">
              ${[1,2,3,4,5,6,7,8,9,10].map(n => `
                <label class="part-option">
                  <input type="radio" name="segmentMinutes" value="${n}" ${n === 3 ? 'checked' : ''}>
                  <span>${n} မိနစ်</span>
                </label>
              `).join('')}
            </div>

            <div class="split-estimate" id="splitEstimate">
              <div class="estimate-number" id="estimatedParts">—</div>
              <div>
                <strong>ခွဲထွက်မည့် အပိုင်းအရေအတွက်</strong>
                <p id="estimateDetail">Video အရင်ရွေးပါ။</p>
              </div>
            </div>

            <p class="setting-help">ရွေးချယ်ထားသော မိနစ်အလိုက် ခွဲပေးပါမယ်။ နောက်ဆုံးအပိုင်းမှာ ကျန်တဲ့အချိန်ကိုသာ ထည့်ပေးပါမယ်။</p>
          </div>

          <div class="setting-block">
            <label class="field-label">Cutting Mode</label>
            <div class="mode-chip">
              <div>
                <strong>Turbo · Stream Copy</strong>
                <span>ပြန်လည် Encode မလုပ်ပါ။ အရည်အသွေးမလျော့ဘဲ မြန်မြန်ဖြတ်နိုင်သည်။ Keyframe အလိုက် ဖြတ်တောက်ချိန် အနည်းငယ်ကွာနိုင်သည်။</span>
              </div>
            </div>
          </div>

          <button class="primary-btn full-btn" id="splitBtn" type="button" disabled>✂ Start Auto Split</button>

          <div class="progress-block hidden" id="progressBlock">
            <div class="progress-top">
              <span id="progressLabel">Preparing...</span>
              <strong id="progressPercent">0%</strong>
            </div>
            <div class="progress-track"><div class="progress-fill" id="progressFill"></div></div>
            <div class="status-text" id="statusText" aria-live="polite"></div>
          </div>

          <div class="notice">
            <strong>သတိပြုရန်</strong><br>
            Video ကို Server သို့ မပို့ပါ။ Browser ထဲတွင်သာ Processing လုပ်သည်။ ဖိုင်ကြီးများအတွက် RAM လုံလောက်သော Computer နှင့် Chrome/Edge အသစ်ကို အသုံးပြုပါ။
          </div>
        </div>
      </div>
    </section>

    <section class="card results hidden" id="resultsCard">
      <div class="card-head">
        <div>
          <div class="card-title">③ Split Results</div>
          <div class="card-subtitle" id="resultSummary">အပိုင်းများ အသင့်ဖြစ်ပါပြီ</div>
        </div>
        <button class="primary-btn btn-small" id="zipBtn" type="button">↓ Download All · ZIP</button>
      </div>
      <div class="card-body">
        <div class="result-list" id="resultList"></div>
        <div class="notice">Download လုပ်ပြီးပါက Clear & Start New ကိုနှိပ်ပြီး နောက် Video ကို စတင်နိုင်ပါတယ်။</div>
        <div class="clear-row">
          <button class="ghost-btn btn-small" id="clearBtn" type="button">Clear & Start New</button>
        </div>
      </div>
    </section>

    <div class="footer">
      <span>© 2026 JD CineTech Studio · Built for creators</span>
      <span>Video stays on your device · No account required</span>
    </div>
  </main>
</div>
<div class="toast hidden" id="toast" role="status"></div>
`;

const $ = selector => document.querySelector(selector);
const fileInput = $('#fileInput');
const dropZone = $('#dropZone');
const videoPreview = $('#videoPreview');
const ffmpeg = new FFmpeg();

let selectedFile = null;
let videoDuration = 0;
let videoWidth = 0;
let videoHeight = 0;
let ffmpegLoaded = false;
let isProcessing = false;
let inputMounted = false;
let currentResults = [];
let toastTimer = null;
let lastLog = '';

function showToast(message, isError = false) {
  const toast = $('#toast');
  toast.textContent = message;
  toast.classList.toggle('error', isError);
  toast.classList.remove('hidden');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.add('hidden'), 4200);
}

function formatTime(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) return '—';
  const total = Math.floor(seconds);
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  return h > 0
    ? `${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`
    : `${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
}

function formatSize(bytes) {
  if (!Number.isFinite(bytes)) return '—';
  const units = ['B','KB','MB','GB','TB'];
  let value = bytes;
  let unit = 0;
  while (value >= 1024 && unit < units.length - 1) {
    value /= 1024;
    unit++;
  }
  return `${value.toFixed(unit === 0 ? 0 : 2)} ${units[unit]}`;
}

function safeBaseName(name) {
  return name.replace(/\.[^.]+$/, '')
    .replace(/[\\/:*?"<>|]/g, '_')
    .slice(0, 100) || 'video';
}

function selectedMinutes() {
  return Number(document.querySelector('input[name="segmentMinutes"]:checked')?.value || 3);
}

function getEstimatedParts() {
  if (!videoDuration || !Number.isFinite(videoDuration)) return 0;
  return Math.ceil(videoDuration / (selectedMinutes() * 60));
}

function updateEstimate() {
  const minutes = selectedMinutes();
  const parts = getEstimatedParts();

  if (!videoDuration) {
    $('#estimatedParts').textContent = '—';
    $('#estimateDetail').textContent = `${minutes} မိနစ်စီ ခွဲရန် ရွေးထားသည်။ Video အရင်ရွေးပါ။`;
    $('#splitBtn').disabled = true;
    return;
  }

  $('#estimatedParts').textContent = `${parts} ပိုင်း`;
  $('#estimateDetail').textContent =
    `${formatTime(videoDuration)} Video ကို ${minutes} မိနစ်စီ ခွဲပါမည်။`;

  $('#splitBtn').disabled = isProcessing || !selectedFile || parts < 1;
}

function setProgress(percent, label, detail) {
  const value = Math.max(0, Math.min(100, percent));
  $('#progressBlock').classList.remove('hidden');
  $('#progressFill').style.width = `${value}%`;
  $('#progressPercent').textContent = `${Math.round(value)}%`;
  $('#progressLabel').textContent = label;
  $('#statusText').textContent = detail || '';
}

function toggleProcessing(active) {
  isProcessing = active;
  $('#chooseBtn').disabled = active;
  $('#removeBtn').disabled = active;
  document.querySelectorAll('input[name="segmentMinutes"]').forEach(input => {
    input.disabled = active;
  });
  updateEstimate();
}

function resetMetadata() {
  videoDuration = 0;
  videoWidth = 0;
  videoHeight = 0;
  $('#durationInfo').textContent = '—';
  $('#sizeInfo').textContent = '—';
  $('#resolutionInfo').textContent = '—';
  updateEstimate();
}

function loadSelectedFile(file) {
  if (!file || isProcessing) return;

  const extension = file.name.split('.').pop()?.toLowerCase();
  if (!['mp4','m4v','mov'].includes(extension)) {
    showToast('MP4, M4V သို့မဟုတ် MOV ဖိုင်ကိုသာ ရွေးပါ။', true);
    return;
  }

  selectedFile = file;

  if (ffmpegLoaded) {
    currentResults.forEach(item => ffmpeg.deleteFile(item.path).catch(() => {}));
  }
  currentResults = [];
  $('#resultsCard').classList.add('hidden');
  $('#fileSummary').classList.remove('hidden');
  $('#fileName').textContent = file.name;
  $('#fileSize').textContent = `${formatSize(file.size)} · ${extension.toUpperCase()}`;
  $('#sizeInfo').textContent = formatSize(file.size);
  $('#previewState').textContent = 'Loading preview...';
  $('#emptyPreview').classList.remove('hidden');
  $('#emptyPreview').textContent = 'Video အချက်အလက်ကို ဖတ်နေပါသည်...';

  videoPreview.classList.add('hidden');
  if (videoPreview.src) URL.revokeObjectURL(videoPreview.src);
  videoPreview.removeAttribute('src');

  const localUrl = URL.createObjectURL(file);
  videoPreview.src = localUrl;

  videoPreview.onloadedmetadata = () => {
    videoDuration = videoPreview.duration;
    videoWidth = videoPreview.videoWidth;
    videoHeight = videoPreview.videoHeight;

    if (!Number.isFinite(videoDuration) || videoDuration <= 0) {
      $('#previewState').textContent = 'Metadata unavailable';
      $('#emptyPreview').textContent = 'ဒီ Browser က Video ကြာချိန်ကို မဖတ်နိုင်ပါ။';
      resetMetadata();
      return;
    }

    $('#durationInfo').textContent = formatTime(videoDuration);
    $('#resolutionInfo').textContent = `${videoWidth} × ${videoHeight}`;
    $('#sizeInfo').textContent = formatSize(file.size);
    $('#previewState').textContent = 'Ready';
    $('#emptyPreview').classList.add('hidden');
    videoPreview.classList.remove('hidden');
    updateEstimate();
  };

  videoPreview.onerror = () => {
    $('#previewState').textContent = 'Preview not supported';
    $('#emptyPreview').textContent = 'ဒီဖိုင်ကို Browser Preview မပြနိုင်ပါ။ MP4 (H.264) ဖြင့် စမ်းကြည့်ပါ။';
    $('#emptyPreview').classList.remove('hidden');
    videoPreview.classList.add('hidden');
    resetMetadata();
    showToast('Browser က ဒီ Video Preview ကို ဖတ်မရပါ။', true);
  };

  $('#progressBlock').classList.add('hidden');
  updateEstimate();
}

async function loadFFmpeg() {
  if (ffmpegLoaded) return;

  setProgress(3, 'FFmpeg ကို စတင်တင်နေသည်...', 'ပထမဆုံးအကြိမ်တွင် Video Engine ဖိုင်များကို Internet မှ ရယူပါမည်။');

  const baseURL = 'https://cdn.jsdelivr.net/npm/@ffmpeg/core@0.12.10/dist/esm';

  ffmpeg.on('log', ({ message }) => {
    lastLog = message;
  });

  await ffmpeg.load({
    coreURL: await toBlobURL(`${baseURL}/ffmpeg-core.js`, 'text/javascript'),
    wasmURL: await toBlobURL(`${baseURL}/ffmpeg-core.wasm`, 'application/wasm')
  });

  ffmpegLoaded = true;
}

async function ensureDir(path) {
  try {
    await ffmpeg.createDir(path);
  } catch (error) {
    // Directory may already exist.
  }
}

async function mountInput(file) {
  await ensureDir('/input');
  await ensureDir('/output');
  await ffmpeg.mount('WORKERFS', { files: [file] }, '/input');
  inputMounted = true;
  return `/input/${file.name}`;
}

async function cleanupMountedInput() {
  if (inputMounted) {
    try {
      await ffmpeg.unmount('/input');
    } catch (error) {}
    inputMounted = false;
  }
}

async function runSplit() {
  if (!selectedFile || !videoDuration || isProcessing) return;

  const minutes = selectedMinutes();
  const segmentSeconds = minutes * 60;
  const parts = getEstimatedParts();

  if (!parts) return;

  toggleProcessing(true);
  $('#resultsCard').classList.add('hidden');
  currentResults = [];
  lastLog = '';

  const sourceName = safeBaseName(selectedFile.name);
  const outputPaths = [];

  try {
    await loadFFmpeg();

    setProgress(12, 'Video ဖိုင်ကို ပြင်ဆင်နေသည်...', 'Browser ထဲမှာပဲ လုပ်ဆောင်နေပါသည်။');
    const inputPath = await mountInput(selectedFile);

    for (let index = 0; index < parts; index++) {
      const start = index * segmentSeconds;
      const remaining = videoDuration - start;
      const segmentDuration = Math.min(segmentSeconds, remaining);

      if (segmentDuration <= 0) break;

      const outputName = `${sourceName}_Part_${String(index + 1).padStart(2,'0')}.mp4`;
      const outputPath = `/output/${outputName}`;
      const progress = 15 + (index / parts) * 78;

      setProgress(
        progress,
        `Part ${index + 1} / ${parts} ကို ဖြတ်နေသည်...`,
        `Start ${formatTime(start)} · Duration ${formatTime(segmentDuration)}`
      );

      const args = [];
      if (start > 0) args.push('-ss', start.toFixed(3));

      args.push(
        '-i', inputPath,
        '-t', segmentDuration.toFixed(3),
        '-map', '0:v:0',
        '-map', '0:a?',
        '-c', 'copy',
        '-avoid_negative_ts', 'make_zero',
        '-movflags', '+faststart',
        outputPath
      );

      const exitCode = await ffmpeg.exec(args);

      if (exitCode !== 0) {
        throw new Error(`Part ${index + 1} မှာ FFmpeg error ဖြစ်နေပါတယ်။ ${lastLog.slice(-220)}`);
      }

      outputPaths.push({
        name: outputName,
        path: outputPath,
        index: index + 1,
        start,
        duration: segmentDuration
      });
    }

    setProgress(96, 'ရလဒ်များကို စစ်ဆေးနေသည်...', 'Split ပြီးသော Video များကို ပြင်ဆင်နေပါသည်။');

    for (const item of outputPaths) {
      const stat = await ffmpeg.readFile(item.path);
      currentResults.push({ ...item, size: stat.byteLength });
    }

    renderResults();
    setProgress(100, 'ပြီးပါပြီ!', `${currentResults.length} ပိုင်း ခွဲပြီးပါပြီ။`);
    showToast(`${currentResults.length} ပိုင်း ခွဲပြီးပါပြီ။`);

  } catch (error) {
    console.error(error);
    const message = error?.message || 'မသိသော Error ဖြစ်နေပါတယ်။';
    setProgress(0, 'လုပ်ဆောင်မှု မအောင်မြင်ပါ', message);
    showToast(`Split မလုပ်နိုင်ပါ: ${message.slice(0,180)}`, true);
  } finally {
    await cleanupMountedInput();
    toggleProcessing(false);
  }
}

async function readOutput(item) {
  const data = await ffmpeg.readFile(item.path);
  if (!(data instanceof Uint8Array)) throw new Error('Output data format မမှန်ပါ။');
  return new Blob([data], { type: 'video/mp4' });
}

function triggerDownload(blob, fileName) {
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = fileName;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  setTimeout(() => URL.revokeObjectURL(url), 60000);
}

function renderResults() {
  $('#resultsCard').classList.remove('hidden');
  $('#resultSummary').textContent = `${currentResults.length} ပိုင်း · တစ်ပိုင်းချင်း Download လုပ်နိုင်သည်`;

  const list = $('#resultList');
  list.innerHTML = '';

  currentResults.forEach(item => {
    const row = document.createElement('div');
    row.className = 'result-row';

    const index = document.createElement('div');
    index.className = 'result-index';
    index.textContent = String(item.index).padStart(2,'0');

    const details = document.createElement('div');
    const name = document.createElement('div');
    name.className = 'result-name';
    name.textContent = item.name;

    const meta = document.createElement('div');
    meta.className = 'result-meta';
    meta.textContent = `${formatSize(item.size)} · ${formatTime(item.duration)} ခန့်`;
    details.append(name, meta);

    const actions = document.createElement('div');
    actions.className = 'result-actions';

    const previewButton = document.createElement('button');
    previewButton.className = 'ghost-btn btn-small';
    previewButton.type = 'button';
    previewButton.textContent = 'Preview';
    previewButton.addEventListener('click', () => previewPart(item));

    const downloadButton = document.createElement('button');
    downloadButton.className = 'secondary-btn btn-small';
    downloadButton.type = 'button';
    downloadButton.textContent = '↓ Download';
    downloadButton.addEventListener('click', () => downloadPart(item, downloadButton));

    actions.append(previewButton, downloadButton);
    row.append(index, details, actions);
    list.append(row);
  });

  const zipEstimate = currentResults.reduce((sum, item) => sum + item.size, 0);
  $('#zipBtn').disabled = zipEstimate > 500 * 1024 * 1024;
  $('#zipBtn').textContent = $('#zipBtn').disabled ? 'ZIP size too large' : '↓ Download All · ZIP';
}

async function previewPart(item) {
  try {
    showToast(`${item.name} ကို Preview ပြင်ဆင်နေပါတယ်...`);
    const blob = await readOutput(item);
    const url = URL.createObjectURL(blob);

    if (videoPreview.src?.startsWith('blob:')) URL.revokeObjectURL(videoPreview.src);

    videoPreview.src = url;
    videoPreview.classList.remove('hidden');
    $('#emptyPreview').classList.add('hidden');
    $('#previewState').textContent = `Preview · ${item.name}`;
    $('#previewWrap')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  } catch (error) {
    showToast(`Preview မရပါ: ${error.message}`, true);
  }
}

async function downloadPart(item, button) {
  const oldText = button.textContent;
  button.disabled = true;
  button.textContent = 'Preparing...';

  try {
    const blob = await readOutput(item);
    triggerDownload(blob, item.name);
    button.textContent = 'Downloaded';
  } catch (error) {
    showToast(`Download မအောင်မြင်ပါ: ${error.message}`, true);
    button.textContent = oldText;
  } finally {
    setTimeout(() => {
      button.disabled = false;
      button.textContent = oldText;
    }, 1800);
  }
}

async function downloadZip() {
  if (!currentResults.length || $('#zipBtn').disabled) return;

  const button = $('#zipBtn');
  button.disabled = true;
  button.textContent = 'Creating ZIP...';

  try {
    const zip = new JSZip();

    for (let index = 0; index < currentResults.length; index++) {
      const item = currentResults[index];
      setProgress(100, `ZIP ပြုလုပ်နေသည် ${index + 1}/${currentResults.length}`, 'ဖိုင်များကို ZIP ထဲသို့ ထည့်နေပါသည်။');
      const data = await ffmpeg.readFile(item.path);
      zip.file(item.name, data);
    }

    const blob = await zip.generateAsync(
      { type: 'blob', compression: 'STORE' },
      meta => {
        $('#statusText').textContent = `ZIP ပြုလုပ်မှု ${Math.round(meta.percent)}%`;
      }
    );

    triggerDownload(blob, `${safeBaseName(selectedFile?.name || 'video')}_Split_Parts.zip`);
    showToast('ZIP ဖိုင် အသင့်ဖြစ်ပါပြီ။');

  } catch (error) {
    showToast(`ZIP ပြုလုပ်မရပါ: ${error.message}`, true);
  } finally {
    button.disabled = false;
    button.textContent = '↓ Download All · ZIP';
  }
}

async function clearProject() {
  if (isProcessing) return;

  for (const item of currentResults) {
    try {
      await ffmpeg.deleteFile(item.path);
    } catch (error) {}
  }

  currentResults = [];
  selectedFile = null;
  resetMetadata();
  fileInput.value = '';

  $('#fileSummary').classList.add('hidden');
  $('#resultsCard').classList.add('hidden');
  $('#progressBlock').classList.add('hidden');
  $('#previewState').textContent = 'No video selected';
  $('#emptyPreview').textContent = 'Video ရွေးလိုက်ပါက Preview ဒီနေရာမှာ ပေါ်လာပါမယ်';
  $('#emptyPreview').classList.remove('hidden');

  videoPreview.pause();
  if (videoPreview.src) URL.revokeObjectURL(videoPreview.src);
  videoPreview.removeAttribute('src');
  videoPreview.classList.add('hidden');

  updateEstimate();
  showToast('Project ကို ရှင်းလင်းပြီးပါပြီ။');
}

// Events
$('#chooseBtn').addEventListener('click', event => {
  event.stopPropagation();
  fileInput.click();
});

dropZone.addEventListener('click', event => {
  if (event.target.closest('button')) return;
  fileInput.click();
});

dropZone.addEventListener('keydown', event => {
  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault();
    fileInput.click();
  }
});

fileInput.addEventListener('change', () => loadSelectedFile(fileInput.files?.[0]));
$('#removeBtn').addEventListener('click', clearProject);
$('#splitBtn').addEventListener('click', runSplit);
$('#zipBtn').addEventListener('click', downloadZip);
$('#clearBtn').addEventListener('click', clearProject);

document.querySelectorAll('input[name="segmentMinutes"]').forEach(input => {
  input.addEventListener('change', updateEstimate);
});

dropZone.addEventListener('dragover', event => {
  event.preventDefault();
  dropZone.classList.add('dragover');
});

dropZone.addEventListener('dragleave', () => {
  dropZone.classList.remove('dragover');
});

dropZone.addEventListener('drop', event => {
  event.preventDefault();
  dropZone.classList.remove('dragover');
  const file = event.dataTransfer?.files?.[0];
  if (file) loadSelectedFile(file);
});

window.addEventListener('beforeunload', () => {
  if (videoPreview.src?.startsWith('blob:')) URL.revokeObjectURL(videoPreview.src);
});

updateEstimate();
