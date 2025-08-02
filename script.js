const choiceBtns = document.querySelectorAll('.choice-btn');

document.addEventListener('click', (e) => {
    const heart = document.createElement('div');
    heart.classList.add('heart');
    heart.textContent = '❤️';
    heart.style.left = `${e.clientX}px`;
    heart.style.top = `${e.clientY}px`;
    document.body.appendChild(heart);


    heart.addEventListener('animationend', () => {
        heart.remove();
    });
});
const initialScreen = document.getElementById('initial-screen');
const loveMessage = document.getElementById('love-message');
const loveText = document.getElementById('love-text');
const mainImage = document.getElementById('main-image');
const mainVideo = document.getElementById('main-video');

choiceBtns.forEach(button => {
    button.addEventListener('click', () => {
        initialScreen.style.display = 'none';
        loveMessage.style.display = 'flex';
        mainImage.style.display = 'none';
        mainVideo.style.display = 'block';
        mainVideo.playbackRate = 0.5;
        mainVideo.play();

        let slowText = 'Seni çok çok ';
        let i = 0;
        loveText.textContent = '';

        function typeSlowly() {
            if (i < slowText.length) {
                loveText.textContent += slowText.charAt(i);
                i++;
                setTimeout(typeSlowly, 150);
            } else {
                setTimeout(startFastSpam, 2000);
            }
        }

        function startFastSpam() {
            let fastText = 'çok ';
            let currentText = loveText.textContent;

            setInterval(() => {
                const fallingText = document.createElement('div');
                fallingText.classList.add('falling-text');
                fallingText.textContent = 'çk';
                fallingText.style.left = `${Math.random() * 100}vw`;
                fallingText.style.animationDuration = `${Math.random() * 2 + 3}s`;
                document.getElementById('falling-container').appendChild(fallingText);

                setTimeout(() => {
                    fallingText.remove();
                }, 5000);
            }, 200);

            setInterval(() => {
                currentText += fastText;
                
                const maxLines = Math.floor(window.innerHeight / 30);
                let lines = currentText.split('\n');
                if (lines.length > maxLines) {
                    lines = lines.slice(lines.length - maxLines);
                }
                loveText.textContent = lines.join('\n');
                loveText.scrollTop = loveText.scrollHeight;

            }, 10);
        }

        typeSlowly();
    });
});
