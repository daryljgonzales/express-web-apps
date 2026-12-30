const express = require('express');
const app = express();
const port = 3000;

app.use(express.static("public"));
app.set("view engine", "ejs");

const MUSIC = [
  {
    title:"Saturn",
    artist:"SZA",
    artistImage:"/cover.svg"
  },
  {
    title:"Broken Clocks",
    artist:"SZA",
    artistImage:"/cover.svg"
  },
  {
    title:"Tonight I Might",
    artist:"KATSEYE",
    artistImage:"/cover.svg"
  },
  {
    title:"Blinding Lights",
    artist:"The Weeknd",
    artistImage:"/cover.svg"
  },
  {
    title:"Revolving Door",
    artist:"Tate McRae",
    artistImage:"/cover.svg"
  },
  {
    title:"Secrets",
    artist:"A Boogie Wit da Hoodie",
    artistImage:"/cover.svg"
  }
];

let PLAYLIST = [];

app.get("/", (req, res) => {
  console.log("Request received at the / endpoint")
  return res.render("home.ejs", {songs: MUSIC});
});

app.get("/find/:artistName", (req, res) => {
  let results = [] 
  let resultsIndex = []
  for(let i = 0; i < MUSIC.length; i++) {
    if(MUSIC[i].artist.toLowerCase() === req.params.artistName.toLowerCase()) {
      results.push(MUSIC[i]);
      resultsIndex.push(i);
    }
  }
  return res.render("results.ejs", {musicSearched:results, musicIndex:resultsIndex, artistSearched:req.params.artistName});
});

app.get("/add/:position", (req, res) => {
  const i = req.params.position;
  if (!MUSIC[i]) {
    return res.status(404).send(`<p>ERROR: That song does not exist. <a href="/">Go to the homepage.</a></p>`);
  }
  //Check if the song is already in the PLAYLIST, would be better with song id
  //but we work with what we have
  for(let song of PLAYLIST) {
    if (song.title === MUSIC[i].title && song.artist === MUSIC[i].artist) {
      return res.send(`<p>ERROR: You have already added ${MUSIC[i].title} by ${MUSIC[i].artist} to your playlist. <a href="/playlist">Go to playlist.</a>  <a href="/">Go to the homepage.</a></p>`);
    }
  }
  PLAYLIST.push(MUSIC[i]);

  return res.send(`<p>Success! You have added ${MUSIC[i].title} by ${MUSIC[i].artist} to your playlist. <a href="/playlist">Go to playlist.</a>  <a href="/">Go to the homepage.</a></p>`);
});

app.get("/remove/:position", (req, res) => {
  const i = req.params.position;
  if (!PLAYLIST[i]) {
    return res.status(404).send(`<p>ERROR: That song is not in your playlist. <a href="/playlist">Go to playlist.</a>  <a href="/">Go to the homepage.</a></p>`);
  }
  const songName = PLAYLIST[i].title;
  const songArtist = PLAYLIST[i].artist;
  PLAYLIST.splice(i, 1);
  return res.send(`<p>Success: You have removed ${songName} by ${songArtist} from your playlist. <a href="/playlist">Go to playlist.</a>  <a href="/">Go to the homepage.</a></p>`);
});

app.get("/playlist", (req, res) => {
  console.log("Request received at the /playlist endpoint")
  return res.render("playlistPage.ejs", {playlist: PLAYLIST});
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`)
});
