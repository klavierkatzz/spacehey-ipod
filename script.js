
const songs = [
  {
    title: "Angel eyes",
    artist: "AND ONE",
    src: "YOUR_AUTHORIZED_AUDIO_FILE_1.mp3"
  },
  {
    title: "Mascara - slowed",
    artist: "Deftones",
    src: "YOUR_AUTHORIZED_AUDIO_FILE_2.mp3"
  },
  {
    title: "How deep is your love? - reverb",
    artist: "Mitski",
    src: "YOUR_AUTHORIZED_AUDIO_FILE_3.mp3"
  }
];

const audio = new Audio();
let currentTrack = 0;

const $ = (id) => document.getElementById(id);

const title = $("track-title");
const artist = $("track-artist");
const number = $("track-number");
const seek = $("seek");
const elapsed = $("elapsed");
const duration = $("duration");
const status = $("status");
const playlist = $("playlist-list");
const nowPlaying = $("now-playing");
const playlistView = $("playlist-view");

function formatTime(seconds) {
  if (!Number.isFinite(seconds)) return "0:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${String(secs).padStart(2, "0")}`;
}

function loadSong(index) {
  currentTrack = (index + songs.length) % songs.length;
  const song = songs[currentTrack];

  audio.src = song.src;
  title.textContent = song.title;
  artist.textContent = song.artist;
  number.textContent = String(currentTrack + 1).padStart(2, "0");

  seek.value = 0;
  elapsed.textContent = "0:00";
  duration.textContent = "0:00";

  renderPlaylist();
}

function renderPlaylist() {
  playlist.innerHTML = "";

  songs.forEach((song, index) => {
    const item = document.createElement("li");
    item.textContent = `${String(index + 1).padStart(2, "0")}  ${song.title} — ${song.artist}`;

    if (index === currentTrack) {
      item.classList.add("active");
    }

    item.addEventListener("click", () => {
      loadSong(index);
      playSong();
      showNowPlaying();
    });

    playlist.appendChild(item);
  });
}

async function playSong() {
  try {
    await audio.play();
    status.textContent = "PLAYING";
    $("play-button").textContent = "❚❚ PAUSE";
  } catch {
    status.textContent = "CHECK AUDIO FILE";
  }
}

function pauseSong() {
  audio.pause();
  status.textContent = "PAUSED";
  $("play-button").textContent = "▶ PLAY";
}

function togglePlay() {
  if (audio.paused) {
    playSong();
  } else {
    pauseSong();
  }
}

function changeSong(direction) {
  loadSong(currentTrack + direction);
  playSong();
}

function showPlaylist() {
  nowPlaying.classList.add("hidden");
  playlistView.classList.remove("hidden");
  $("screen-heading").textContent = "MUSIC LIBRARY";
}

function showNowPlaying() {
  playlistView.classList.add("hidden");
  nowPlaying.classList.remove("hidden");
  $("screen-heading").textContent = "NOW PLAYING";
}

$("play-button").addEventListener("click", togglePlay);
$("prev-button").addEventListener("click", () => changeSong(-1));
$("next-button").addEventListener("click", () => changeSong(1));

$("menu-button").addEventListener("click", () => {
  if (playlistView.classList.contains("hidden")) {
    showPlaylist();
  } else {
    showNowPlaying();
  }
});

$("select-button").addEventListener("click", () => {
  if (playlistView.classList.contains("hidden")) {
    togglePlay();
  } else {
    showNowPlaying();
    playSong();
  }
});

seek.addEventListener("input", () => {
  if (Number.isFinite(audio.duration)) {
    audio.currentTime = (seek.value / 100) * audio.duration;
  }
});

audio.addEventListener("loadedmetadata", () => {
  duration.textContent = formatTime(audio.duration);
});

audio.addEventListener("timeupdate", () => {
  if (Number.isFinite(audio.duration)) {
    seek.value = (audio.currentTime / audio.duration) * 100;
    elapsed.textContent = formatTime(audio.currentTime);
  }
});

audio.addEventListener("ended", () => changeSong(1));

audio.addEventListener("error", () => {
  status.textContent = "AUDIO FILE NOT FOUND";
});

loadSong(0);

