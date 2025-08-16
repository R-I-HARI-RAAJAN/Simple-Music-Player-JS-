const songs = [
  { title: "Monica", file: "song1/Monica Song Ringtone Download - MobCup.Com.Co.mp3" },
  { title: "Powerhouse", file: "song1/Powerhouse – Arivu _ Anirudh Ravichander Ringtone Download - MobCup.Com.Co.mp3" },
  { title: "Thalaivan Thalaivii", file: "song1/Thalaivan Thalaivii Ringtone Download - MobCup.Com.Co.mp3" }
];

let index = 0;
const audio = document.getElementById("audio");
const title = document.getElementById("title");
const playBtn = document.getElementById("playBtn");

function loadSong(i) {
  audio.src = songs[i].file;
  title.textContent = songs[i].title;
}

function togglePlay() {
  if (audio.paused) {
    audio.play();
    playBtn.textContent = "⏸";
  } else {
    audio.pause();
    playBtn.textContent = "▶";
  }
}

function nextSong() {
  index = (index + 1) % songs.length;
  loadSong(index);
  audio.play();
  playBtn.textContent = "⏸";
}