# Yusen (Eason) Zhao

Open index.html for a quick preview. For normal PDF download behavior, run `python3 -m http.server 8000 --bind 127.0.0.1` inside this folder and open http://127.0.0.1:8000/. Stop with Control-C. The site uses relative paths and .nojekyll, so the contents of this folder can serve as a GitHub Pages root without a build.

## Editing

- Edit index.html for biography, education, skills and links. Review the first-year wording each academic year. The five research questions are suggested personal interests, with no claims of research experience. Keep buttons and articles in matching order.
- To add a project, copy the article inside project-template into completed-projects and replace its URL, title and description. Repeat for each finished project. main.js reveals the section and navigation link when it finds the first article.
- Replace assets/documents/resume.pdf to update both CV buttons and the download. Check embedded links whenever your email changes.
- Both themes show the original portrait in full color. The circular crop is set in style.css. The JPEG files are unchanged.
- main.js handles navigation, topics and theme. The browser follows the system until you toggle the theme. Clear the yz-theme local storage key to follow the system again.
- network.js draws an illustrative feedforward network. Hover a neuron or select a layer to trace connections. Select it again to clear. The signals illustrate information flow without training or running a model.
