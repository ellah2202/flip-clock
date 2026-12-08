const timeUpSound = new URL("../assets/song/time-up.mp3", import.meta.url).href;

/** Durée maximale de sonnerie si l'utilisateur ne répond pas. */
const MAX_RING_MS = 60_000;

class Alarm {
    private audio: HTMLAudioElement;
    private stopTimerId: number | null = null;

    constructor(src: string) {
        this.audio = new Audio(src);
        // Précharge le fichier pour que la sonnerie démarre sans latence.
        this.audio.preload = "auto";
        // La boucle est gérée nativement par le navigateur (pas de timer JS).
        this.audio.loop = true;
    }

    play() {
        this.clearStopTimer();
        this.audio.currentTime = 0;
        this.audio.play().catch(() => {
            // Ignore les blocages d'autoplay du navigateur.
        });
        // Filet de sécurité : ne sonne pas indéfiniment si personne ne réagit.
        this.stopTimerId = window.setTimeout(() => this.stop(), MAX_RING_MS);
    }

    stop() {
        this.clearStopTimer();
        this.audio.pause();
        this.audio.currentTime = 0;
    }

    private clearStopTimer() {
        if (this.stopTimerId !== null) {
            clearTimeout(this.stopTimerId);
            this.stopTimerId = null;
        }
    }
}

export const alarm = new Alarm(timeUpSound);
