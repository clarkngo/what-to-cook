# What to cook

My recipe book, and a page that picks dinner when I can't decide. Plain HTML, CSS and JavaScript with no build step, hosted on GitHub Pages.

## Add a recipe

Open `recipes.js`, copy one of the recipe blocks, change it, and commit. This works from a phone too, using the pencil icon on github.com.

| Field | What it does |
| --- | --- |
| `id` | Used in the link. Lowercase words with dashes, and unique |
| `title`, `summary` | Name and one-line description |
| `minutes`, `serves` | Total time, and the servings the amounts are written for |
| `tags` | Each new tag becomes a filter on the home page |
| `color` | `jade`, `yolk`, `plum`, `chili`, `sea` or `lime` |
| `photo` | Optional. Put a square picture in `photos/` and write `"photos/name.jpg"` |
| `art` | Optional drawing from `art.js`. With no `art` or `photo`, a plain bowl is shown |
| `ingredients` | `[amount, "unit", "name", "optional note"]`. Use `null` for "to taste" |
| `steps` | `"text"`, or `["text", 5]` to add a 5-minute timer |
| `tip` | Optional note under the method |

Amounts scale with servings, so avoid repeating exact amounts inside the steps or notes.

## Run it locally

```bash
python3 -m http.server 4173
```

Then open http://localhost:4173.
