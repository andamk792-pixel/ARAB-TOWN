const app = document.getElementById("app");

app.innerHTML = `
  <div class="welcome">
    <h1>ARAB TOWN</h1>
    <p>عالمك الافتراضي يبدأ من هنا</p>
    <button id="start">ابدأ</button>
  </div>
`;

document.getElementById("start").addEventListener("click", () => {
  app.innerHTML = `
    <h1>ARAB TOWN</h1>
    <p>مرحباً بك! الموقع قيد التجهيز.</p>
  `;
});
