export function createPagination(page) {
  const button = document.createElement('button');
  button.innerHTML = `page ${page}`;
  button.addEventListener('click',() => fetchImages(page));
  container.appendChild(button)
}