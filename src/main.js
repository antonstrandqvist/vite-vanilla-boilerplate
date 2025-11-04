import { people } from './data'; 
import './style.css'
import { renderPerson } from './render';
import { fetchImage } from './api';


const state = {
  likes: 0
}

function renderTotalLikes() {
  const likes = document.querySelector('.likes')
  likes.innerHTML = state.likes;
}
  
function renderButton() {
  const button = document.querySelector('button');
  button.innerHTML = `LIKE ${state.likes}`;
}


function setState(newState) {
  Object.assign(state, newState);
  renderTotalLikes();
  renderButton();
}

document.querySelector('button').addEventListener('click', () => {
  setState({ likes: state.likes + 1 });
});

async function init() {
  const images = await fetchImage();
  const totalLikes = images.data.reduce((sum, item) => sum + item.likes_count, 0)
  setState({likes: totalLikes});
}

init();




const peopleWithLabel = people.map((item) => {
  return {
    ...item,
    label: item.age > 30 ? `old` : `young`
  }
});

const oldPeople = people.filter((item) => item.name.includes('a'));

const combinedAge = people.reduce((sum, item) => sum + item.age, 0);
 

// images.data.map((img) => renderPerson(img))

