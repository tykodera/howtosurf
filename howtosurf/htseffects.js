const modeBtn = document.getElementById("modeToggle");

modeBtn.addEventListener("click", () => {
    const body = document.body;
    if (body.classList.contains("theme-dark")) {
        body.classList.remove("theme-dark");
        body.classList.add("theme-light");
    } else {
        body.classList.remove("theme-light");
        body.classList.add("theme-dark");
    }
});

var tipButtons = document.getElementsByClassName("tipToggle");

for (var i = 0; i < tipButtons.length; i++) {

    tipButtons[i].addEventListener("click", function() {

        var tipsId = this.getAttribute("aria-controls");
        var tipsSection = document.getElementById(tipsId);

        if (tipsSection.classList.contains("hidden")) {
            tipsSection.classList.remove("hidden");
            this.textContent = "Hide tips";
        } else {
            tipsSection.classList.add("hidden");
            this.textContent = "Show tips";
        }

    });

}


var surfer = document.getElementById("surfer");

document.addEventListener("mousemove", function(event) {

    var mouseX = event.clientX;
    var mouseY = event.clientY;

    surfer.style.left = mouseX + 0 + "px";
    surfer.style.top = mouseY + 0 + "px";

});
