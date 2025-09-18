function clampRgbValue(value) {
    let num = parseInt(value);
    if (isNaN(num)) return 0;
    return Math.min(255, Math.max(0, num));
}

function alert_paragraph_color() {
    const border_R = clampRgbValue(document.getElementById("border_R").value);
    const border_G = clampRgbValue(document.getElementById("border_G").value);
    const border_B = clampRgbValue(document.getElementById("border_B").value);
    let border_width = parseInt(document.getElementById("border_width").value);

    if (isNaN(border_width) || border_width < 0) border_width = 1;

    const bg_R = clampRgbValue(document.getElementById("bg_R").value);
    const bg_G = clampRgbValue(document.getElementById("bg_G").value);
    const bg_B = clampRgbValue(document.getElementById("bg_B").value);

    const tag = document.getElementById("paragraph");

    tag.style.borderColor = `rgb(${border_R}, ${border_G}, ${border_B})`;
    tag.style.borderWidth = border_width + "px";
    tag.style.borderStyle = border_width > 0 ? "solid" : "none";
    tag.style.backgroundColor = `rgb(${bg_R}, ${bg_G}, ${bg_B})`;
}

