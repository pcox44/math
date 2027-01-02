# Mr. Cox's Math Stuff

**To update a link:** open `links.js`, find the course and unit, and replace the address between the quotes. Leave the quotes empty (`""`) if something isn't ready, and the page will say "coming soon."

**To replace a PDF:** upload a new file with the same name into the same folder inside `files`. The link keeps working.

- `files/`: the PDFs, in `ab`, `bc`, `a2`, and `sheets`
- `links.js`: every link and unit name. Algebra 2 projects and Mandos named "Unit 3" show up in Unit 3's row on the page.
- `style.css`: colors and layout for every page
- `site.js`: builds the pages from `links.js` (you shouldn't need to change this)
- `index.html`: the home page
- `ab-lab.html`, `bc-lab.html`, `algebra2-lab.html`: Interactive Notes, one page per course
- `lab/lessons.js`: one line per topic, with its lesson numbers (edit this to rename a topic or fix a number)
- `lab/notes.js`: the notes box for each topic, one line per bullet
- `lab/a2/`: the same files for Algebra 2
- `lab/lab.js`: the graphs and quick checks
- `lab/match.js`: the Match Them Up activities under the quick checks, a list of pairs for each topic (`lab/match.css` is how they look). The Algebra 2 ones are in `lab/a2/match.js`
- `lab/boxes.js`: the boxes from the unit packets, copied word for word, that open each topic's Notes box (`lab/pk.js` puts them on the page and `lab/pk.css` is how they look; pictures from the packets are in `lab/pk/`)
- `sims/`: the probability and number simulations
