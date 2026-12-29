# Jitin Ruhela — Portfolio

Personal portfolio: a scroll-driven 3D point-cloud scene (Three.js) with my certificates, Arduino project and browser games.

Live: https://jitin202.github.io/resume/

## Structure
```
index.html        page markup
css/style.css     all styling
js/data.js        content: certificates, project, games, links, marks  <- edit this
js/main.js        UI logic + Three.js scene
assets/images/    certificates, portrait, project photos
assets/video/     project demo
```

## Update marks / CGPA
Open `js/data.js`, find `academics`, and fill `marks:''` for each subject and `cgpa:''`.

## Run locally
`python3 -m http.server` then open http://localhost:8000
