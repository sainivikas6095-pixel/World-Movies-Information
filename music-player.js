// Background Music Player

const audio = new Audio("music.mp3");
audio.loop = true;

const player = document.createElement("div");

player.innerHTML = `
  <div style="
    position:fixed;
    bottom:0;
    left:0;
    width:100%;
    background:#222;
    color:white;
    padding:12px;
    text-align:center;
    z-index:9999;
    box-sizing:border-box;
  ">
    🎵 Background Music
    <br><br>
    <button id="musicPlay">▶ Play</button>
    <button id="musicPause">⏸ Pause</button>
  </div>
`;

document.body.appendChild(player);

document.getElementById("musicPlay").onclick = async () => {
    try {
        await audio.play();
    } catch (error) {
        alert("Music file is not available yet.");
    }

    if ("mediaSession" in navigator) {
        navigator.mediaSession.metadata = new MediaMetadata({
            title: "Background Music",
            artist: "World Movies Information"
        });

        navigator.mediaSession.setActionHandler("play", () => audio.play());
        navigator.mediaSession.setActionHandler("pause", () => audio.pause());
    }
};

document.getElementById("musicPause").onclick = () => {
    audio.pause();
};
