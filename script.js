
// Countdown to 1 January 2027
const newYear = new Date(2027, 0, 1, 0, 0, 0);

function updateCountdown() {
    const now = new Date();
    const difference = newYear - now;

    if (difference <= 0) {
        document.querySelector(".countdown").innerHTML =
            "<h2>🎉 Happy New Year 2027! 🎉</h2>";
        return;
    }

    document.getElementById("days").textContent =
        Math.floor(difference / (1000 * 60 * 60 * 24));

    document.getElementById("hours").textContent =
        Math.floor((difference / (1000 * 60 * 60)) % 24);

    document.getElementById("minutes").textContent =
        Math.floor((difference / (1000 * 60)) % 60);

    document.getElementById("seconds").textContent =
        Math.floor((difference / 1000) % 60);
}

updateCountdown();
setInterval(updateCountdown, 1000);


// Resolution tracker
let goals = JSON.parse(localStorage.getItem("my2027Goals")) || [];

const goalInput = document.getElementById("goalInput");
const goalList = document.getElementById("goalList");

function saveGoals() {
    localStorage.setItem("my2027Goals", JSON.stringify(goals));
}

function renderGoals() {
    goalList.innerHTML = "";

    goals.forEach((goal, index) => {
        const item = document.createElement("div");
        item.className = "goal-item";

        if (goal.completed) {
            item.classList.add("completed");
        }

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = goal.completed;

        checkbox.addEventListener("change", () => {
            goals[index].completed = checkbox.checked;
            saveGoals();
            renderGoals();
        });

        const text = document.createElement("span");
        text.textContent = goal.text;

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "✕";
        deleteButton.setAttribute("aria-label", "Delete goal");

        deleteButton.addEventListener("click", () => {
            goals.splice(index, 1);
            saveGoals();
            renderGoals();
        });

        item.append(checkbox, text, deleteButton);
        goalList.appendChild(item);
    });

    const completed = goals.filter(goal => goal.completed).length;
    const percentage = goals.length
        ? Math.round((completed / goals.length) * 100)
        : 0;

    document.getElementById("progressText").textContent =
        percentage + "% completed";

    document.getElementById("progressFill").style.width =
        percentage + "%";
}

document.getElementById("addGoal").addEventListener("click", () => {
    const text = goalInput.value.trim();

    if (!text) {
        alert("Please write a goal first!");
        return;
    }

    goals.push({ text: text, completed: false });
    saveGoals();
    renderGoals();

    goalInput.value = "";
});

goalInput.addEventListener("keydown", event => {
    if (event.key === "Enter") {
        document.getElementById("addGoal").click();
    }
});

renderGoals();


// Future-self letter
const letter = document.getElementById("futureLetter");

letter.value = localStorage.getItem("futureSelfLetter") || "";

document.getElementById("saveLetter").addEventListener("click", () => {
    localStorage.setItem("futureSelfLetter", letter.value);

    document.getElementById("saveMessage").textContent =
        "Your letter has been saved with love! 💗";
});
