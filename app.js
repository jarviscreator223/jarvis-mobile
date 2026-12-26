const $ = (s) => document.querySelector(s);
const read = (key) => { try { return JSON.parse(localStorage.getItem(key)) || []; } catch { return []; } };
let tasks = read("jarvis_tasks"), notes = read("jarvis_notes");
const save = () => { localStorage.setItem("jarvis_tasks", JSON.stringify(tasks)); localStorage.setItem("jarvis_notes", JSON.stringify(notes)); };
function renderTasks(){
  $("#taskCount").textContent=tasks.length;
  const list=$("#taskList"); list.innerHTML="";
  if(!tasks.length){list.innerHTML='<li class="empty">Brak zadań. Dodaj pierwsze powyżej.</li>';return;}
  tasks.forEach((t,i)=>{const li=document.createElement("li");li.className=t.done?"done":"";
    const cb=document.createElement("input");cb.type="checkbox";cb.checked=t.done;cb.setAttribute("aria-label","Oznacz zadanie");
    cb.addEventListener("change",()=>{tasks[i].done=cb.checked;save();renderTasks();});
    const label=document.createElement("label");label.textContent=t.text;
    const del=document.createElement("button");del.className="delete";del.textContent="×";del.setAttribute("aria-label","Usuń zadanie");del.addEventListener("click",()=>{tasks.splice(i,1);save();renderTasks();});
    li.append(cb,label,del);list.append(li);
  });
}
function renderNotes(){
  $("#noteCount").textContent=notes.length;
  const list=$("#noteList");list.innerHTML="";
  if(!notes.length){list.innerHTML='<li class="empty">Brak notatek. Dodaj pierwszą powyżej.</li>';return;}
  notes.forEach((n,i)=>{const li=document.createElement("li");const label=document.createElement("label");label.textContent=n;
    const del=document.createElement("button");del.className="delete";del.textContent="×";del.setAttribute("aria-label","Usuń notatkę");del.addEventListener("click",()=>{notes.splice(i,1);save();renderNotes();});
    li.append(label,del);list.append(li);
  });
}
$("#taskForm").addEventListener("submit",e=>{e.preventDefault();const input=$("#taskInput"),v=input.value.trim();if(!v)return;tasks.unshift({text:v,done:false});input.value="";save();renderTasks();});
$("#noteForm").addEventListener("submit",e=>{e.preventDefault();const input=$("#noteInput"),v=input.value.trim();if(!v)return;notes.unshift(v);input.value="";save();renderNotes();});
document.querySelectorAll(".bottom-nav a").forEach(a=>a.addEventListener("click",()=>{document.querySelectorAll(".bottom-nav a").forEach(x=>x.classList.remove("active"));a.classList.add("active");}));
if("serviceWorker" in navigator && location.protocol.startsWith("http")) navigator.serviceWorker.register("./sw.js").catch(()=>{});
renderTasks();renderNotes();