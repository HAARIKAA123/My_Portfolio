function showMessage()
{
    alert("Thank you for visiting my portfolio!");
}

function showCertificate(imageName) {
    const certificate = document.getElementById("certificate-image");
    
    // 1. Change the source to the clicked certificate image
    certificate.src = imageName;
    
    // 2. Make the image visible
    certificate.style.display = "block";
}