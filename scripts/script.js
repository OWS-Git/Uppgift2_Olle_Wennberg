// Variablar för ålder och VIP-status
let age = 17;
let vip = true;

// Event listener för knappen
document.getElementById("enterBtn").addEventListener("click", function () {

    // Hämta värden från input-fälten
    age = Number(document.getElementById("ageInput").value);
    vip = document.getElementById("vipCheckbox").checked;

    // Om VIP
    if (vip === true) {
        alert("Welcome in esteemed VIP guest :)");
        return; 
    }

    // Kontrollera åldern
    if (age >= 18) {
        alert("Access granted");
    } else {
        alert("Access denied");
    }
});

