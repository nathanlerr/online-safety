let tips = [
    "use strong password",
    "Report any sign of abuse, ...",
    "Never talk or tell stranges any personal information",
    "update you wedsite or game if possible to avoid hack",
    "stop, think and ask! is the golden rule!"

];

function showTip() {
    let randomIndex = Math.floor(Math.random() * tips.length);
    document.getElementById("tips").innerText = tips[randomIndex];
}