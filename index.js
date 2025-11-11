secondss = document.getElementById("secondss")

function clockw(){
    const now = new Date()
    let hours = now.getHours()
    const M = hours >= 12 ?  "PM" : "AM";
    hours = hours % 12 || 12;
    hours = hours.toString().padStart(2, 0)
    const minutes = now.getMinutes().toString().padStart(2, 0)
    const seconds = now.getSeconds().toString().padStart(2, 0)
    const secondss = now.getSeconds().toString().padStart(2, 0)
     
    const timenow = `${hours}:${minutes}:${seconds} ${M}`;
    document.getElementById("clock").textContent = timenow;
}

clockw()
setInterval(clockw);