// 1) Извлечение чисел из строки
function extractNumbers(str) {
    return str.match(/\d/g)?.map(Number) || [];
}

document.getElementById("extractBtn").addEventListener("click", () => {
    const input = document.getElementById("numInput").value;
    const result = extractNumbers(input);
    document.getElementById("numResult").textContent = result.length ? result.join(", ") : "Нет чисел";
});



// 2) Фибоначчи с задержкой
function fibonacci(a = 0, b = 1) {
    if (a > 144) return;
    const res = document.getElementById("fibResult");
    res.textContent += a + " ";
    setTimeout(() => fibonacci(b, a + b), 1000);
}

document.getElementById("fibBtn").addEventListener("click", () => {
    document.getElementById("fibResult").textContent = "";
    fibonacci();
});



// 3) API запрос
async function getProducts() {
    try {
        const res = await fetch("https://fakestoreapi.com/products");
        const data = await res.json();
        const out = data.map(item => item.title).join("<br>");
        document.getElementById("apiResult").innerHTML = out;
    } catch (err) {
        console.error("Ошибка:", err);
    }
}
document.getElementById("apiBtn").addEventListener("click", getProducts);

// 4) Кнопки-цвета (делегирование)
document.getElementById("buttons").addEventListener("click", (e) => {
    if (e.target.tagName === "BUTTON") {
        document.body.style.backgroundColor = e.target.textContent;
    }
});



// 5) Показать/Скрыть блок
const btn = document.getElementById("toggleBtn");
const box = document.getElementById("box");

btn.addEventListener("click", () => {
    if (box.style.display === "none") {
        box.style.display = "block";
        btn.textContent = "Скрыть";
    } else {
        box.style.display = "none";
        btn.textContent = "Показать";
    }
});



// 6) Счётчик от 0 до 100
document.getElementById("startCounter").addEventListener("click", () => {
    let num = 0;
    const counter = document.getElementById("counter");
    const interval = setInterval(() => {
        num++;
        counter.textContent = num;
        if (num >= 100) clearInterval(interval);
    }, 100);
});




document.getElementById("getData").addEventListener("click", fetchData);