function myFunction1() {
    const semester1Input = document.getElementById("text_1");
    const semester2Input = document.getElementById("text_2");
    const yearSelect = document.getElementById("select");
    const resultInput = document.getElementById("result");
    const display = document.getElementById("display");
    const semester1 = Number(semester1Input.value);
    const semester2 = Number(semester2Input.value);
    const year = Number(yearSelect.value);

    if (
        semester1Input.value === "" ||
        semester2Input.value === "" ||
        !Number.isFinite(semester1) ||
        !Number.isFinite(semester2) ||
        semester1 < 0 ||
        semester1 > 10 ||
        semester2 < 0 ||
        semester2 > 10
    ) {
        resultInput.value = "";
        display.textContent = "Vui long nhap diem tu 0 den 10";
        display.style.color = "red";
        return;
    }

    let average;
    switch (year) {
        case 1:
            average = (semester1 + semester2 * 2) / 3;
            break;
        case 2:
            average = (semester1 * 2 + semester2 * 3) / 5;
            break;
        case 3:
            average = (semester1 * 3 + semester2 * 4) / 7;
            break;
        default:
            resultInput.value = "";
            display.textContent = "Nam hoc khong hop le";
            display.style.color = "red";
            return;
    }

    resultInput.value = String(average);

    if (average >= 9) {
        display.textContent = "Hoc sinh gioi";
        display.style.color = "red";
    } else if (average >= 7) {
        display.textContent = "Hoc sinh kha";
        display.style.color = "blue";
    } else if (average >= 5) {
        display.textContent = "Hoc sinh Trung binh";
        display.style.color = "yellow";
    } else {
        display.textContent = "Hoc sinh yeu";
        display.style.color = "red";
    }
}

function myFunction2() {
    document.getElementById("text_1").value = "";
    document.getElementById("text_2").value = "";
    document.getElementById("select").value = "2";
    document.getElementById("result").value = "";
    document.getElementById("display").textContent = "";
}

document.getElementById("ok").addEventListener("click", myFunction1);
document.getElementById("cancel").addEventListener("click", myFunction2);