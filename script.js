// Navigation
function showSection(id) {
  document.querySelectorAll('.content').forEach(sec => sec.classList.add('hidden'));
  document.getElementById(id).classList.remove('hidden');
}

// Sample Data
let books = [];
let birthdays = [];
let friends = [];
let watchlist = [];
let habits = {};
let currentYearMonth = "";

// Render Functions
function renderBooks() {
  let table = document.getElementById("booksTable");
  table.innerHTML = "<tr><th>Title</th><th>Author</th><th>Status</th><th>Rating</th><th>Thoughts</th><th>Actions</th></tr>";
  books.forEach((b,i)=>{
    table.innerHTML += `<tr>
      <td>${b.title}</td><td>${b.author}</td><td>${b.status}</td><td>${b.rating}</td><td>${b.thoughts||""}</td>
      <td><button onclick="openModal('books',${i})">Edit</button><button onclick="deleteBook(${i})">Delete</button></td>
    </tr>`;
  });
}
function renderBirthdays() {
  let table = document.getElementById("birthdayTable");
  table.innerHTML = "<tr><th>Name</th><th>Month</th><th>Date</th><th>Place</th><th>Relationship</th><th>Actions</th></tr>";
  birthdays.forEach((b,i)=>{
    table.innerHTML += `<tr>
      <td>${b.name}</td><td>${b.month}</td><td>${b.date}</td><td>${b.place}</td><td>${b.relationship}</td>
      <td><button onclick="openModal('birthdays',${i})">Edit</button><button onclick="deleteBirthday(${i})">Delete</button></td>
    </tr>`;
  });
}
function renderFriends() {
  let table = document.getElementById("friendsTable");
  table.innerHTML = "<tr><th>Name</th><th>Photo</th><th>Number</th><th>Birthday</th><th>School/College</th><th>About</th><th>Actions</th></tr>";
  friends.forEach((f,i)=>{
    table.innerHTML += `<tr>
      <td>${f.name}</td><td>${f.photo}</td><td>${f.number}</td><td>${f.birthday}</td><td>${f.school}</td><td>${f.about}</td>
      <td><button onclick="openModal('friends',${i})">Edit</button><button onclick="deleteFriend(${i})">Delete</button></td>
    </tr>`;
  });
}
function renderWatchlist() {
  let table = document.getElementById("watchlistTable");
  table.innerHTML = "<tr><th>Type</th><th>Theme</th><th>Status</th><th>Progress</th><th>Actions</th></tr>";
  watchlist.forEach((w,i)=>{
    table.innerHTML += `<tr>
      <td>${w.type}</td><td>${w.theme}</td><td>${w.status}</td><td>${w.progress}</td>
      <td><button onclick="openModal('watchlist',${i})">Edit</button><button onclick="deleteWatchlist(${i})">Delete</button></td>
    </tr>`;
  });
}

// Delete Functions
function deleteBook(i){ books.splice(i,1); renderBooks(); }
function deleteBirthday(i){ birthdays.splice(i,1); renderBirthdays(); }
function deleteFriend(i){ friends.splice(i,1); renderFriends(); }
function deleteWatchlist(i){ watchlist.splice(i,1); renderWatchlist(); }

// Habits
function openHabits() {
  let year = document.getElementById("yearSelect").value;
  let month = document.getElementById("monthSelect").value;
  currentYearMonth = `${year}-${month}`;
  if(!habits[currentYearMonth]) habits[currentYearMonth] = [];
  renderHabits();
}
function renderHabits() {
  let area = document.getElementById("habitsArea");
  let list = habits[currentYearMonth];
  area.innerHTML = `<h3>${currentYearMonth} Habits</h3>
    <button onclick="openModal('habits')">Add Habit</button>
    <table>
      <tr><th>Day</th><th>Habit</th><th>Status</th><th>Notes</th><th>Actions</th></tr>
    </table>`;
  let table = area.querySelector("table");
  list.forEach((h,i)=>{
    table.innerHTML += `<tr>
      <td>${h.day}</td><td>${h.habit}</td><td>${h.status}</td><td>${h.notes||""}</td>
      <td><button onclick="openModal('habits',${i})">Edit</button><button onclick="deleteHabit(${i})">Delete</button></td>
    </tr>`;
  });
  let completed = list.filter(h=>h.status==="Completed").length;
  area.innerHTML += `<p>Progress: ${completed}/${list.length} habits completed</p>`;
}
function deleteHabit(i){ habits[currentYearMonth].splice(i,1); renderHabits(); }

// Modal Logic
let currentEditIndex = null;
let currentSection = null;

function openModal(section, index=null) {
  currentSection = section;
  currentEditIndex = index;
  document.getElementById("modal").style.display = "block";
  document.getElementById("modalTitle").innerText = index===null ? "Add New" : "Edit";

  let fields = "";
  if(section==="books"){
    fields = `
      <label>Title <input name="title" required></label>
      <label>Author <input name="author"></label>
      <label>Status 
        <select name="status">
          <option>Todo</option><option>In Progress</option><option>Completed</option><option>Unpurchased</option>
        </select>
      </label>
      <label>Rating <input name="rating"></label>
      <label>Thoughts <textarea name="thoughts"></textarea></label>
    `;
    if(index!==null){
      let b = books[index];
      fields = fields.replace('required>', `required value="${b.title}">`)
                     .replace('name="author">', `name="author" value="${b.author}">`)
                     .replace('name="rating">', `name="rating" value="${b.rating}">`)
                     .replace('</textarea>', `${b.thoughts||""}</textarea>`);
    }
  }
  else if(section==="birthdays"){
    fields = `
      <label>Name <input name="name" required></label>
      <label>Month <input name="month"></label>
      <label>Date <input name="date"></label>
      <label>Place <input name="place"></label>
      <label>Relationship 
        <select name="relationship">
          <option>Family</option><option>Friend</option><option>Colleague</option><option>Other</option>
        </select>
      </label>
    `;
    if(index!==null){
      let b = birthdays[index];
      fields = fields.replace('required>', `required value="${b.name}">`);
    }
  }
  else if(section==="friends"){
    fields = `
      <label>Name <input name="name" required></label>
      <label>Photo URL <input name="photo"></label>
      <label>Number <input name="number"></label>
      <label>Birthday <input name="birthday"></label>
      <label>School/College <input name="school"></label>
      <label>About <textarea name="about"></textarea></label>
    `;
    if(index!==null){
      let f = friends[index];
      fields = fields.replace('required>', `required value="${f.name}">`)
                     .replace('name="photo">', `name="photo" value="${f.photo}">`)
                     .replace('name="number">', `name="number" value="${f.number}">`)
                     .replace('name="birthday">', `name="birthday" value="${f.birthday}">`)
                     .replace('name="school">', `name="school" value="${f.school}">`)
                     .replace('</textarea>', `${f.about}</textarea>`);
    }
  }
  else if(section==="watchlist"){
    fields = `
      <label>Type 
        <select name="type"><option>Anime</option><option>Series</option><option>Movie</option></select>
      </label>
      <label>Theme <input name="theme"></label>
      <label>Status 
        <select name="status">
          <option>Todo</option><option>In Progress</option><option>Completed</option><option>Unpurchased</option>
        </select>
      </label>
      <label>Progress 
        <select name="progress">
          <option>0%</option><option>25%</option><option>50%</option><option>75%</option><option>100%</option>
        </select>
      </label>
    `;
    if(index!==null){
      let w = watchlist[index];
      fields = fields.replace('name="theme">', `name="theme" value="${w.theme}">`);
    }
  }
  else if(section==="habits"){
    fields = `
      <label>Day <input name="day" type="number" min="1" max="31" required></label>
      <label>Habit <input name="habit" required></label>
      <label>Status 
        <select name="status">
          <option>Todo</option><option>Completed</option><option>Skipped</option>
        </select>
      </label>
      <label>Notes <textarea name="notes"></textarea></label>
    `;
    if(index!==null){
      let h = habits[currentYearMonth][index];
      fields = fields.replace('name="day"', `name="day" value="${h.day}"`)
                     .replace('name="habit"', `name="habit" value="${h.habit}"`)
                     .replace('</textarea>', `${h.notes||""}</textarea>`);
    }
  }

  document.getElementById("formFields").innerHTML = fields;
}

function closeModal(){
  document.getElementById("modal").style.display = "none";
}

// Handle form submission
document.getElementById("modalForm").onsubmit = function(e){
  e.preventDefault();
  let data = {};
  [...e.target.elements].forEach(el=>{
    if(el.name) data[el.name] = el.value;
  });

  if(currentSection==="books"){
    if(currentEditIndex===null) books.push(data); else books[currentEditIndex]=data;
    renderBooks();
  }
  else if(currentSection==="birthdays"){
    if(currentEditIndex===null) birthdays.push(data); else birthdays[currentEditIndex]=data;
    renderBirthdays();
  }
  else if(currentSection==="friends"){
    if(currentEditIndex===null) friends.push(data); else friends[currentEditIndex]=data;
    renderFriends();
  }
  else if(currentSection==="watchlist"){
    if(currentEditIndex===null) watchlist.push(data); else watchlist[currentEditIndex]=data;
    renderWatchlist();
  }
  else if(currentSection==="habits"){
    if(currentEditIndex===null) habits[currentYearMonth].push(data); else habits[currentYearMonth][currentEditIndex]=data;
    renderHabits();
  }

  closeModal();
};

// Theme Toggle with Persistence
const themeToggle = document.getElementById("themeToggle");

// Load saved theme
if(localStorage.getItem("theme") === "dark"){
  document.body.classList.add("dark-mode");
  themeToggle.textContent = "☀️ Light Mode";
}

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
  if(document.body.classList.contains("dark-mode")){
    themeToggle.textContent = "☀️ Light Mode";
    localStorage.setItem("theme","dark");
  } else {
    themeToggle.textContent = "🌙 Dark Mode";
    localStorage.setItem("theme","light");
  }
});

// Initialize
window.onload = function(){
  renderBooks();
  renderBirthdays();
  renderFriends();
  renderWatchlist();

  // Populate year/month dropdowns
  let yearSel = document.getElementById("yearSelect");
  let monthSel = document.getElementById("monthSelect");
  for(let y=2024; y<=2030; y++){ yearSel.innerHTML += `<option>${y}</option>`; }
  ["January","February","March","April","May","June","July","August","September","October","November","December"]
    .forEach(m=> monthSel.innerHTML += `<option>${m}</option>`);
};
