var hiddenInput = document.getElementById("hiddenInput");
var output = document.getElementById("outTxt");

// Clear all text immediately before starting
document.getElementById("log").style.visibility = "hidden";
document.getElementById("passwd").style.visibility = "hidden";
runTerminal();

output.classList.add("idle");
hiddenInput.addEventListener("input", userWrite);
document.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
        runCommand();
    }
});

hiddenInput.addEventListener("blur", () => {
    hiddenInput.focus();
});

// Login animation and Welcome banner
async function runTerminal() {
    // 1. Wait 1500ms, then type "log" completely before moving to the next line
    await write("log", 1500);

    if (document.getElementById("log").className == "done") {
        document.getElementById("passwdLine").style.visibility = "visible";
        await write("passwd", 1500);
    }
    if (document.getElementById("passwd").className == "done") {
        document.getElementById("newLine").style.visibility = "visible";
    }
}

function write(tag, startDelay = 1500) {
    const el = document.getElementById(tag);
    const txt = el.textContent;
    el.textContent = "";
    el.style.visibility = "visible";

    // Return a Promise so `await` knows when the last letter finishes
    return new Promise((resolve) => {
        el.classList.add("idle");

        setTimeout(() => {
            el.classList.remove("idle");

            for (let i = 0; i < txt.length; i++) {
                setTimeout(() => {
                    el.textContent += txt.charAt(i);

                    if (i === txt.length - 1) {
                        el.classList.add("done");
                        resolve(); // Tells `await` this line is finished!
                    }
                }, 150 * i);
            }
        }, startDelay);
    });
}

function userWrite() {
    var inputTxt = hiddenInput.value;
    output.textContent = inputTxt;
    output.classList.remove("idle");
    setTimeout(() => output.classList.add("idle"), 100);
    console.log(output.classList);
}

function runCommand() {
    const cmd = hiddenInput.value;
    switch (cmd) {
        case "ls":
            document.getElementById("fileList").style.display = "block";
            hiddenInput.value = "";
            output.textContent = "";
            break;
        case "cat journal.txt":
            window.location.href = "journal.html";
            hiddenInput.value = "";
            output.textContent = "";
            break;
        case "cat games.sh":
            window.location.href = "games.html";
            hiddenInput.value = "";
            output.textContent = "";
            break;
        case "cat giveMeMoneyPls.txt":
            window.location.href = "donation_form.html";
            hiddenInput.value = "";
            output.textContent = "";
            break;
        case "cat playlist.flac":
            window.location.href = "playlist.html";
            hiddenInput.value = "";
            output.textContent = "";
            break;
        case "cat 'homework'":
            window.location.href = "'homework'.html";
            hiddenInput.value = "";
            output.textContent = "";
            popup();
            break;
    }
}

function updatecount(count) {
    count++;
    console.log(count);
}

function popup() {
    var count = 0;
    
    while (count < 30) {
        updatecount(count);
        setInterval(updatecount, 1000);
    }
    var y76 = Math.floor(Math.random() * 10);
    if (y76 == 9) {
        document.getElementById("popup").style.display = "flex"
        document.getElementById("popup").style.zIndex = 2;
    }
    else {
        popup()
    }
}


function kaboom() {
    window.location.href = "index.html";
    document.getElementById("html").style.background = "url(images/fireball.webp)";
    document.getElementById("html").innerHTML = "";

}