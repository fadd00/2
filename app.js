// Random Music Player dengan YouTube API
// Lagu benar-benar random dari YouTube

let player;
let isPlaying = false;
let currentVideoId = null;

const playBtn = document.getElementById('play-btn');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const songTitle = document.getElementById('song-title');
const songArtist = document.getElementById('song-artist');
const playIcon = document.getElementById('play-icon');
const pauseIcon = document.getElementById('pause-icon');
const playingAnimation = document.getElementById('playing-animation');

// Daftar query untuk mendapatkan lagu random dari berbagai genre
const randomSearchQueries = [
    'popular music 2024',
    'top hits songs',
    'best pop music',
    'trending music',
    'viral songs',
    'best rock music',
    'electronic music mix',
    'indie music playlist',
    'hip hop hits',
    'r&b music',
    'country music hits',
    'jazz music',
    'classical music',
    'edm music',
    'alternative rock',
    'soul music',
    'reggae music',
    'latin music hits',
    'k-pop music',
    'j-pop music',
    'lofi hip hop',
    'acoustic songs',
    'rap music',
    'metal music',
    'blues music'
];

// API Key untuk YouTube Data API v3
// Diambil dari file .env menggunakan Vite
const YOUTUBE_API_KEY = import.meta.env.VITE_YOUTUBE_API_KEY;

// Callback ketika YouTube IFrame API sudah ready
function onYouTubeIframeAPIReady() {
    player = new YT.Player('player', {
        height: '0',
        width: '0',
        playerVars: {
            'autoplay': 0,
            'controls': 0,
            'modestbranding': 1,
            'rel': 0
        },
        events: {
            'onReady': onPlayerReady,
            'onStateChange': onPlayerStateChange
        }
    });
}

// Ketika player sudah siap
function onPlayerReady(event) {
    console.log('YouTube Player ready!');
}

// Ketika state player berubah
function onPlayerStateChange(event) {
    if (event.data === YT.PlayerState.ENDED) {
        // Otomatis play lagu random berikutnya
        playRandomSong();
    } else if (event.data === YT.PlayerState.PLAYING) {
        isPlaying = true;
        updatePlayButton(true);
    } else if (event.data === YT.PlayerState.PAUSED) {
        isPlaying = false;
        updatePlayButton(false);
    }
}

// Update tampilan tombol play/pause
function updatePlayButton(playing) {
    if (playing) {
        playIcon.style.display = 'none';
        pauseIcon.style.display = 'block';
        playingAnimation.classList.add('active');
    } else {
        playIcon.style.display = 'block';
        pauseIcon.style.display = 'none';
        playingAnimation.classList.remove('active');
    }
}

// Fungsi untuk mendapatkan query random
function getRandomQuery() {
    const randomIndex = Math.floor(Math.random() * randomSearchQueries.length);
    return randomSearchQueries[randomIndex];
}

// Fungsi untuk search lagu random dari YouTube
async function searchRandomSong() {
    try {
        const query = getRandomQuery();
        const randomPage = Math.floor(Math.random() * 5); // Random page 0-4

        const response = await fetch(
            `https://www.googleapis.com/youtube/v3/search?part=snippet&q=${encodeURIComponent(query)}&type=video&videoCategoryId=10&maxResults=50&key=${YOUTUBE_API_KEY}&pageToken=`
        );

        if (!response.ok) {
            throw new Error('Failed to fetch from YouTube API');
        }

        const data = await response.json();

        if (data.items && data.items.length > 0) {
            // Pilih video random dari hasil search
            const randomIndex = Math.floor(Math.random() * data.items.length);
            const video = data.items[randomIndex];

            return {
                videoId: video.id.videoId,
                title: video.snippet.title,
                artist: video.snippet.channelTitle
            };
        } else {
            throw new Error('No videos found');
        }
    } catch (error) {
        console.error('Error searching YouTube:', error);
        // Fallback: gunakan video ID random dari playlist populer
        return getFallbackSong();
    }
}

// Fallback songs jika API gagal
function getFallbackSong() {
    const fallbackSongs = [
        { videoId: 'kJQP7kiw5Fk', title: 'Despacito', artist: 'Luis Fonsi ft. Daddy Yankee' },
        { videoId: 'JGwWNGJdvx8', title: 'Shape of You', artist: 'Ed Sheeran' },
        { videoId: 'RgKAFK5djSk', title: 'Bohemian Rhapsody', artist: 'Queen' },
        { videoId: 'fJ9rUzIMcZQ', title: 'Bohemian Rhapsody', artist: 'Queen' },
        { videoId: '60ItHLz5WEA', title: 'Faded', artist: 'Alan Walker' },
        { videoId: 'OPf0YbXqDm0', title: 'Uptown Funk', artist: 'Mark Ronson ft. Bruno Mars' },
        { videoId: 'CevxZvSJLk8', title: 'Thinking Out Loud', artist: 'Ed Sheeran' },
        { videoId: 'hLQl3WQQoQ0', title: 'Someone Like You', artist: 'Adele' },
        { videoId: '2Vv-BfVoq4g', title: 'Perfect', artist: 'Ed Sheeran' },
        { videoId: 'nfWlot6h_JM', title: 'Shake It Off', artist: 'Taylor Swift' }
    ];

    const randomIndex = Math.floor(Math.random() * fallbackSongs.length);
    return fallbackSongs[randomIndex];
}

// Update display informasi lagu
function updateSongDisplay(title, artist) {
    songTitle.classList.remove('show');
    songArtist.classList.remove('show');

    setTimeout(() => {
        songTitle.textContent = title;
        songArtist.textContent = artist;

        setTimeout(() => {
            songTitle.classList.add('show');
            songArtist.classList.add('show');
        }, 50);
    }, 200);
}

// Play lagu random
async function playRandomSong() {
    const song = await searchRandomSong();

    if (song && player && player.loadVideoById) {
        currentVideoId = song.videoId;
        player.loadVideoById(song.videoId);
        updateSongDisplay(song.title, song.artist);

        // Auto play
        setTimeout(() => {
            if (player && player.playVideo) {
                player.playVideo();
            }
        }, 500);
    }
}

// Event Listeners
playBtn.addEventListener('click', () => {
    if (!player || !player.getPlayerState) {
        console.log('Player not ready yet');
        return;
    }

    if (!currentVideoId) {
        // Belum ada lagu, play random song
        playRandomSong();
    } else {
        // Toggle play/pause
        const state = player.getPlayerState();
        if (state === YT.PlayerState.PLAYING) {
            player.pauseVideo();
        } else {
            player.playVideo();
        }
    }
});

prevBtn.addEventListener('click', () => {
    playRandomSong();
});

nextBtn.addEventListener('click', () => {
    playRandomSong();
});

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
    if (e.code === 'Space') {
        e.preventDefault();
        playBtn.click();
    } else if (e.code === 'ArrowLeft') {
        e.preventDefault();
        prevBtn.click();
    } else if (e.code === 'ArrowRight') {
        e.preventDefault();
        nextBtn.click();
    }
});
