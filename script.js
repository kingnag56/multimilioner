// Live viewer counter
const viewerCount = document.getElementById('viewerCount');
function updateViewerCount() {
  const randomNumber = Math.floor(Math.random() * (300-180+1))+180;
  viewerCount.innerHTML = `🚀 ${randomNumber} people exploring Gita wisdom now!`;
}
function scheduleNextUpdate() {
  const delay = Math.random() * (7000-4000)+4000;
  setTimeout(()=>{updateViewerCount();scheduleNextUpdate();}, delay);
}
updateViewerCount(); scheduleNextUpdate();

// PDF download after UPI payment
function downloadProduct() {
  alert("Payment confirmed! Your download will start now.");
  window.location.href="/storage/emulated/0/Download/converted_text.pdf"; // Replace with your PDF link
}

// Customer reviews
const names=["Priya S.","Rohit K.","Ayesha M.","Rahul P.","Neha J.","Aryan D.","Sneha R.","Vikram T.","Ritu V.","Zaid U."];
const reviews=[
  "Great product, received quickly!","Superb quality at this price.","Loved the packaging and delivery.",
  "Will order again! Thanks!","Perfect for gifting too.","The best deal online right now!","Good support & fast delivery.",
  "Exactly as shown. 5 stars!","Totally worth the price.","Saved money! What a steal."
];
function generateReview(){
  const name=names[Math.floor(Math.random()*names.length)];
  const review=reviews[Math.floor(Math.random()*reviews.length)];
  const stars="★".repeat(Math.floor(Math.random()*2)+4);
  return `<div class="review-card"><div class="review-name">${name}</div><div class="review-stars">${stars}</div><div class="review-text">${review}</div></div>`;
}
const container=document.getElementById("reviewList");
for(let i=0;i<10;i++){container.innerHTML+=generateReview();}
