// 1. مصفوفة الطلبات + رقم الطلب اللي قيد التعديل (null يعني إضافة جديدة)
let orders = JSON.parse(localStorage.getItem("cupy_custom_orders")) || [];
let editOrderIdx = null;

// 2. آراء العملاء الثابتة
const defaultReviews = [
    { name: "Sarah", text: "Beautiful cups and lovely designs. I really loved my purchase!", stars: "★★★★★" },
    { name: "Emma", text: "Amazing quality and elegant cups. Perfect for my everyday coffee.", stars: "★★★★★" },
    { name: "Lina", text: "I love the idea of customizing my own cup. Such a special experience!", stars: "★★★★★" }
];

// حفظ الطلبات في localStorage
function saveOrders() {
    localStorage.setItem("cupy_custom_orders", JSON.stringify(orders));
}

// 3. تشغيل الفيديوهات تلقائياً وبصمت
function initVideos() {
    const videos = document.querySelectorAll(".videos-section video");

    function playAllVideos() {
        let i = 0;
        while (i < videos.length) {
            videos[i].muted = true;
            videos[i].playsInline = true;
            if (videos[i].paused) {
                videos[i].play().catch(function () {});
            }
            i++;
        }
    }

    window.addEventListener("load", playAllVideos);
    document.addEventListener("scroll", playAllVideos);
    document.addEventListener("pointerdown", playAllVideos);
}

// تعبئة أو تفريغ حقول نموذج الكوب
function fillOrderForm(type, color, text) {
    document.getElementById("cup-type").value = type || "";
    document.getElementById("cup-color").value = color || "";
    document.getElementById("cup-text").value = text || "";
}

// 4. عرض الطلبات + أزرار التعديل والحذف (CRUD)
function renderOrders() {
    const list = document.getElementById("ordersList");
    if (!list) return;

    list.innerHTML = "";

    let i = 0;
    while (i < orders.length) {
        const order = orders[i];
        const index = i;
        const li = document.createElement("li");

        const textPart = order.text ? '<br>Text: "' + order.text + '"' : "";
        li.innerHTML = "<span><strong>" + order.type + "</strong> • " + order.color + textPart + "</span>";

        const actions = document.createElement("div");
        actions.className = "crud-actions";

        // زر التعديل
        const editBtn = document.createElement("button");
        editBtn.type = "button";
        editBtn.textContent = "Edit";
        editBtn.className = "crud-btn-edit";
        editBtn.addEventListener("click", function () {
            fillOrderForm(order.type, order.color, order.text);
            editOrderIdx = index;

            const submitBtn = document.getElementById("designSubmitBtn");
            submitBtn.textContent = "🔄 Update Request";
            submitBtn.classList.add("update-mode");
        });

        // زر الحذف
        const deleteBtn = document.createElement("button");
        deleteBtn.type = "button";
        deleteBtn.textContent = "Delete";
        deleteBtn.className = "crud-btn-delete";
        deleteBtn.addEventListener("click", function () {
            orders.splice(index, 1);
            saveOrders();
            renderOrders();
        });

        actions.appendChild(editBtn);
        actions.appendChild(deleteBtn);
        li.appendChild(actions);
        list.appendChild(li);

        i++;
    }}


// 6. حركة قسم About CUPY (تظهر وترد لما تطلعي من القسم)
function initAboutReveal() {
    const aboutBox = document.querySelector(".about-content");
    if (!aboutBox) return;

    const observer = new IntersectionObserver(function (entries) {
        let i = 0;
        while (i < entries.length) {
            if (entries[i].isIntersecting) {
                aboutBox.classList.add("is-visible");
            } else {
                aboutBox.classList.remove("is-visible");
            }
            i++;
        }
    }, { threshold: 0.2 });

    observer.observe(aboutBox);
}

// 7. تشغيل كل شيء بعد تحميل الصفحة
window.addEventListener("load", function () {
    // منع انتقال أيقونة السلة لأن نافذة السلة محذوفة
    const cartToggle = document.getElementById("cartToggle");
    if (cartToggle) {
        cartToggle.addEventListener("click", function (event) {
            event.preventDefault();
        });
    }

    // إرسال أو تحديث طلب الكوب المخصص
    const submitBtn = document.getElementById("designSubmitBtn");
    if (submitBtn) {
        submitBtn.addEventListener("click", function () {
            const type = document.getElementById("cup-type").value.trim();
            const color = document.getElementById("cup-color").value.trim();
            const text = document.getElementById("cup-text").value.trim();

            if (type === "" || color === "") {
                alert("Please choose cup type and color!");
                return;
            }

            const newOrder = { type: type, color: color, text: text };

            if (editOrderIdx === null) {
                orders.push(newOrder);
                alert("Order added!");
            } else {
                orders[editOrderIdx] = newOrder;
                editOrderIdx = null;
                submitBtn.textContent = "+ Send Request";
                submitBtn.classList.remove("update-mode");
                alert("Order updated!");
            }

            fillOrderForm("", "", "");
            saveOrders();
            renderOrders();
        });
    }

    initVideos();
    renderOrders();
    initAboutReveal();
});
document.addEventListener("DOMContentLoaded", () => {
    const videosSection = document.querySelector(".videos-section");
    if (!videosSection) return;

    if (!("IntersectionObserver" in window)) {
        videosSection.classList.add("is-visible");
        return;
    }

    const observer = new IntersectionObserver(
        (entries, obs) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    videosSection.classList.add("is-visible");
                    obs.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.2,
            rootMargin: "0px 0px -40px 0px"
        }
    );

    observer.observe(videosSection);
});