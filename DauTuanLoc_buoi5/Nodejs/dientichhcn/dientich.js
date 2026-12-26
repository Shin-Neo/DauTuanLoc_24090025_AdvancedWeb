const tinh=()=>{
    const width = document.getElementById("chieurong").value;
    const length = document.getElementById("chieudai").value;
    const area = width * length;
    document.getElementById("kq").innerText = "Diện tích " + area;
}
