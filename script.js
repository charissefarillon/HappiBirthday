let candlesLeft = 3;
const totalCandles = 3;
let bgMusicStarted = false;

// Get audio elements
const bgMusic = document.getElementById('bgMusic');
const celebrationMusic = document.getElementById('celebrationMusic');
const volumeSlider = document.getElementById('volume');
const jumpingPicture = document.querySelector('.jumping-picture');

// Set initial volume
bgMusic.volume = 0.5;
celebrationMusic.volume = 0.5;

// Volume control
volumeSlider.addEventListener('input', function() {
    bgMusic.volume = this.value;
    celebrationMusic.volume = this.value;
});

function blowCandle(element) {
    const flame = element.querySelector('.flame');
    
    if (flame.classList.contains('out')) return;

    // Start background music on first click
    if (!bgMusicStarted) {
        bgMusic.play().catch(error => {
            console.log('Audio autoplay blocked:', error);
        });
        bgMusicStarted = true;
    }

    flame.classList.add('out');
    candlesLeft--;

    if (candlesLeft === 0) {
        setTimeout(showLetter, 500);
    }
}

function showLetter() {
    const letter = document.getElementById('letter');
    letter.classList.add('show');
    
    // Start jumping animation on the picture
    jumpingPicture.classList.add('jump-animation');
    
    // Stop background music and start celebration music
    bgMusic.pause();
    bgMusic.currentTime = 0;
    celebrationMusic.play().catch(error => {
        console.log('Audio play blocked:', error);
    });
}