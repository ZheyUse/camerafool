// CameraFool — playful, unnecessary complexity.
(() => {
  const devices = [
    'iPhone 17 Pro Max Ultra Hyper Edition',
    'iPhone 3G',
    'Nokia 3310',
    'Samsung Galaxy S1',
    'DSLR Professional Mode',
    'Potato Cam 0.3MP',
    'NASA Satellite Zoom Lens'
  ];

  const deviceSelect = document.getElementById('deviceSelect');
  const openBtn = document.getElementById('openBtn');
  const demoBtn = document.getElementById('demoBtn');
  const permissionModal = document.getElementById('permissionModal');
  const allowBtn = document.getElementById('allowBtn');
  const defAllowBtn = document.getElementById('defAllowBtn');
  const denyBtn = document.getElementById('denyBtn');
  const loadingOverlay = document.getElementById('loadingOverlay');
  const fakeProgress = document.getElementById('fakeProgress');
  const loaderText = document.getElementById('loaderText');
  const nativeFileInput = document.getElementById('nativeFileInput');
  const noCameraModal = document.getElementById('noCameraModal');
  const noCamClose = document.getElementById('noCamClose');

  const mirrorModal = document.getElementById('mirrorModal');
  const selectedDeviceLabel = document.getElementById('selectedDevice');
  const specDevice = document.getElementById('specDevice');
  const closeMirror = document.getElementById('closeMirror');
  const video = document.getElementById('video');
  const photoCanvas = document.getElementById('photoCanvas');
  const flash = document.getElementById('flash');
  const captureBtn = document.getElementById('captureBtn');
  const aiEnhanceBtn = document.getElementById('aiEnhanceBtn');
  const shutterBtn = document.getElementById('shutterBtn');
  const mirrorToggle = document.getElementById('mirrorToggle');
  const zoomRange = document.getElementById('zoomRange');
  const zoomVal = document.getElementById('zoomVal');
  const confidenceToggle = document.getElementById('confidenceToggle');
  const confidenceLabel = document.getElementById('confidenceLabel');
  const toast = document.getElementById('toast');
  const specsToggle = document.getElementById('specsToggle');
  const specsOverlay = document.getElementById('specsOverlay');
  const mirrorTypesBtn = document.getElementById('mirrorTypesBtn');
  const mirrorTypesModal = document.getElementById('mirrorTypesModal');
  const closeMirrorTypes = document.getElementById('closeMirrorTypes');
  const mirrorTypeButtons = document.querySelectorAll('.mirror-type');
  const statusText = document.getElementById('statusText');
  const mirrorModeLabel = document.getElementById('mirrorModeLabel');
  const proToggle = document.getElementById('proToggle');
  const proPanel = document.getElementById('proPanel');
  const brightnessRange = document.getElementById('brightnessRange');

  let stream = null;
  let mirrored = true;

  // populate devices
  devices.forEach(d => {
    const o = document.createElement('option');
    o.value = d;
    o.textContent = d;
    deviceSelect.appendChild(o);
  });

  function showPermission(){
    permissionModal.setAttribute('aria-hidden','false');
  }
  function hidePermission(){
    permissionModal.setAttribute('aria-hidden','true');
  }

  openBtn.addEventListener('click', () => {
    // Required prank flow: Open Mirror -> fake permission modal.
    showPermission();
  });
  demoBtn.addEventListener('click', () => {
    // Quick demo mode: skip permissions, show overlay and then video if available
    startDramaticStartup();
  });

  allowBtn.addEventListener('click', () => { hidePermission(); startDramaticStartup(launchDeviceCamera); });
  defAllowBtn.addEventListener('click', () => { hidePermission(); startDramaticStartup(launchDeviceCamera); });
  denyBtn.addEventListener('click', () => { hidePermission(); showToast('Access denied — but you still get the vibe.'); });

  function showNoCameraModal(){ if(noCameraModal) noCameraModal.setAttribute('aria-hidden','false'); }
  function hideNoCameraModal(){ if(noCameraModal) noCameraModal.setAttribute('aria-hidden','true'); }

  async function hasAnyCamera(){
    if (!(navigator.mediaDevices && typeof navigator.mediaDevices.enumerateDevices === 'function')) {
      return true;
    }
    try {
      const devs = await navigator.mediaDevices.enumerateDevices();
      return devs.some(d => d.kind === 'videoinput');
    } catch (e) {
      // If browser blocks enumeration before permission, don't hard-fail.
      return true;
    }
  }

  function openNativeCamera(){
    if(!nativeFileInput){ showToast('Native camera not supported.'); return; }
    nativeFileInput.value = '';
    nativeFileInput.capture = mirrored ? 'user' : 'environment';
    nativeFileInput.click();
  }

  async function launchDeviceCamera(){
    const hasCamera = await hasAnyCamera();
    if (!hasCamera) {
      showNoCameraModal();
      return;
    }

    const ua = navigator.userAgent || '';
    const isWindows = /Windows/i.test(ua);
    if (isWindows) {
      // Best-effort launch of the native Windows Camera app.
      window.location.href = 'microsoft.windows.camera:';
      return;
    }

    // Mobile and other platforms: native capture intent via file input.
    openNativeCamera();
  }

  if (nativeFileInput) {
    nativeFileInput.addEventListener('change', (e) => {
      const files = e.target.files;
      if (!files || files.length === 0) return;
      const file = files[0];
      const url = URL.createObjectURL(file);
      const img = new Image();
      img.onload = function(){
        const w = img.width, h = img.height;
        photoCanvas.width = w; photoCanvas.height = h;
        const ctx = photoCanvas.getContext('2d');
        video.style.display = 'none';
        photoCanvas.style.display = 'block';
        if(mirrored){ ctx.translate(w,0); ctx.scale(-1,1); }
        ctx.drawImage(img,0,0,w,h);
        if(mirrored){ ctx.setTransform(1,0,0,1,0,0); }
        selectedDeviceLabel.textContent = deviceSelect.value;
        specDevice.textContent = deviceSelect.value;
        mirrorModal.classList.remove('hidden');
        mirrorModal.setAttribute('aria-hidden','false');
        statusText.textContent = 'Captured (device camera)';
        showToast('Photo captured from device camera!');
        URL.revokeObjectURL(url);
      };
      img.src = url;
    });
  }

  if (noCamClose) noCamClose.addEventListener('click', ()=>{ hideNoCameraModal(); });

  function startDramaticStartup(onComplete = openCamera){
    loadingOverlay.classList.remove('hidden');
    loadingOverlay.setAttribute('aria-hidden','false');
    const steps = [
      'Initializing reflection engine…',
      'Checking face license…',
      'Calibrating mirror…',
      'Enhancing reflection quality…',
      'Contacting satellites…',
      'Access granted.'
    ];
    let i = 0;
    fakeProgress.style.width = '6%';
    function step(){
      loaderText.textContent = steps[i];
      fakeProgress.style.width = (6 + (i * 16)) + '%';
      i++;
      if(i < steps.length){
        setTimeout(step, 700 + Math.random()*800);
      } else {
        setTimeout(()=>{
          fakeProgress.style.width = '100%';
          setTimeout(()=>{
            loadingOverlay.classList.add('hidden');
            loadingOverlay.setAttribute('aria-hidden','true');
            onComplete();
          }, 600);
        }, 350);
      }
    }
    step();
  }

  async function openCamera(){
    selectedDeviceLabel.textContent = deviceSelect.value;
    specDevice.textContent = deviceSelect.value;
    statusText.textContent = 'Opening camera…';
    mirrorModal.classList.remove('hidden');
    mirrorModal.setAttribute('aria-hidden','false');

    try{
      stream = await navigator.mediaDevices.getUserMedia({video:{facingMode:'user'}, audio:false});
      video.srcObject = stream;
      await video.play();
      photoCanvas.style.display = 'none';
      video.style.display = 'block';
      applyTransforms();
      statusText.textContent = 'Live';
    }catch(err){
      console.error(err);
      showToast('Unable to access camera. Serve over HTTPS or allow permissions.');
      statusText.textContent = 'Camera blocked';
    }
  }

  closeMirror.addEventListener('click', () => {
    mirrorModal.classList.add('hidden');
    mirrorModal.setAttribute('aria-hidden','true');
    photoCanvas.style.display = 'none';
    video.style.display = 'block';
    stopStream();
  });

  function stopStream(){
    if(stream){
      stream.getTracks().forEach(t => t.stop());
      stream = null;
      statusText.textContent = 'Closed';
    }
  }

  captureBtn.addEventListener('click', ()=>{
    if(!video || video.readyState < 2){ showToast('No camera feed'); return; }
    // draw to canvas (but do not save)
    const w = video.videoWidth;
    const h = video.videoHeight;
    photoCanvas.width = w;
    photoCanvas.height = h;
    const ctx = photoCanvas.getContext('2d');
    if(mirrored){ ctx.translate(w,0); ctx.scale(-1,1); }
    ctx.drawImage(video,0,0,w,h);
    if(mirrored){ ctx.setTransform(1,0,0,1,0,0); }
    flashEffect();
    shutterSound();
    showToast('Photo saved successfully!');
  });

  function flashEffect(){
    flash.classList.remove('hidden');
    flash.style.opacity = '0.95';
    setTimeout(()=>{ flash.style.opacity = '0'; setTimeout(()=>flash.classList.add('hidden'),220); },220);
  }

  function shutterSound(){
    try{
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = 'square'; o.frequency.value = 1000;
      g.gain.value = 0.08;
      o.connect(g); g.connect(ctx.destination);
      o.start();
      g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.07);
      o.stop(ctx.currentTime + 0.08);
    }catch(e){ /* ignore */ }
  }

  aiEnhanceBtn.addEventListener('click', ()=>{
    // fake AI progress
    const original = statusText.textContent;
    statusText.textContent = 'Enhancing…';
    let p = 0;
    const id = setInterval(()=>{
      p += 7 + Math.floor(Math.random()*12);
      fakeProgress.style.width = Math.min(p,100) + '%';
      if(p>=100){ clearInterval(id); setTimeout(()=>{
        statusText.textContent = 'Enhancement complete — you look 17% more like a founder.';
        fakeProgress.style.width = '6%';
        setTimeout(()=>statusText.textContent = original, 3000);
      },400); }
    }, 220);
  });

  shutterBtn.addEventListener('click', shutterSound);

  mirrorToggle.addEventListener('click', ()=>{
    mirrored = !mirrored;
    mirrorToggle.textContent = mirrored ? 'Mirror: On' : 'Mirror: Off';
    mirrorModeLabel.textContent = `Mirror Mode: ${mirrored? 'ON':'OFF'}`;
    applyTransforms();
  });

  function applyTransforms(){
    const zoom = parseFloat(zoomRange.value) || 1;
    const mirrorScale = mirrored ? -1 : 1;
    video.style.transform = `scaleX(${mirrorScale}) scale(${zoom})`;
    // brightness handled separately by filter
  }

  zoomRange.addEventListener('input', ()=>{
    zoomVal.textContent = parseFloat(zoomRange.value).toFixed(2)+ 'x';
    applyTransforms();
  });

  confidenceToggle.addEventListener('change', ()=>{
    if(confidenceToggle.checked){
      confidenceLabel.textContent = 'You look amazing today';
    } else {
      confidenceLabel.textContent = 'Toggle for a mood boost';
    }
  });

  specsToggle.addEventListener('click', ()=>{
    specsOverlay.classList.toggle('hidden');
  });

  mirrorTypesBtn.addEventListener('click', ()=>{ mirrorTypesModal.setAttribute('aria-hidden','false'); });
  closeMirrorTypes.addEventListener('click', ()=>{ mirrorTypesModal.setAttribute('aria-hidden','true'); });
  mirrorTypeButtons.forEach(btn=>btn.addEventListener('click', (e)=>{
    showToast(`${e.target.textContent} selected — identical experience guaranteed.`);
    mirrorTypesModal.setAttribute('aria-hidden','true');
  }));

  proToggle.addEventListener('change', ()=>{
    if(proToggle.checked){ proPanel.classList.remove('hidden'); } else { proPanel.classList.add('hidden'); }
  });

  brightnessRange.addEventListener('input', ()=>{
    const v = parseFloat(brightnessRange.value);
    video.style.filter = `brightness(${v})`;
  });

  // small utility: toast
  let toastTimer = null;
  function showToast(text, ms=2200){
    toast.textContent = text;
    toast.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(()=>{ toast.classList.add('hidden'); }, ms);
  }

  // demo: start with some help text set
  document.addEventListener('DOMContentLoaded', ()=>{
    // nothing additional for now
  });

  // small UX: pressing Escape closes modals
  window.addEventListener('keydown', (e)=>{
    if(e.key === 'Escape'){
      permissionModal.setAttribute('aria-hidden','true');
      mirrorModal.classList.add('hidden');
      mirrorTypesModal.setAttribute('aria-hidden','true');
    }
  });
})();
