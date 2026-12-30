# Web apps with Node.js and Express

Two small web apps where the server builds every page: a music playlist and a to-do list.

**Built by** Daryl Gonzales and a teammate for SEP420 at Seneca Polytechnic, April 2026.

| Music playlist | To-do list |
|---|---|
| ![A list of songs with green covers](music-playlist.png) | ![Three tasks, one of them crossed out](todo-list.png) |
| Browse songs, search by artist, and add or remove songs | Add tasks, mark them done, and see only the finished ones |

## How it works

- Express handles the routes, and EJS templates build the pages
- The playlist uses route parameters, such as `/find/sza`, and refuses to add the same song twice
- The to-do list uses HTML forms and POST requests

## Run it

```
cd music-playlist
npm install
npm start
```

Then open http://localhost:3000. The to-do list runs the same way from its own folder.

## What I'd improve next

- Save both lists in a database. Right now they are empty again after a restart
- Add and remove songs with POST requests, instead of links
