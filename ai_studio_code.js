// 1. Our "Database" of Doctor Who Clips
const dwClips = [
    { id: 'mb6hbGQPtik', title: 'Every Regeneration', desc: 'From 1963 to 2025, witness every time the Doctor has changed their face.' },
    { id: 'XVoqAqXuEqM', title: 'The Daleks: First Encounter', desc: 'The moment the universe first met the most dangerous creatures in time and space.' },
    { id: '5i_QvIatOfU', title: 'The Tenth Doctor Returns', desc: 'David Tennant makes an impossible return to the TARDIS.' },
    { id: 'V9vS6_M_U4c', title: 'The Fifteenth Doctor', desc: 'Meet Ncuti Gatwa, the latest incarnation of the rogue Time Lord.' },
    { id: 'wzIi7-ndidw', title: 'The Master: Best Moments', desc: 'The Doctor’s greatest rival through the ages.' },
    { id: 'aM8X_68GjQo', title: 'Season 1 Official Trailer', desc: 'A look at the adventures across space and time with Ruby Sunday.' },
    { id: 'V60Uvj_T_mY', title: 'The Weeping Angels', desc: 'Don\'t blink. Don\'t even blink. Blink and you\'re dead.' },
    { id: 'XW_v6H_hP7o', title: 'The War Doctor', desc: 'Great men are forged in fire. It is the privilege of lesser men to light the flame.' }
];

// 2. Function to pick a random video for the Billboard
function loadRandomSite() {
    // Pick a random clip for the billboard
    const randomIndex = Math.floor(Math.random() * dwClips.length);
    const billboardClip = dwClips[randomIndex];

    // Update the Billboard text and background
    document.getElementById('billboard-title').innerText = billboardClip.title;
    document.getElementById('billboard-desc').innerText = billboardClip.desc;
    document.getElementById('billboard-bg').style.backgroundImage = `url('https://img.youtube.com/vi/${billboardClip.id}/maxresdefault.jpg')`;
    
    // Set the play button to open this video
    document.getElementById('billboard-play-btn').onclick = () => openModal(billboardClip.id);

    // Generate the row of other videos (shuffled)
    const shuffledClips = [...dwClips].sort(() => 0.5 - Math.random());
    const rowContainer = document.getElementById('video-row');
    rowContainer.innerHTML = ''; // Clear old content

    shuffledClips.forEach(clip => {
        const img = document.createElement('img');
        img.src = `https://img.youtube.com/vi/${clip.id}/mqdefault.jpg`;
        img.className = 'poster';
        img.onclick = () => openModal(clip.id);
        rowContainer.appendChild(img);
    });
}

// 3. Modal Controls (Same as before)
function openModal(videoId) {
    const modal = document.getElementById("videoModal");
    const player = document.getElementById("youtube-player");
    player.src = `https://www.youtube.com/embed/${videoId}?autoplay=1`;
    modal.style.display = "block";
}

function closeModal() {
    document.getElementById("videoModal").style.display = "none";
    document.getElementById("youtube-player").src = "";
}

// Close modal on outside click
window.onclick = (event) => {
    if (event.target == document.getElementById("videoModal")) closeModal();
}

// Run the randomizer when the page finishes loading
window.onload = loadRandomSite;