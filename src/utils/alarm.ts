const timeUpSound = new URL("../assets/song/time-up.mp3", import.meta.url).href;

class Alarm {
    private audio: HTMLAudioElement;

    constructor(src: string) {
        this.audio = new Audio(src);
    }

    play() {
        this.audio.currentTime = 0;
        this.audio.play();
    }

    stop() {
        this.audio.pause();
        this.audio.currentTime = 0;
    }
}

export const alarm = new Alarm(timeUpSound);
