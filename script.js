'use strict';
const menu = document.querySelector('#menu');
const navigation = document.querySelector('#navigation');
function setMenu(open) {
  navigation.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
}
menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'));
navigation.addEventListener('click', event => { if (event.target.matches('a')) setMenu(false); });
document.addEventListener('keydown', event => { if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {setMenu(false); menu.focus();} });
window.matchMedia('(min-width:1000px)').addEventListener('change', () => setMenu(false));
const themeButton = document.querySelector('#theme');
function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  themeButton.textContent = theme === 'dark' ? 'Light mode' : 'Dark mode';
  themeButton.setAttribute('aria-pressed', String(theme === 'light'));
}
let currentTheme = 'dark';
try { if (localStorage.getItem('portfolio-theme') === 'light') currentTheme = 'light'; } catch (error) { /* Storage can be unavailable in private browsing. */ }
applyTheme(currentTheme);
themeButton.addEventListener('click', () => {currentTheme = currentTheme === 'dark' ? 'light' : 'dark'; applyTheme(currentTheme); try {localStorage.setItem('portfolio-theme',currentTheme);} catch (error) { /* Theme still works without storage. */ }});
const projects = [
  {title:'ARCV',type:'Web',image:'images/project1.jpg',alt:'Concept illustration of a dark creative archive interface with a modular gallery',description:'A concept for a creative community and digital archive where artists can discover and share work. The design explores a categorized feed and a distinctive visual identity.',tools:'Web development · UI/UX'},
  {title:'Three.js Space Game',type:'Game',image:'images/project2.jpg',alt:'Concept illustration of a planet and orbital objects against a star field',description:'An experimental first-person space exploration game concept using Three.js, exploring movement, planetary environments and interactive storytelling.',tools:'JavaScript · Three.js · 3D'},
  {title:'Photography Portfolio',type:'Photography',image:'images/project3.jpg',alt:'Graphic concept of a film contact sheet with abstract street photography compositions',description:'An ongoing personal exploration of film and digital photography, street scenes and skateboarding, with an emphasis on framing, light and atmosphere.',tools:'Photography · Editing · Composition'}
];
// JSON serialization and parsing are used in the actual gallery data flow.
const projectJSON = JSON.stringify(projects);
const galleryData = JSON.parse(projectJSON);
const gallery = document.querySelector('#gallery');
const filter = document.querySelector('#category');
function renderProjects(category) {
  gallery.replaceChildren();
  let count = 0;
  for (const project of galleryData) {
    if (category !== 'all' && project.type !== category) continue;
    const card = document.createElement('article'); card.className = 'project';
    const image = document.createElement('img'); image.src = project.image; image.alt = project.alt; image.width = 960; image.height = 600; image.loading = 'lazy'; image.decoding = 'async';
    const content = document.createElement('div'); content.className = 'project-content';
    for (const [tag, value, className] of [['p',project.type.toUpperCase()+' / CONCEPT PREVIEW','project-type'],['h3',project.title,''],['p',project.description,''],['p',project.tools,'muted']]) {
      const element = document.createElement(tag); element.textContent = value; element.className = className; content.append(element);
    }
    card.append(image,content); gallery.append(card); count++;
  }
  document.querySelector('#project-count').textContent = `${count} project${count === 1 ? '' : 's'} shown`;
}
renderProjects('all');
filter.addEventListener('change', () => renderProjects(filter.value));
const form = document.querySelector('#contact-form');
const feedback = document.querySelector('#feedback');
const fields = ['name','email','topic','message','consent'].map(id => document.getElementById(id));
function validateField(field) {
  let message = '';
  if (field.id === 'name' && field.value.trim().length < 2) message = 'Enter a name with at least 2 characters.';
  else if (field.id === 'email' && !field.validity.valid) message = 'Enter a valid email address, such as name@example.com.';
  else if (field.id === 'topic' && !field.value) message = 'Choose a topic.';
  else if (field.id === 'message' && field.value.trim().length < 10) message = 'Enter a message with at least 10 characters.';
  else if (field.id === 'consent' && !field.checked) message = 'Confirm that you understand this is a demonstration.';
  else if (!field.validity.valid) message = 'Check the format and length of this field.';
  document.getElementById(field.id + '-error').textContent = message;
  field.setAttribute('aria-invalid', String(Boolean(message)));
  return !message;
}
for (const field of fields) field.addEventListener('input', () => {feedback.textContent = ''; if (field.hasAttribute('aria-invalid')) validateField(field);});
form.addEventListener('submit', event => {
  event.preventDefault();
  const invalid = fields.filter(field => !validateField(field));
  if (invalid.length) {feedback.textContent = 'Please correct the indicated fields.'; invalid[0].focus(); return;}
  feedback.textContent = 'Success! Your message passed validation. No data was sent or stored.';
  form.reset(); fields.forEach(field => field.removeAttribute('aria-invalid'));
});
