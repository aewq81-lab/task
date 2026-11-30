var welcomeBtn = document.getElementById("welcomeBtn");
var colorBtn = document.getElementById("colorBtn");
var toggleBtn = document.getElementById("toggleBtn");
var msg = document.getElementById("welcomeMsg");
var tableSection = document.getElementById("tableSection");

welcomeBtn.addEventListener("click", function () {
    msg.textContent = "أهلاً بك في صفحتي! أتمنى أن يفيدك هذا التقرير عن لغة CSS.";
    msg.hidden = false;
});

var colors = ["#e8eef3", "#fdf3e1", "#e6f4ea", "#f3e8f7"];
var i = 0;
colorBtn.addEventListener("click", function () {
    i = (i + 1) % colors.length;
    document.body.style.backgroundColor = colors[i];
});

toggleBtn.addEventListener("click", function () {
    if (tableSection.style.display === "none") {
        tableSection.style.display = "block";
        toggleBtn.textContent = "إخفاء الجدول";
    } else {
        tableSection.style.display = "none";
        toggleBtn.textContent = "إظهار الجدول";
    }
});
