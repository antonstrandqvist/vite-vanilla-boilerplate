export function renderPerson(person) {
    const p = document.createElement('p')
    p.innerHTML = person.id;
    document.body.appendChild(p);
}

export function renderError(error) {
    const p = document.createElement('p')
    p.innerHTML = error
     document.body.appendChild(p);
}

export function handelLoading(loading) {
    const loader = document.querySelector('.loader');
    loader.style.opacity = loading ? 1 : 0;
}