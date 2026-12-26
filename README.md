# Multi-page Resume and Bio-data Website

A clean, modern, and responsive **Multi-page Resume and Bio-data Website** built for **Web Technology Lab Assignment 1** using only:

- **HTML5** (semantic page structure)
- **CSS3** (modern navy blue, white, and light blue theme + responsive design)
- **JavaScript** (interactive logic and form validation)
- **jQuery** (smooth animations, mobile menu, filters, and transitions)

No frameworks (like React, Angular, or Bootstrap) are used.

---

## Project Folder Structure

```text
WEB_PROJECT/
├── index.html          # Home page (welcome section, photo, intro, objective, buttons)
├── resume.html         # Resume page (education, skills, languages, projects, certifications, achievements)
├── biodata.html        # Bio-data page (personal details, languages, hobbies, strengths, declaration)
├── contact.html        # Contact page (email, phone, GitHub, LinkedIn, interactive message form)
├── style.css           # Shared stylesheet for all four webpages
├── script.js           # Shared JavaScript and jQuery functionality
├── images/
│   └── profile.jpg     # Placeholder profile photo (replace with your own)
└── README.md           # Project overview, run guide, and GitHub Pages hosting steps
```

---

## Pages Included

1. **Home Page (`index.html`)**
   - Time-based welcome greeting (JavaScript) and dismissible welcome bar (jQuery)
   - Circular profile photo placeholder (`images/profile.jpg`)
   - Name, short introduction, and career objective
   - Buttons to view Resume, Contact, and an interactive "Say Hello" message
   - Quick overview cards linking to all sections

2. **Resume Page (`resume.html`)**
   - Career objective and quick jump links (smooth scrolling)
   - Educational qualifications table
   - Technical skills with animated progress bars (jQuery)
   - Programming languages and tools
   - Academic projects with category filter buttons and expandable details (jQuery)
   - Certifications and achievements
   - Print / Save as PDF button

3. **Bio-data Page (`biodata.html`)**
   - Profile thumbnail and structured personal information table
   - Full name, date of birth, gender, nationality, and contact placeholders
   - Languages known, hobbies & interests, and strengths
   - Toggleable Declaration section (jQuery) and Print Bio-data button

4. **Contact Page (`contact.html`)**
   - Email address with one-click **Copy Email** button (JavaScript)
   - Phone number, GitHub profile, LinkedIn profile, and location cards
   - Client-side message form with JavaScript validation and jQuery confirmation animation

---

## How to Customize With Your Own Details

1. **Replace the Profile Photo**
   - Put your own square photo inside the `images/` folder and name it `profile.jpg` (replacing the existing placeholder).
2. **Replace Text Placeholders**
   - Open `index.html`, `resume.html`, `biodata.html`, and `contact.html` in VS Code (or any editor).
   - Search for `[` to quickly find placeholders like `[Your Full Name]`, `[College Name]`, `[Year]`, and replace them with your real information.
   - Update your brand initials (`YN`) inside the navbar and footer of each HTML file.
   - Update your skill percentages (`data-level="85"` and the visible label) in `resume.html`.
   - Update your Email, Phone, GitHub, and LinkedIn links in `contact.html`.

---

## How to Run Locally

1. Open the `WEB_PROJECT` folder on your computer.
2. Double-click **`index.html`** to open it in any web browser (Chrome, Edge, Firefox).
3. Use the navigation bar to move between **Home**, **Resume**, **Bio-data**, and **Contact**.
   - *(Optional)* In VS Code, you can also install the **Live Server** extension, right-click `index.html`, and click **Open with Live Server**.
   - *Note:* An internet connection is recommended so Google Fonts and the jQuery CDN load properly.

---

## How to Host on GitHub Pages (Free Cloud URL)

1. Sign in to [GitHub](https://github.com/) and create a **new public repository** (for example: `resume-biodata-website`).
2. Upload all files and the `images/` folder from `WEB_PROJECT/` into the repository root so `index.html` is at the top level.
   - Alternatively, using Git in a terminal inside `WEB_PROJECT`:
     ```bash
     git init
     git add .
     git commit -m "Initial commit: Multi-page Resume and Bio-data website"
     git branch -M main
     git remote add origin https://github.com/<your-username>/<your-repo-name>.git
     git push -u origin main
     ```
3. On GitHub, open your repository and go to **Settings** → **Pages**.
4. Under **Build and deployment** → **Source**, choose **Deploy from a branch**.
5. Select branch **`main`** and folder **`/ (root)`**, then click **Save**.
6. Wait 1–2 minutes and refresh the **Pages** settings page. Your live URL will appear at:
   ```text
   https://<your-username>.github.io/<your-repo-name>/
   ```

---

## Technologies Used

- HTML5
- CSS3 (Flexbox, Grid, Custom Properties, Media Queries, Print Styles)
- Vanilla JavaScript (DOM manipulation, Date API, Clipboard API, Form Validation)
- jQuery 3.7.1 (CDN)
