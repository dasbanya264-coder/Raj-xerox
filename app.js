let totalAmount = 0;

function calculate() {
  let x1 = val("x1")*2;
  let x2 = val("x2")*4;
  let x3 = val("x3")*10;
  let x4 = val("x4")*5;
  let p1 = val("p1")*25;
  let p2 = val("p2")*40;

  totalAmount = x1+x2+x3+x4+p1+p2;

  document.getElementById("total").innerText = "Total: ₹" + totalAmount;

  generateQR();
}

function val(id){
  return parseInt(document.getElementById(id).value) || 0;
}

function generateQR() {
  let upi = `upi://pay?pa=paytmqr6ztxya@ptys&pn=XeroxShop&am=${totalAmount}&cu=INR`;

  let qr = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(upi)}`;

  document.getElementById("qr").src = qr;
}

function sendBill() {
  let phone = document.getElementById("phone").value;
  let name = document.getElementById("name").value;

  if(totalAmount <= 0){
    alert("Calculate first");
    return;
  }

  let upiLink = `upi://pay?pa=paytmqr6ztxya@ptys&pn=XeroxShop&am=${totalAmount}&cu=INR`;

  let msg =
  `Hello ${name}
---------------------
🧾 Bill: ₹${totalAmount}
---------------------
Pay here:
${upiLink}
---------------------
Thank you 🙏`;

  let url = "https://wa.me/91" + phone + "?text=" + encodeURIComponent(msg);

  window.open(url);
}

function shareQR() {
  let qr = document.getElementById("qr").src;

  if (!qr) {
    alert("Generate QR first");
    return;
  }

  if (navigator.share) {
    fetch(qr)
      .then(res => res.blob())
      .then(blob => {
        let file = new File([blob], "qr.png", { type: "image/png" });

        navigator.share({
          title: "Pay QR",
          files: [file]
        });
      });
  } else {
    alert("Share not supported");
  }
}

function saveDue() {
  let name = document.getElementById("name").value;

  let data = JSON.parse(localStorage.getItem("due")) || [];

  data.push({name, totalAmount});

  localStorage.setItem("due", JSON.stringify(data));

  showDue();
}

function showDue() {
  let data = JSON.parse(localStorage.getItem("due")) || [];
  let html = "";

  data.forEach((d,i)=>{
    html += `<div class='list'>
      ${d.name} - ₹${d.totalAmount}
      <button onclick="removeDue(${i})">Paid</button>
    </div>`;
  });

  document.getElementById("dueList").innerHTML = html;
}

function removeDue(i){
  let data = JSON.parse(localStorage.getItem("due"));
  data.splice(i,1);
  localStorage.setItem("due", JSON.stringify(data));
  showDue();
}

function clearAll(){
  document.querySelectorAll("input").forEach(i=>i.value="");
  document.getElementById("total").innerText="Total: ₹0";
  document.getElementById("qr").src="";
}

showDue();

// service worker
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('service-worker.js');
}