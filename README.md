# BookNest – Book Discovery Website

## Student details
- Name: Sibgha Mumtaz
- Roll number: 2602967
- Section: A

## Website description
BookNest is a responsive book-discovery website. Visitors can learn about the project, browse a collection of books, search by title or author, filter by genre, change the colour theme and use a validated contact form.BookNest is designed to provide a simple, accessible, and user-friendlybrowsing experience for book lovers.

## Pages
- `index.html` – Home
- `about.html` – About BookNest
- `gallery.html` – Searchable and filterable book collection
- `contact.html` – Contact form with client-side validation

## Features and course concepts
- Semantic HTML5 structure, navigation, table, lists, links and labelled form fields.
- External CSS, CSS variables, selector types, Flexbox, Grid and responsive media queries.
- JavaScript event listeners, arrow functions, template literals and array `filter()`.
- JSON book data loaded with `fetch()` and `async/await`.
  Dynamic book collection loaded from a structured JSON data file.
- DOM cards created using `createElement()`, `textContent` and `append()`.
- Search and category filtering without reloading.
- Mobile navigation and dark-mode preference stored with `localStorage`.
- Current year displayed using the Date object.
  Responsive navigation for desktop and mobile screens.
  Search and category filtering for browsing the book collection.
  Contact form validation with helpful error messages.
  Dark mode with saved user preference using localStorage.
  Four integrated pages: Home, About, Gallery and Contact

## Testing
- Local testing: VS Code Live Server.
- Browsers tested: Microsoft Edge
- Mobile testing: Testing responsive layout using Microsoft Edge DevTools (Responsive Mode, 360px width).
- HTML validation: W3C validator result 
  index.html: No errors, one warning.
  about.html: No errors or warnings.
  gallery.html: No errors or warnings.
  contact.html: No errors or warnings.
- Browser console:No errors after testing.

## Live website
https://github.com/sibghamumtaz/cs181-website-2602967

## Screenshots
images/desktop-home.png
images/mobile-home.png
## Credits
- Fonts: Google Fonts (DM Sans and Playfair Display).
- Book titles and authors are used as sample catalogue content.
- Code structure and implementation were developed with assistance from ChatGPT (OpenAI). Review, test and understand the code before submission.
  This project was developed as part of the CS-181L Semester assignment.

## Running locally
Open the project folder in VS Code and use the Live Server extension to open `index.html`. The collection page uses `fetch()` and should not be opened directly through a `file://` URL.
## Project Status
BookNest includes four responsive pages with interactive features and a dynamically loaded book collection.