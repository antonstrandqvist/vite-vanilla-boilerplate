import './style.css'
import { createPagination } from './pagination';
const container = document.getElementById('app');
const button = document.querySelector('button');
let page = 1
let pages = 20


function fetchImages(page) {
  fetch(`https://image-feed-api.vercel.app/api/images?page=${page}`)
  .then(resp => resp.json())
  .then(json => console.log(json))
}

function init() {
  fetchImages(1);
  for(let i = 1; i <= pages; i++) {
    createPagination(i);
  } 
}

function handelClick() {
  page++
  fetchImages(page)
}

button.addEventListener('click',handelClick);


init();

