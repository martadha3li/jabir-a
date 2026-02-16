import { db } from "./firebase.js";
import {
  doc,
  updateDoc,
  getDoc
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const ADMIN_PASS="1234";

window.login=function(){
  if(document.getElementById("pass").value===ADMIN_PASS){
    document.querySelector(".login").style.display="none";
    document.getElementById("panel").style.display="block";
  }
}

window.addPerson = async function(){
  const name=document.getElementById("newName").value;
  const table=document.getElementById("tableType").value;

  const ref=doc(db,"tables",table);
  const snap=await getDoc(ref);
  let data=snap.data();
  data.people.push({
    name:name,
    lastDone:0
  });

  await updateDoc(ref,data);
  alert("تمت الإضافة");
}
