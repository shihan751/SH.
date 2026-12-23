
// 取得手機版選單按鈕
const menuBtn = document.getElementById("menuBtn");

// 取得導覽列
const nav = document.querySelector(".navbar nav");

// 點擊按鈕時，開啟或關閉選單
menuBtn.addEventListener("click", function () {

    nav.classList.toggle("active");

});

// 點擊選單連結後，自動關閉手機版選單
const navLinks = document.querySelectorAll(".navbar nav a");

navLinks.forEach(function(link) {

    link.addEventListener("click", function() {

        nav.classList.remove("active");

    });

});

// 取得需要動畫的區塊
const sections = document.querySelectorAll(
    ".section, .contact"
);

// 為每個區塊增加淡入效果
sections.forEach(function(section) {

    section.classList.add("reveal");

});

// 偵測畫面捲動
function revealOnScroll() {

    sections.forEach(function(section) {

        // 取得區塊距離畫面頂端的位置
        const windowHeight = window.innerHeight;

        const sectionTop = section.getBoundingClientRect().top;

        // 當區塊進入畫面時，顯示動畫
        if (sectionTop < windowHeight - 100) {

            section.classList.add("show");

        }

    });

}

// 頁面載入時執行一次
revealOnScroll();

// 捲動時持續檢查
window.addEventListener("scroll", revealOnScroll);
