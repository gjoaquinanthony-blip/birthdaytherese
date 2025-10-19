// Replace with your Firebase config
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
};

firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();
const attendanceList = document.getElementById("attendanceList");
const rsvpForm = document.getElementById("rsvpForm");

rsvpForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("name").value;
  const guests = parseInt(document.getElementById("guests").value);

  db.collection("attendance").add({
    name,
    guests,
    timestamp: firebase.firestore.FieldValue.serverTimestamp()
  });

  rsvpForm.reset();
});

db.collection("attendance").orderBy("timestamp").onSnapshot((snapshot) => {
  attendanceList.innerHTML = "";
  let total = 0;
  snapshot.forEach((doc) => {
    const data = doc.data();
    total += data.guests;
    const li = document.createElement("li");
    li.textContent = `${data.name} - ${data.guests} guest(s)`;
    attendanceList.appendChild(li);
  });
  const totalLi = document.createElement("li");
  totalLi.style.fontWeight = "bold";
  totalLi.textContent = `Total Attendees: ${total}`;
  attendanceList.appendChild(totalLi);
});

// Balloons
const balloonContainer = document.querySelector(".balloons");
for(let i=0; i<10; i++){
  const balloon = document.createElement("div");
  balloon.classList.add("balloon");
  balloon.style.left = Math.random() * 100 + "vw";
  balloon.style.animationDuration = (5 + Math.random() * 5) + "s";
  balloonContainer.appendChild(balloon);
}