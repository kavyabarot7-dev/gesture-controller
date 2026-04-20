let player;

function onYouTubeIframeAPIReady() {
    player = new YT.Player('player', {
        height: '360',
        width: '640',
        videoId: 'M7lc1UVf-VE'// you can change video
    });
}
const URL = "https://teachablemachine.withgoogle.com/models/HGV8RObSn/";

let model, webcam, labelContainer;

async function init() {
    const modelURL = URL + "model.json";
    const metadataURL = URL + "metadata.json";

    model = await tmImage.load(modelURL, metadataURL);

    webcam = new tmImage.Webcam(300, 300, true);
    await webcam.setup();
    await webcam.play();
    window.requestAnimationFrame(loop);

    document.getElementById("webcam-container").appendChild(webcam.canvas);

    labelContainer = document.getElementById("label-container");
}

async function loop() {
    webcam.update();
    await predict();
    window.requestAnimationFrame(loop);
}

async function predict() {
    const prediction = await model.predict(webcam.canvas);

    let highest = prediction[0];

    for (let i = 1; i < prediction.length; i++) {
        if (prediction[i].probability > highest.probability) {
            highest = prediction[i];
        }
    }

    let gesture = highest.className;

    if (gesture === "Thumbs Up") {
        labelContainer.innerHTML = "PLAY ▶️";
        if (player) player.playVideo();
    } 
    else if (gesture === "Stop") {
        labelContainer.innerHTML = "PAUSE ⏸️";
        if (player) player.pauseVideo();
    } 
    else if (gesture === "Peace") {
        labelContainer.innerHTML = "NEXT ⏭️";
        if (player) player.seekTo(0); // restart video
    }
}