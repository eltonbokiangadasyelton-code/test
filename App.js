let stock = JSON.parse(localStorage.getItem("stock")) || [];

// Ouvrir la boîte
function ajoute() {
    document.getElementById('box').style.display = 'flex';
}

// Fermer la boîte
function annuler() {
    document.getElementById('box').style.display = 'none';
}

// Gestion des touches + et -
document.addEventListener("keydown", function(e){
    if(e.key === "+") ajoute();
    if(e.key === "-") annuler();
});

// Ajouter une entrée
function Ajoutes() {
    let inputprix = parseFloat(document.getElementById('prix').value);
    let inputdescription = document.getElementById('description').value;
    let inputtype = document.getElementById('type').value.toLowerCase(); // revenu ou depense

    if (inputdescription === '' || isNaN(inputprix)) return;

    let tab = { 
        id: Date.now(),   // ✅ identifiant unique
        prix: inputprix, 
        description: inputdescription, 
        type: inputtype 
    };

    stock.push(tab);
    localStorage.setItem("stock", JSON.stringify(stock));

    ajouterLigneTableau(tab);
    calculerTotaux();

    document.getElementById('prix').value = '';
    document.getElementById('description').value = '';
    annuler();
}

// Ajouter une ligne dans le tableau
function ajouterLigneTableau(tab) {
    let Tr = document.createElement('tr');
    Tr.setAttribute("data-id", tab.id); // ✅ stocker l'id dans la ligne
    Tr.innerHTML = `
        <td>${tab.prix} FC</td>
        <td>${tab.description}</td>
        <td style="color: ${tab.type === "revenu" ? "#22c55e" : "#ef4444"};">
            ${tab.type}
        </td>
        <td><button onclick="Supprimer(${tab.id})">Supprimer</button></td>
    `;
    document.getElementById("zone").appendChild(Tr);
}

// Calcul des totaux et mise à jour des progress
function calculerTotaux() {
    let totalRevenu = 0;
    let totalDepense = 0;

    stock.forEach(item => {
        if (item.type === "revenu") totalRevenu += item.prix;
        else if (item.type === "depense") totalDepense += item.prix;
    });

    let solde = totalRevenu - totalDepense;

    // Mise à jour des textes
    document.getElementById('tak1').textContent = totalRevenu + ' FC';
    document.getElementById('tak2').textContent = totalDepense + ' FC';
    document.getElementById('tak').textContent = solde + ' FC';

    // Mise à jour des progress bar (max largeur = 300px)
    document.getElementById('prg-revenu').style.width = Math.min(totalRevenu, 300) + "px";
    document.getElementById('prg-depense').style.width = Math.min(totalDepense, 300) + "px";
    document.getElementById('prg-total').style.width = Math.min(Math.max(solde, 0), 300) + "px";
}

// Supprimer une ligne par ID
function Supprimer(id) {
    stock = stock.filter(item => item.id !== id);
    localStorage.setItem("stock", JSON.stringify(stock));

    document.querySelector(`tr[data-id='${id}']`).remove();
    calculerTotaux();
}

// Initialisation au chargement
stock.forEach(tab => ajouterLigneTableau(tab));
calculerTotaux();

function search() {
  let cherche = document.getElementById('cherche').value.toLowerCase();
  let conts = document.getElementById('#zone td')

  conts.forEach(cont => {
    let text = cont.textContent.toLowerCase();
    cont.style.display = text.includes(cherche) ? "" : "none";

  })
}



function toggleAside() {
  document.querySelector("aside").classList.toggle("active");
}
function closeAside() {
  document.querySelector("aside").classList.remove("active");
}




