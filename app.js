// ── Certificate Database ───────────────────────────────────────────────
const CERTIFICATES = {
  "PPM-2026-SP-384721": {
    name:        "SUJIT PRAMANIK",
    course:      "Python Programming Mastery",
    duration:    "3 Months",
    date:        "3rd March 2026",
    id:          "PPM-2026-SP-384721",
    status:      "Valid & Verified",
    org:         "Physics Wallah (PW Skills)",
    signer:      "Mr. Alakh Pandey",
    role:        "(Founder)",
    url:         "https://learn.pwskills.com/certificate/PPM-2026-SP-384721",
    desc:        "This certification demonstrates the successful completion of all course requirements and the achievement of proficiency in Python programming concepts, problem-solving, and practical application development."
  },
  "WD-2025-SP-112233": {
    name:        "RAHUL SHARMA",
    course:      "Full Stack Web Development",
    duration:    "6 Months",
    date:        "15th January 2025",
    id:          "WD-2025-SP-112233",
    status:      "Valid & Verified",
    org:         "Physics Wallah (PW Skills)",
    signer:      "Mr. Alakh Pandey",
    role:        "(Founder)",
    url:         "https://learn.pwskills.com/certificate/WD-2025-SP-112233",
    desc:        "This certification demonstrates the successful completion of a comprehensive full-stack web development curriculum including HTML, CSS, JavaScript, React, Node.js, and database management."
  },
  "DS-2025-AN-556677": {
    name:        "ANANYA SINGH",
    course:      "Data Science & Machine Learning",
    duration:    "6 Months",
    date:        "20th June 2025",
    id:          "DS-2025-AN-556677",
    status:      "Valid & Verified",
    org:         "Physics Wallah (PW Skills)",
    signer:      "Mr. Alakh Pandey",
    role:        "(Founder)",
    url:         "https://learn.pwskills.com/certificate/DS-2025-AN-556677",
    desc:        "This certification demonstrates expertise in data analysis, machine learning algorithms, statistical modeling, and practical AI application development."
  }
};

// ── DOM Refs ───────────────────────────────────────────────────────────
const overlay   = document.getElementById('modalOverlay');
const certInput = document.getElementById('certInput');
const errorMsg  = document.getElementById('errorMsg');

// ── Navbar ─────────────────────────────────────────────────────────────
document.getElementById('hamburger').addEventListener('click', () => {
  document.getElementById('mobileMenu').classList.toggle('open');
});

// Scroll shadow
window.addEventListener('scroll', () => {
  const nav = document.getElementById('navbar');
  nav.style.boxShadow = window.scrollY > 10
    ? '0 4px 24px rgba(0,0,0,.1)'
    : '0 2px 12px rgba(0,0,0,.06)';
});

// ── Fill Demo ──────────────────────────────────────────────────────────
function fillDemo() {
  certInput.value = 'PPM-2026-SP-384721';
  certInput.focus();
  certInput.classList.add('glow');
  setTimeout(() => certInput.classList.remove('glow'), 1200);
}

// ── Verify ─────────────────────────────────────────────────────────────
function verifyCertificate() {
  const raw = certInput.value.trim();
  const id  = raw.toUpperCase();

  hideError();

  if (!id) {
    showError('Please enter a Certificate ID to verify.');
    certInput.focus();
    return;
  }

  // Animate button
  const btn = document.getElementById('verifyBtn');
  btn.querySelector('.btn-text').textContent = 'Verifying…';
  btn.disabled = true;

  setTimeout(() => {
    btn.querySelector('.btn-text').textContent = 'Verify Certificate';
    btn.disabled = false;

    const cert = CERTIFICATES[id];
    if (!cert) {
      showError(`❌ Certificate ID "${id}" not found. Please double-check and try again.`);
      return;
    }
    openModal(cert);
  }, 900);
}

// ── Keyboard support ────────────────────────────────────────────────────
certInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') verifyCertificate();
});

certInput.addEventListener('input', () => {
  if (errorMsg.style.display !== 'none') hideError();
});

// ── Modal ───────────────────────────────────────────────────────────────
function openModal(cert) {
  // Certificate preview
  document.getElementById('certName').textContent    = cert.name;
  document.getElementById('certCourse').textContent  = cert.course;
  document.getElementById('certDuration').textContent = cert.duration;
  document.getElementById('certDurFoot').textContent  = cert.duration;
  document.getElementById('certDate').textContent    = cert.date;
  document.getElementById('certNo').textContent      = cert.id;
  document.getElementById('certSigner').textContent  = cert.signer;
  document.getElementById('certRole').textContent    = cert.role;
  document.getElementById('certUrl').innerHTML =
    `https://learn.pwskills.com/certificate/<br/>${cert.id}`;

  // Update cert description if present
  const descEl = document.querySelector('.cert-desc');
  if (descEl && cert.desc) descEl.textContent = cert.desc;

  // Info grid
  document.getElementById('infoName').textContent   = cert.name;
  document.getElementById('infoCourse').textContent = cert.course;
  document.getElementById('infoDate').textContent   = cert.date;
  document.getElementById('infoId').textContent     = cert.id;
  document.getElementById('infoOrg').textContent    = cert.org;

  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal(e) {
  if (e.target === overlay) closeModalDirect();
}

function closeModalDirect() {
  overlay.classList.remove('open');
  document.body.style.overflow = '';
}

// Escape key closes modal
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModalDirect();
});

// ── Download Certificate ────────────────────────────────────────────────
function downloadCertificate() {
  const id = document.getElementById('certNo').textContent;
  const name = document.getElementById('certName').textContent;

  // Generate downloadable certificate via canvas
  const canvas = document.createElement('canvas');
  canvas.width  = 900;
  canvas.height = 636;
  const ctx = canvas.getContext('2d');

  // Background
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Orange border
  ctx.strokeStyle = '#f97316';
  ctx.lineWidth = 24;
  ctx.strokeRect(12, 12, canvas.width - 24, canvas.height - 24);

  // Inner subtle line
  ctx.strokeStyle = '#fff5ed';
  ctx.lineWidth = 4;
  ctx.strokeRect(22, 22, canvas.width - 44, canvas.height - 44);

  // Header: PW badge
  ctx.fillStyle = '#111827';
  ctx.beginPath();
  ctx.arc(70, 70, 28, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 18px Inter, Arial';
  ctx.textAlign = 'center';
  ctx.fillText('PW', 70, 76);

  // Physics Wallah
  ctx.fillStyle = '#111827';
  ctx.font = 'bold 14px Inter, Arial';
  ctx.textAlign = 'left';
  ctx.fillText('PHYSICS WALLAH', 106, 64);
  ctx.fillStyle = '#2563eb';
  ctx.font = '12px Inter, Arial';
  ctx.fillText('PW Skills', 106, 82);

  // NSDC text
  ctx.fillStyle = '#0066cc';
  ctx.font = 'bold 12px Inter, Arial';
  ctx.textAlign = 'right';
  ctx.fillText('N·S·D·C', canvas.width - 50, 64);
  ctx.fillStyle = '#6b7280';
  ctx.font = '10px Inter, Arial';
  ctx.fillText('Reimagine Future', canvas.width - 50, 80);

  // Title
  ctx.fillStyle = '#c8882a';
  ctx.font = 'italic bold 36px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('Certificate of Completion', canvas.width / 2, 170);

  // Sub
  ctx.fillStyle = '#6b7280';
  ctx.font = '16px Inter, Arial';
  ctx.fillText('This is to certify that', canvas.width / 2, 210);

  // Name
  ctx.fillStyle = '#111827';
  ctx.font = 'bold 42px Inter, Arial';
  ctx.fillText(name, canvas.width / 2, 268);

  // Gold underline
  ctx.strokeStyle = '#c8882a';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(180, 280); ctx.lineTo(720, 280);
  ctx.stroke();

  // completed text
  ctx.fillStyle = '#6b7280';
  ctx.font = '15px Inter, Arial';
  ctx.fillText('has successfully completed the', canvas.width / 2, 318);

  // Course
  const course = document.getElementById('certCourse').textContent;
  ctx.fillStyle = '#c8882a';
  ctx.font = 'bold 24px Inter, Arial';
  ctx.fillText(course, canvas.width / 2, 356);

  const duration = document.getElementById('certDuration').textContent;
  ctx.fillStyle = '#374151';
  ctx.font = '15px Inter, Arial';
  ctx.fillText(`course with a duration of ${duration}.`, canvas.width / 2, 388);

  // Footer details
  const date = document.getElementById('certDate').textContent;
  ctx.textAlign = 'left';
  ctx.fillStyle = '#374151';
  ctx.font = 'bold 11px Inter, Arial';
  ctx.fillText('COURSE DURATION:', 50, 490);
  ctx.fillStyle = '#c8882a';
  ctx.font = '11px Inter, Arial';
  ctx.fillText(duration, 185, 490);

  ctx.fillStyle = '#374151';
  ctx.font = 'bold 11px Inter, Arial';
  ctx.fillText('COMPLETION DATE:', 50, 512);
  ctx.fillStyle = '#c8882a';
  ctx.font = '11px Inter, Arial';
  ctx.fillText(date, 185, 512);

  ctx.fillStyle = '#374151';
  ctx.font = 'bold 11px Inter, Arial';
  ctx.fillText('CERTIFICATE NO.:', 50, 534);
  ctx.fillStyle = '#c8882a';
  ctx.font = '11px Inter, Arial';
  ctx.fillText(id, 185, 534);

  // Signature
  ctx.fillStyle = '#374151';
  ctx.font = 'italic 26px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('Alakh Pandey', 740, 510);
  ctx.strokeStyle = '#374151';
  ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(660, 518); ctx.lineTo(820, 518); ctx.stroke();
  ctx.fillStyle = '#111827';
  ctx.font = 'bold 12px Inter, Arial';
  ctx.fillText('Mr. Alakh Pandey', 740, 534);
  ctx.fillStyle = '#6b7280';
  ctx.font = '11px Inter, Arial';
  ctx.fillText('(Founder)', 740, 550);

  // Download
  canvas.toBlob((blob) => {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `Certificate_${id}.png`;
    a.click();
    URL.revokeObjectURL(a.href);
  });

  showToast('⬇ Certificate downloaded!');
}

// ── Share ───────────────────────────────────────────────────────────────
function shareCertificate() {
  const id  = document.getElementById('certNo').textContent;
  const url = `https://learn.pwskills.com/certificate/${id}`;

  if (navigator.clipboard) {
    navigator.clipboard.writeText(url).then(() => {
      showToast('🔗 Certificate link copied to clipboard!');
    });
  } else {
    const el = document.createElement('textarea');
    el.value = url;
    document.body.appendChild(el);
    el.select();
    document.execCommand('copy');
    document.body.removeChild(el);
    showToast('🔗 Link copied!');
  }
}

// ── Helpers ──────────────────────────────────────────────────────────────
function showError(msg) {
  errorMsg.textContent = msg;
  errorMsg.style.display = 'block';
  certInput.style.borderColor = '#ef4444';
}
function hideError() {
  errorMsg.style.display = 'none';
  certInput.style.borderColor = '';
}

let toastTimer;
function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 3000);
}

// ── URL Param auto-verify ────────────────────────────────────────────────
window.addEventListener('DOMContentLoaded', () => {
  const params = new URLSearchParams(window.location.search);
  const certId = params.get('id') || params.get('cert');
  if (certId) {
    certInput.value = certId;
    setTimeout(verifyCertificate, 500);
  }
});
