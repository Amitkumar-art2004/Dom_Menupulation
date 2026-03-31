// 1. Select elements
const navLinks = document.querySelectorAll(".nav-link");
const cards = document.querySelectorAll(".card");
const buttons = document.querySelectorAll(".btn");
const message = document.getElementById("message");
const themeBtn = document.getElementById("theme-btn");
const body = document.getElementById("body");



















// // 2. Navbar click (active link)
// navLinks.forEach(link => {
//   link.addEventListener("click", () => {
//     navLinks.forEach(l => l.classList.remove("active"));
//     link.classList.add("active");
//     message.innerText = "You selected " + link.innerText;
//   });
// });

// // 3. Card click (highlight)
// cards.forEach(card => {
//   card.addEventListener("click", () => {
//     cards.forEach(c => c.classList.remove("active-card"));
//     card.classList.add("active-card");

//     const title = card.querySelector("h2").innerText;
//     message.innerText = "You clicked " + title;
//   });
// });

// // 4. Button click (change text)
// buttons.forEach(btn => {
//   let flag = 0;
//   // store original values
//   const originalText = btn.innerText;
//   const originalBg = btn.style.background;
//   const originalColor = btn.style.color;
//   btn.addEventListener("click", () => {
//     if(flag === 0){
//       btn.innerText = "Opened";
//       btn.style.background = "#fff";
//       btn.style.color = "#000";
//       flag = 1;
//     } else {
//       btn.innerText = originalText;
//       btn.style.background = originalBg;
//       btn.style.color = originalColor;
//       flag = 0;
//     }

//   });
// });

// // 5. Hover effect (cards)
// cards.forEach(card => {
//   card.addEventListener("mouseover", () => {
//     card.style.transform = "scale(1.05)";
//   });

//   card.addEventListener("mouseout", () => {
//     card.style.transform = "scale(1)";
//   });
// });

// // 6. Theme toggle
// let darkMode = true;

// themeBtn.addEventListener("click", () => {
//   if (darkMode) {
//     body.style.background = "#ffffff";
//     body.style.color = "#000000";
//   } else {
//     body.style.background = "#0f0f0f";
//     body.style.color = "#ffffff";
//   }
//   darkMode = !darkMode;
// });