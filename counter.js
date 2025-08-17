let count = 0;
function increasecount() {
    count++;
    document.getElementById("number").innerHTML= count;

    if (count === 20) {
        alert("You have reached 20!");
    }
}

function decreasecount() {
    count--;
    document.getElementById("number").innerHTML= count;

    if (count < 0) {
        alert("You have reached 0!");
    }
}

function resetcount() {
    count = 0;
    document.getElementById("number").innerHTML= count;
    clearInterval(autointerval); 
    
}

let autointerval; 
function startAutoIncrementBy2() {
    autointerval = setInterval(() => {
        count += 2;
        document.getElementById("number").innerHTML = count;
    }, 2000);
    if (count >= 20) {
        clearInterval(autointerval);
        alert("You have reached 20!");
    }
}

function setTheme(theme){
    document.body.classList.toggle("dark", theme ==="dark");
     localStorage.setItem("theme",theme)
}
// document.getElementById("settheme").addEventListener("click", () => {
//    const newTheme = document.body.classList.contains("dark") ? "light" : "dark";
//    setTheme(newTheme);
// });

// Toggle dark mode with a single button

document.getElementById("theme-toggle").addEventListener("click", function () {
  const icon = document.getElementById("theme-icon");
  document.body.classList.toggle("dark"); // Toggle dark mode

  if (icon.classList.contains("ri-sun-line")) {
    icon.classList.remove("ri-sun-line");
    icon.classList.add("ri-moon-line");
  } else {
    icon.classList.remove("ri-moon-line");
    icon.classList.add("ri-sun-line");
  }
});