// Main JavaScript file for BookNest website
// Shared navigation, theme, footer year, collection rendering and form validation.
document.addEventListener('DOMContentLoaded', () => {
  const yearElements = document.querySelectorAll('.current-year');
  yearElements.forEach((element) => { element.textContent = new Date().getFullYear(); });

  const menuButton = document.querySelector('.menu-toggle');
  const navLinks = document.querySelector('.nav-links');
  if (menuButton && navLinks) {
    menuButton.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      menuButton.setAttribute('aria-expanded', String(isOpen));
    });
  }

  const themeButtons = document.querySelectorAll('.theme-toggle');
  const savedTheme = localStorage.getItem('booknest-theme');
  if (savedTheme === 'dark') document.body.classList.add('dark');
  themeButtons.forEach((button) => {
    button.addEventListener('click', () => {
      document.body.classList.toggle('dark');
      const theme = document.body.classList.contains('dark') ? 'dark' : 'light';
      localStorage.setItem('booknest-theme', theme);
    });
  });

  const grid = document.querySelector('#book-grid');
  if (grid) loadBooks();

  const form = document.querySelector('#contact-form');
  if (form) setupContactForm(form);
});

async function loadBooks() {
  const grid = document.querySelector('#book-grid');
  const searchInput = document.querySelector('#book-search');
  const count = document.querySelector('#results-count');
  const filterButtons = document.querySelectorAll('.filter-button');
  let books = [];
  let selectedCategory = 'All';

  try {
    const response = await fetch('data/items.json');
    if (!response.ok) throw new Error(`Could not load book data (${response.status}).`);
    books = await response.json();
    renderBooks();
  } catch (error) {
    grid.textContent = 'The book collection could not be loaded. Please open this site with VS Code Live Server or GitHub Pages.';
    count.textContent = 'Unable to load books.';
    console.error(error);
  }

  function renderBooks() {
    const query = searchInput.value.trim().toLowerCase();
    const matchingBooks = books.filter((book) => {
      const matchesCategory = selectedCategory === 'All' || book.category === selectedCategory;
      const matchesQuery = `${book.title} ${book.author}`.toLowerCase().includes(query);
      return matchesCategory && matchesQuery;
    });
    grid.replaceChildren();
    matchingBooks.forEach((book) => {
      const card = document.createElement('article');
      card.className = 'book-card';
      const cover = document.createElement('div');
      cover.className = 'book-cover';
      cover.style.background = book.coverColor;
      const coverTitle = document.createElement('span');
      coverTitle.textContent = book.title;
      cover.append(coverTitle);
      const info = document.createElement('div');
      info.className = 'book-info';
      const title = document.createElement('h3');
      title.textContent = book.title;
      const author = document.createElement('p');
      author.className = 'book-author';
      author.textContent = `by ${book.author}`;
      const description = document.createElement('p');
      description.textContent = book.description;
      const category = document.createElement('span');
      category.className = 'category-tag';
      category.textContent = book.category;
      info.append(title, author, description, category);
      card.append(cover, info);
      grid.append(card);
    });
    count.textContent = `${matchingBooks.length} book${matchingBooks.length === 1 ? '' : 's'} found`;
    if (matchingBooks.length === 0) {
      const empty = document.createElement('p');
      empty.textContent = 'No books match your search. Try another title or category.';
      grid.append(empty);
    }
  }

  searchInput.addEventListener('input', renderBooks);
  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      selectedCategory = button.dataset.category;
      filterButtons.forEach((item) => item.classList.toggle('active', item === button));
      renderBooks();
    });
  });
}

function setupContactForm(form) {
  const message = document.querySelector('#form-message');
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const name = form.elements.fullName.value.trim();
    const email = form.elements.email.value.trim();
    const interest = form.elements.interest.value;
    const userMessage = form.elements.message.value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (name.length < 2 || !emailPattern.test(email) || !interest || userMessage.length < 10) {
      message.textContent = 'Please complete every field and enter a valid email address. Your message should be at least 10 characters.';
      message.className = 'form-message error';
      return;
    }
    message.textContent = `Thank you, ${name}! Your message has passed validation. This demo does not send messages to a server.`;
    message.className = 'form-message success';
    form.reset();
  });
}
