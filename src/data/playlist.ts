/* The songs in the music player. `id` is the last part of a song's Spotify link:
   open.spotify.com/track/<id>. The first song is the one a new visitor hears. */
export type Song = { id: string; title: string; by: string; seconds: number; explicit?: boolean };

export const playlist: Song[] = [
  { id: "6b8Be6ljOzmkOmFslEb23P", title: "24K Magic", by: "Bruno Mars", seconds: 226 },
  { id: "02VBYrHfVwfEWXk5DXyf0T", title: "Leave The Door Open", by: "Bruno Mars, Anderson .Paak, Silk Sonic", seconds: 242 },
  { id: "3xVZYkcuWalGudeKl861wb", title: "Smokin Out The Window", by: "Bruno Mars, Anderson .Paak, Silk Sonic", seconds: 197 },
  { id: "7jvCeWOSnJs2N3spqobWnO", title: "Skate", by: "Bruno Mars, Anderson .Paak, Silk Sonic", seconds: 203 },
  { id: "6f68Ac5tt5BQOpwr0BV9oN", title: "I Just Might", by: "Bruno Mars", seconds: 213 },
  { id: "5XMkENs3GfeRza8MfVAhjK", title: "Finesse", by: "Bruno Mars", seconds: 191 },
  { id: "32OlwWuMpZ6b0aN2RZOeMS", title: "Uptown Funk", by: "Mark Ronson, Bruno Mars", seconds: 270 },
  { id: "7so0lgd0zP2Sbgs2d7a1SZ", title: "Die With A Smile", by: "Lady Gaga, Bruno Mars", seconds: 252 },
  { id: "7BqBn9nzAq8spo5e7cZ0dJ", title: "Just the Way You Are", by: "Bruno Mars", seconds: 221 },
  { id: "2qPUnoasNe4Ep43emVXEig", title: "Billionaire", by: "Travie McCoy, Bruno Mars", seconds: 211, explicit: true },
];
