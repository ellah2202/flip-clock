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
