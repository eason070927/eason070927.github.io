# Yusen (Eason) Zhao · Personal website

I’m Eason, a Computer Science undergraduate at the University of Toronto’s St. George campus. I’m interested in how machines learn from experience, the mathematics behind their decisions, and the software that puts those ideas to work.

**[Visit my website](https://eason070927.github.io/)** · [Research interests](https://eason070927.github.io/#research) · [CV (PDF)](https://eason070927.github.io/assets/documents/resume.pdf) · [LinkedIn](https://www.linkedin.com/in/eason-zhao-e927/)

## Explore the site

The homepage opens with an interactive diagram of a feedforward neural network. Hover over a neuron to trace its connections, or select a layer with a mouse, a tap, or the keyboard. The moving dots illustrate how information travels from input to prediction.

The research section brings together five questions I’d like to explore as an undergraduate. They range from how a model adjusts its weights to whether a robot can use what it learned in simulation. The site also covers my coursework, study group leadership, and interests outside the classroom.

## How it works

The site runs on GitHub Pages using HTML, CSS, and vanilla JavaScript. The network is drawn in SVG. The layout adapts to smaller screens, follows the visitor’s color scheme, and respects reduced-motion preferences.

<details>
<summary>Local preview and source files</summary>

Run this command from the repository root, then open [localhost](http://127.0.0.1:8000/).

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

There’s no build step. Press Ctrl+C to stop the server.

| File | Purpose |
| --- | --- |
| [index.html](index.html) | Page content, research questions, and project template |
| [style.css](style.css) | Typography, responsive layout, and themes |
| [main.js](main.js) | Navigation, theme selection, and research topics |
| [network.js](network.js) | SVG network, connections, and signal animation |

</details>
