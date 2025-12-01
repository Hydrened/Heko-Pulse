import App from "./../app/app.js";
import * as Requests from "./../utils/utils.requests.js";
import * as Elements from "./../utils/utils.elements.js";

class Home {
    private readonly songs: Song[] = [];
    private readonly playlists: Playlist[] = [];

    constructor(private app: App) {
        this.getData().then(() => {
            this.initSelects();
            this.initEvents();
        });
    }

    private async getData(): Promise<void> {
        const getUserHistoryReqRes: any = await Requests.user.getHistory(this.app);
        if (!getUserHistoryReqRes.success) {
            console.error(getUserHistoryReqRes.error); // temp
            return;
        }

        getUserHistoryReqRes.history.forEach((listenedSong: any) => {
            const song: Song | undefined = this.songs.find((song: Song) => song.id == listenedSong.songID);
            if (song == undefined) {
                const times: Date[] = [];

                if (listenedSong.time != null) {
                    times.push(new Date(listenedSong.time));
                }

                this.songs.push({
                    id: listenedSong.songID,
                    title: listenedSong.songTitle,
                    artist: listenedSong.songArtist,
                    duration: listenedSong.songDuration,
                    times: times,
                });
            }
            else {
                song.times.push(new Date(listenedSong.time));
            }

            if (!this.playlists.some((s: Playlist) => s.id == listenedSong.playlistID)) {
                this.playlists.push({
                    id: listenedSong.playlistID,
                    name: listenedSong.playlistName,
                });
            }
        });
    }

    private initSelects(): void {
        this.songs.forEach((song: Song) => {
            const optionElement: HTMLOptionElement = document.createElement("option");
            optionElement.value = String(song.id);
            optionElement.textContent = `${song.title} by ${song.artist}`;
            Elements.home.songTitleSelect.appendChild(optionElement);
        });

        this.playlists.forEach((playlist: Playlist) => {
            const optionElement: HTMLOptionElement = document.createElement("option");
            optionElement.value = String(playlist.id);
            optionElement.textContent = playlist.name;
            Elements.home.playlistTitleSelect.appendChild(optionElement);
        });
    }

    private initEvents(): void {
        Elements.home.songTitleSelect.addEventListener("change", () => this.refresh());
        Elements.home.playlistTitleSelect.addEventListener("change", () => this.refresh());
    }

    private getHistory(settings: HistorySettings = {}): Song[] {
        let res: Song[] = this.songs;

        if (settings.songID != undefined) {
            res = res.filter((song: Song) => {
                return (song.id == settings.songID);
            });
        } 

        if (settings.fromPlaylistID != undefined) {
            const playlistSongIDs: ID[] = (this.playlists.find((playlist: Playlist) => playlist.id == settings.fromPlaylistID)?.songIDs ?? []);
            res = res.filter((song: Song) => playlistSongIDs.includes(song.id));
        }

        // if (settings.date != undefined) {
        //     const fromDate: Date = new Date(settings.date.from);
        //     const toDate: Date = new Date(settings.date.to);

        //     res = res.filter((listenedSong: ListenedSong) => {
        //         if (listenedSong.time == undefined) {
        //             return false;
        //         }

        //         const listenedSongDate: Date = new Date(listenedSong.time);
        //         return (listenedSongDate >= fromDate && listenedSongDate <= toDate);
        //     });
        // }

        return res;
    }

    private refresh(): void {
        const songID: number = Number(Elements.home.songTitleSelect.value);
        const playlistID: number = Number(Elements.home.playlistTitleSelect.value);

        if (isNaN(songID) || isNaN(playlistID)) {
            return;
        }

        console.log(this.getHistory({
            songID: (songID == -1 ? undefined : songID),
            fromPlaylistID: (playlistID == -1 ? undefined : playlistID),
        }));
    }
};

window.addEventListener("load", async () => {
    const notAvailable: boolean = (await App.init() != 0);
    if (notAvailable) {
        return;
    }

    const app: App = new App();

    const isLoggedIn: boolean = await app.isTokenValid();
    if (isLoggedIn) {
        new Home(app);
    }
});
