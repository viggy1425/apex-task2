/* ---------- Form Validation ---------- */
const form = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');

form.addEventListener('submit', function(e) {
  e.preventDefault();
  let name = document.getElementById('name').value.trim();
  let email = document.getElementById('email').value.trim();
  let message = document.getElementById('message').value.trim();

  if (name === '' || email === '' || message === '') {
    formMessage.style.color = 'red';
    formMessage.textContent = "All fields are required!";
    return;
  }

  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (!email.match(emailPattern)) {
    formMessage.style.color = 'red';
    formMessage.textContent = "Please enter a valid email!";
    return;
  }

  formMessage.style.color = 'green';
  formMessage.textContent = "Form submitted successfully!";
  form.reset();
});

/* ---------- To-do List ---------- */
const todoInput = document.getElementById('todo-input');
const todoList = document.getElementById('todo-list');

todoInput.addEventListener('keypress', function(e) {
  if (e.key === 'Enter' && todoInput.value.trim() !== '') {
    addTask(todoInput.value.trim());
    todoInput.value = '';
  }
});

function addTask(taskText) {
  const li = document.createElement('li');
  li.textContent = taskText;

  const removeBtn = document.createElement('button');
  removeBtn.textContent = "X";
  removeBtn.onclick = () => li.remove();

  li.appendChild(removeBtn);
  todoList.appendChild(li);
}
