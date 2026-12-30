# What to cook

My recipe book, and a page that picks dinner when I can't decide. Plain HTML, CSS and JavaScript with no build step, hosted on GitHub Pages.

## Add a recipe

Open `recipes.js`, copy one of the recipe blocks, change it, and commit. This works from a phone too, using the pencil icon on github.com.

| Field | What it does |
| --- | --- |
| `id` | Used in the link. Lowercase words with dashes, and unique |
| `title`, `summary` | Name and one-line description |
| `minutes`, `serves` | Total time, and the servings the amounts are written for |
| `tags` | Each new tag becomes a button on the home page that picks a random dish with that tag. Start with the cuisine: `Filipino`, `Italian`, `Chinese` or `Japanese`. Use `Want to try` until you have cooked it |
| `color` | `jade`, `yolk`, `plum`, `chili`, `sea` or `lime` |
| `photo` | Optional. Put a square picture in `photos/` and write `"photos/name.jpg"` |
| `art` | Optional drawing from `art.js`. With no `art` or `photo`, a plain bowl is shown |
| `ingredients` | `[amount, "unit", "name", "optional note"]`. Use `null` for "to taste" |
| `steps` | `"text"`, or `["text", 5]` to add a 5-minute timer |
| `chef` | Optional chef’s note under the method, for your own trick |
| `tip` | Optional note under the method |
| `trivia` | Optional fun fact, shown below the tip. For several paragraphs, use `["one", "two"]` |
| `pairs` | Optional list of recipe `id`s that go well with it |
| `source` | Optional video you learned it from: `{ title: "...", by: "...", url: "..." }` |

Amounts scale with servings, so avoid repeating exact amounts inside the steps or notes.

## Add a lesson

The Learn to cook page reads `lessons.js`. Copy a block and change it. `id`, `title`, `summary`, `minutes`, `color`, `photo`, `art` and `tip` work as they do for recipes.

| Field | What it does |
| --- | --- |
| `needTitle`, `need` | Heading and list of what you need, written like recipe ingredients |
| `steps` | Plain text, one per step |
| `why` | `["name", "explanation"]` for each reason it works |
| `choicesTitle`, `choices` | Optional second list in the same format |
| `practice` | Optional list of recipe `id`s that use the technique |
| `source` | Optional video: `title`, `by`, `url`, and `recipe` as `["text", "link"]` |

## Run it locally

```bash
python3 -m http.server 4173
```

Then open http://localhost:4173.
