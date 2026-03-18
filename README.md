# Open Source Workshop Contributors

A beginner-friendly project for practicing your first open source contribution.

## Project Files

- `index.html` - Main page with modern contributor cards and a form
- `contributors.html` - Simple page where you add your contributor card manually
- `styles.css` - Shared styling for both pages
- `script.js` - JavaScript for adding cards from the form on `index.html`
- `ATTENDANCE.md` - Workshop attendance list

## Step-by-Step Contribution Guide

### 1. Fork this repository

1. Open the repository in your browser.
2. Click the **Fork** button (top-right).
3. Wait for GitHub to create a copy under your account.

ASCII view:

```text
Original Repository  --->  Fork Button  --->  Your Fork
```

### 2. Clone your fork locally

1. Copy your fork URL from GitHub.
2. Run this command in your terminal:

```bash
git clone https://github.com/YOUR-USERNAME/Open-SourceContribution-For-Beginners.git
cd Open-SourceContribution-For-Beginners
```

### 3. Add your name to `contributors.html`

1. Open `contributors.html`.
2. Find this comment:

```html
<!-- START: Add your contributor card below this line -->
```

3. Paste your card below it using this exact structure:

```html
<div class="contributor-card"><h3>Your Name</h3><p>your.email@example.com</p><span class="date">2024-03-18</span></div>
```

Example with line breaks (same content, easier to read):

```html
<div class="contributor-card">
  <h3>Your Name</h3>
  <p>your.email@example.com</p>
  <span class="date">2024-03-18</span>
</div>
```

### 4. Add your name to `ATTENDANCE.md`

1. Open `ATTENDANCE.md`.
2. Add a new line in this format:

```md
- Your Name (your-github-username) - 2024-03-18
```

### 5. Commit your changes

Run:

```bash
git add contributors.html ATTENDANCE.md
git commit -m "Add Your Name to contributors and attendance"
```

### 6. Push to your fork

```bash
git push origin main
```

If your default branch is `master`, use:

```bash
git push origin master
```

### 7. Create a Pull Request (PR)

1. Go to your fork on GitHub.
2. Click **Compare & pull request**.
3. Set:
   - Base repository: original workshop repo
   - Head repository: your fork
4. Add a short title and description.
5. Click **Create pull request**.

ASCII view:

```text
Edit files -> Commit -> Push -> Open PR -> Maintainer reviews -> Merge
```

## Beginner Tips

- Keep your change small: only add your card + attendance line.
- Do not delete someone else's contribution.
- If you get merge conflicts, ask the workshop mentor for help.

## Optional Screenshot Placeholders

You can add screenshots in this folder and link them here:

```md
![Fork button example](./screenshots/fork-example.png)
![Pull request page example](./screenshots/pr-example.png)
```
