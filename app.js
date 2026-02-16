import { db } from "./firebase.js";
import {
  collection,
  getDocs,
  updateDoc,
  doc
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

function goAdmin(){
  window.location.href="admin.html";
}

async function loadTables(){
  const snapshot = await getDocs(collection(db,"tables"));
  const container = document.getElementById("tables");
  container.innerHTML="";

  snapshot.forEach((docSnap)=>{
    const table = docSnap.data();

    if(!table.enabled) return;

    let card=document.createElement("div");
    card.className="card";
    card.innerHTML=`<h2>${table.name}</h2>`;

    // توزيع عادل
    let sorted = table.people.sort((a,b)=>{
      return (a.lastDone || 0) - (b.lastDone || 0);
    });

    sorted.slice(0,7).forEach(person=>{
      let row=document.createElement("div");
      row.className="person";

      row.innerHTML=`
        <span>${person.name}</span>
        <input type="checkbox" onclick="markDone('${docSnap.id}','${person.name}')">
      `;

      card.appendChild(row);
    });

    container.appendChild(card);
  });
}

window.markDone = async function(tableId,name){
  const tableRef = doc(db,"tables",tableId);
  const snapshot = await getDocs(collection(db,"tables"));
  
  snapshot.forEach(async (docSnap)=>{
    if(docSnap.id===tableId){
      let data = docSnap.data();
      data.people.forEach(p=>{
        if(p.name===name){
          p.lastDone=Date.now();
        }
      });
      await updateDoc(tableRef,data);
      loadTables();
    }
  });
}

loadTables();
