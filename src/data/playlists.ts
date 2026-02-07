export interface Playlist {
  id: string;
  name: string;
  playlistId: string;
  description: string;
}

export interface PlaylistCategory {
  name: string;
  playlists: Playlist[];
}

export const playlistCategories: PlaylistCategory[] = [
  {
    name: "Main Collections",
    playlists: [
      {
        id: "full-list",
        name: "Music (Full List)",
        playlistId: "PLajncd7wLCajFvlKhe9zdbhfGMENloKnc",
        description: "Complete collection of all worship music"
      },
      {
        id: "prophetic-songs",
        name: "Prophetic Songs",
        playlistId: "PLajncd7wLCag8520DKx-D0kgJ2X3Uqkcl",
        description: "Songs inspired by biblical prophecy"
      }
    ]
  },
  {
    name: "Worship Styles",
    playlists: [
      {
        id: "soft",
        name: "Worship (Soft)",
        playlistId: "PLajncd7wLCajmq-rYmTZyEt_UW7u40IEA",
        description: "Gentle, contemplative worship"
      },
      {
        id: "hard",
        name: "Worship (Hard)",
        playlistId: "PLajncd7wLCahHXAUpGHu14pqYTq0Cx6G5",
        description: "Powerful, energetic praise"
      },
      {
        id: "country",
        name: "Worship (Country)",
        playlistId: "PLajncd7wLCajEAEOI7QNr1Qyrl1Uwpzat",
        description: "Country-style worship music"
      },
      {
        id: "electronic",
        name: "Workout Worship (Electronic)",
        playlistId: "PLajncd7wLCajhUo78g67k5zEii7xv35hv",
        description: "Modern electronic workout worship"
      },
      {
        id: "50s",
        name: "Worship (50s)",
        playlistId: "PLajncd7wLCagZyFJP02Q0l_5z7shahPDu",
        description: "Classic 50s style worship"
      },
      {
        id: "soul-rnb",
        name: "Worship (Soul - R&B)",
        playlistId: "PLajncd7wLCagoh1QBDf05Nf918jBd4_gp",
        description: "Soulful rhythm and blues worship"
      }
    ]
  },
  {
    name: "Song Versions",
    playlists: [
      {
        id: "holy-glory",
        name: "Holy Glory (Versions)",
        playlistId: "PLajncd7wLCahm335C5wkxwwHyoLqJwxi8",
        description: "Various versions of Holy Glory"
      },
      {
        id: "holy-to-me",
        name: "Holy to Me (Versions)",
        playlistId: "PLajncd7wLCag47E8VBbWyR2rLsPBLmYgF",
        description: "Various versions of Holy to Me"
      },
      {
        id: "im-overcome",
        name: "I'm Overcome (Versions)",
        playlistId: "PLajncd7wLCahSg_GY8xZlp8I5ZriwT75F",
        description: "Various versions of I'm Overcome"
      },
      {
        id: "yah-yehovah",
        name: "Yah Yehovah (Versions)",
        playlistId: "PLajncd7wLCajsJgXrjJc0QuBWLWHM_EP4",
        description: "Various versions of Yah Yehovah"
      },
      {
        id: "your-glory-fills",
        name: "Your Glory Fills This Place! (Versions)",
        playlistId: "PLajncd7wLCahUpdAbSCLRGuIK0qBZSyVe",
        description: "Various versions of Your Glory Fills This Place"
      },
      {
        id: "shekinah-glory",
        name: "Shekinah Glory (Versions)",
        playlistId: "PLajncd7wLCaj7t7JrC7Ree_3ojvAaz5Wb",
        description: "Various versions of Shekinah Glory"
      }
    ]
  }
];

export const getAllPlaylists = (): Playlist[] => {
  return playlistCategories.flatMap(category => category.playlists);
};
