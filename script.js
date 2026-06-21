/* ==========================================
   XV AÑOS — SANTI & SARA — GIRASOL 🌻
   3D + Animaciones + Música
   ========================================== */

const EVENT = new Date('2026-06-24T13:30:00');

/* ========== THREE.JS 3D ========== */
function init3D() {
    const canvas = document.getElementById('bg3d');
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, innerWidth/innerHeight, 0.1, 1000);
    camera.position.z = 30;
    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    renderer.setSize(innerWidth, innerHeight);
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    const clock = new THREE.Clock();

    // Warm particles (yellows, golds, greens)
    const count = 1200;
    const geo = new THREE.BufferGeometry();
    const pos = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
        pos[i*3]=(Math.random()-.5)*100;
        pos[i*3+1]=(Math.random()-.5)*100;
        pos[i*3+2]=(Math.random()-.5)*80;
        const t = Math.random();
        if (t > 0.6) { colors[i*3]=0.96; colors[i*3+1]=0.77; colors[i*3+2]=0.19; }      // sunflower yellow
        else if (t > 0.35) { colors[i*3]=0.85; colors[i*3+1]=0.65; colors[i*3+2]=0.13; } // gold
        else if (t > 0.15) { colors[i*3]=0.42; colors[i*3+1]=0.62; colors[i*3+2]=0.33; } // green
        else { colors[i*3]=1; colors[i*3+1]=0.85; colors[i*3+2]=0.4; }                    // light yellow
    }
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    const mat = new THREE.PointsMaterial({
        size: 0.15, vertexColors: true, transparent: true,
        opacity: 0.7, blending: THREE.AdditiveBlending, depthWrite: false
    });
    const particles = new THREE.Points(geo, mat);
    scene.add(particles);

    // Warm golden rings
    const rMat = new THREE.MeshBasicMaterial({ color: 0xf4c430, transparent: true, opacity: 0.1 });
    const ring = new THREE.Mesh(new THREE.TorusGeometry(12, 0.04, 16, 200), rMat);
    ring.rotation.x = Math.PI / 3;
    scene.add(ring);
    const ring2 = new THREE.Mesh(new THREE.TorusGeometry(16, 0.03, 16, 200), rMat.clone());
    ring2.material.opacity = 0.05;
    ring2.rotation.x = -Math.PI / 4; ring2.rotation.y = Math.PI / 6;
    scene.add(ring2);

    window.addEventListener('resize', () => {
        camera.aspect = innerWidth/innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(innerWidth, innerHeight);
    });

    let mx = 0, my = 0;
    document.addEventListener('mousemove', e => {
        mx = (e.clientX/innerWidth - .5)*2;
        my = (e.clientY/innerHeight - .5)*2;
    });

    (function animate() {
        requestAnimationFrame(animate);
        const t = clock.getElapsedTime();
        particles.rotation.y = t * 0.02;
        particles.rotation.x = t * 0.01;
        ring.rotation.z = t * 0.08;
        ring2.rotation.z = -t * 0.05;
        camera.position.x += (mx*3 - camera.position.x) * 0.02;
        camera.position.y += (-my*3 - camera.position.y) * 0.02;
        camera.lookAt(0, 0, 0);
        renderer.render(scene, camera);
    })();
}
init3D();

/* ========== SUNFLOWER INTERACTION ========== */
const sunflower = document.getElementById('sunflower');
const envelopeCard = document.getElementById('envelopeCard');
const envelope = document.getElementById('envelope');
const invitation = document.getElementById('invitation');
const musicBtn = document.getElementById('musicBtn');

sunflower.addEventListener('click', () => {
    sunflower.style.animation = 'none';
    sunflower.style.transform = 'rotateY(360deg) scale(1.3)';
    sunflower.style.transition = 'transform 0.8s ease';
    setTimeout(() => {
        envelopeCard.classList.add('flip');
    }, 400);
    setTimeout(() => {
        envelope.classList.add('gone');
        invitation.classList.remove('hide');
        musicBtn.classList.remove('hide');
        initObserver();
        startCountdown();
        startMusic();
    }, 1200);
});

/* ========== COUNTDOWN ========== */
function startCountdown() {
    const $d=document.getElementById('days'), $h=document.getElementById('hours'),
          $m=document.getElementById('minutes'), $s=document.getElementById('seconds');
    function tick() {
        const diff = EVENT - new Date();
        if (diff <= 0) { $d.textContent='🎉'; $h.textContent=''; $m.textContent=''; $s.textContent=''; return; }
        $d.textContent = String(Math.floor(diff/864e5)).padStart(2,'0');
        $h.textContent = String(Math.floor((diff%864e5)/36e5)).padStart(2,'0');
        $m.textContent = String(Math.floor((diff%36e5)/6e4)).padStart(2,'0');
        $s.textContent = String(Math.floor((diff%6e4)/1e3)).padStart(2,'0');
    }
    tick(); setInterval(tick, 1000);
}

/* ========== SCROLL ANIMATIONS ========== */
function initObserver() {
    const obs = new IntersectionObserver(entries => {
        entries.forEach(e => {
            if (e.isIntersecting) {
                const d = e.target.dataset.delay || 0;
                setTimeout(() => e.target.classList.add('vis'), +d);
            }
        });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
    document.querySelectorAll('[data-anim]').forEach(el => obs.observe(el));
}

/* ========== MUSIC ========== */
const bgAudio = document.getElementById('bg-audio');
let playing = false;

function startMusic() {
    bgAudio.volume = 0.5;
    bgAudio.play().then(() => {
        playing = true;
        musicBtn.classList.add('playing');
        musicBtn.classList.remove('muted');
    }).catch(e => console.log("Audio play failed:", e));
}

musicBtn.addEventListener('click', () => {
    if (playing) {
        bgAudio.pause();
        playing = false;
        musicBtn.classList.remove('playing');
        musicBtn.classList.add('muted');
    } else {
        startMusic();
    }
});


