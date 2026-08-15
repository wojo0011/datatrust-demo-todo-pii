const form = document.querySelector('#todo-form');
const input = document.querySelector('#todo-input');
const list = document.querySelector('#todo-list');
const empty = document.querySelector('#empty-state');

let todos = JSON.parse(localStorage.getItem('datatrust-demo-todos') || '[]');

function save(){
  localStorage.setItem('datatrust-demo-todos', JSON.stringify(todos));
}

function render(){
  list.innerHTML = '';
  todos.forEach(todo => {
    const item = document.createElement('li');
    const text = document.createElement('span');
    const remove = document.createElement('button');
    text.textContent = todo.text;
    remove.type = 'button';
    remove.textContent = 'Remove';
    remove.addEventListener('click', () => {
      todos = todos.filter(entry => entry.id !== todo.id);
      save();
      render();
    });
    item.append(text, remove);
    list.append(item);
  });
  empty.hidden = todos.length > 0;
}

form.addEventListener('submit', event => {
  event.preventDefault();
  const text = input.value.trim();
  if(!text) return;
  todos.push({id: crypto.randomUUID(), text});
  input.value = '';
  save();
  render();
});

render();
