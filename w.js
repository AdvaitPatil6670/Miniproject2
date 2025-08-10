function generateQR() {
    let qrText = document.getElementById("qrText").value;
    let qrCodeDiv = document.getElementById("qrCode");
    let downloadBtn = document.getElementById("downloadBtn");

    qrCodeDiv.innerHTML = ""; // Clear previous QR code
    downloadBtn.style.display = "none"; // Hide download button until QR is ready

    if (qrText.trim() === "") {
        alert("Please enter text or URL");
        return;
    }

    let qr = new QRCode(qrCodeDiv, {
        text: qrText,
        width: 150,
        height: 150
    });

    
    setTimeout(() => {
        let qrCanvas = qrCodeDiv.querySelector("canvas");
        if (qrCanvas) {
            let qrDataUrl = qrCanvas.toDataURL("image/png");
            downloadBtn.href = qrDataUrl;
            downloadBtn.style.display = "inline-block";
        }
    }, 300);
}
