type AppResponse = 200 | 503;



type ID = number;
type Token = string;

interface UserData {
    readonly id: ID | null;
    readonly token: Token | null;
};



interface HistoryDateSetting {
    from: string;
    to: string;
};

interface HistorySettings {
    songID?: ID;
    fromPlaylistID?: ID;
    date?: HistoryDateSetting;
};



interface Song {
    id: ID;
    title: string;
    artist: string;
    duration: number;
    times: Date[];
}

interface Playlist {
    id: ID;
    name: string;
    songIDs: ID[];
}
