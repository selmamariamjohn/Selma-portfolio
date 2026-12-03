# Selma Mariam John — BCA Portfolio

A responsive, beginner-friendly portfolio built with HTML5, CSS3, and vanilla JavaScript.

## Folder structure

```text
portfolio/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
└── assets/
    ├── images/
    ├── certificates/
    └── icons/
```

## Run the website

1. Extract the `portfolio` folder.
2. Open the folder in VS Code or another code editor.
3. Double-click `index.html`, or right-click it and choose **Open with** your browser.
4. No package installation, build step, or local server is required.

An internet connection is used only for the optional Google Fonts stylesheet. The site still works without it, using fallback fonts.

## Personalise it before publishing

- **Photo:** Add a portrait to `assets/images/` and replace the `.photo-placeholder` block in `index.html` with an `<img>` element. Give it useful alt text.
- **Resume:** Add your PDF as `assets/selma-resume.pdf`, or change the download link to your actual resume file. Remove the button if you do not want to publish a resume.
- **Social links and email:** Search `index.html` for `github.com`, `linkedin.com`, and `your.email@example.com`; replace the sample destinations with your own public profile URLs and a suitable contact email.
- **Skills:** Edit the skill cards in the Technical Skills section. Remove any skill you have not studied yet, and use accurate labels such as Learning or Practising.
- **Achievements:** Replace every sample achievement with a genuine title, short explanation, date, category, and evidence link/image. Delete entries that do not apply. Do not publish placeholder claims as real achievements.
- **Projects:** Update each project description and technology list after you have built it. Replace the GitHub and demo links with the specific repository and deployed demo URLs. Remove project ideas you have not completed, or label them clearly as planned.
- **Certificates:** Put genuine certificate files in `assets/certificates/`. For each `.cert-preview` button, update `data-title`, `data-org`, `data-date`, and `data-file`, for example `data-file="assets/certificates/python-course.pdf"`. Update the visible title and issuer text too.
- **Education and activities:** Replace “Add year”, “Add date”, and other prompts with accurate information. Do not share private student ID numbers or home address.
- **Colours:** Edit the CSS custom properties at the top of `css/style.css`.

## Contact form note

The contact form performs client-side validation only. It does not send, save, or email messages. To receive messages, connect a trusted form backend/service or build a server-side endpoint, then update the JavaScript accordingly.

## Accessibility and behaviour

The site includes semantic sections, keyboard-friendly links and buttons, form labels, a skip link, reduced-motion support, responsive navigation, active-section highlighting, scroll reveals, a theme toggle, a typing effect, certificate detail dialogs, and a back-to-top button.
