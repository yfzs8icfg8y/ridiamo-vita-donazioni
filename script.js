const form = document.getElementById('itemForm');
const itemsList = document.getElementById('itemsList');

// Carica gli oggetti salvati o inserisce due esempi iniziali
let items = JSON.parse(localStorage.getItem('oggettiDonati')) || [
  {
    id: 1,
    title: 'Vecchio PC fisso',
    category: 'PC / Notebook',
    condition: 'Lento / Vecchio',
    description: 'Si accende ma è molto lento, completo di case e alimentatore.',
    contact: '333 1234567',
    image: 'https://placehold.co/400x250/e6f0fa/1c6cc4?text=PC+Fisso'
  },
  {
    id: 2,
    title: 'PlayStation 2 (senza cavi)',
    category: 'Console',
    condition: 'Da riparare / Rotto',
    description: 'Trovata in cantina, ottima per ricambi o progetti di riparazione.',
    contact: 'marco@email.it',
    image: 'https://placehold.co/400x250/fdecea/c62828?text=Console+Retro'
  }
];

function saveItems() {
  localStorage.setItem('oggettiDonati', JSON.stringify(items));
}

function renderItems() {
  itemsList.innerHTML = '';

  if (items.length === 0) {
    itemsList.innerHTML = '<p style="text-align:center; grid-column: 1 / -1; color:#666;">Nessun oggetto caricato al momento. Sii il primo a donare!</p>';
    return;
  }

  items.forEach(item => {
    const card = document.createElement('div');
    card.className = 'item-card';

    card.innerHTML = `
      <img src="${item.image}" alt="${item.title}">
      <div class="item-content">
        <div class="badges">
          <span class="badge">${item.category}</span>
          <span class="badge badge-condition">${item.condition}</span>
        </div>
        <h4>${item.title}</h4>
        <p class="item-desc">${item.description || 'Nessuna descrizione aggiunta.'}</p>
        <div class="item-contact">
          <span>Contatto: ${item.contact}</span>
          <button class="btn-delete" onclick="deleteItem(${item.id})">Rimuovi</button>
        </div>
      </div>
    `;

    itemsList.appendChild(card);
  });
}

function deleteItem(id) {
  items = items.filter(item => item.id !== id);
  saveItems();
  renderItems();
}

form.addEventListener('submit', function(e) {
  e.preventDefault();

  const title = document.getElementById('itemTitle').value.trim();
  const category = document.getElementById('itemCategory').value;
  const condition = document.getElementById('itemCondition').value;
  const description = document.getElementById('itemDesc').value.trim();
  const contact = document.getElementById('itemContact').value.trim();
  const imageInput = document.getElementById('itemImage');

  const addItem = (imageUrl) => {
    const newItem = {
      id: Date.now(),
      title,
      category,
      condition,
      description,
      contact,
      image: imageUrl
    };

    items.unshift(newItem); // Aggiunge in cima alla lista
    saveItems();
    renderItems();
    form.reset();
  };

  // Se l'utente ha caricato un'immagine, la legge e la mostra
  if (imageInput.files && imageInput.files[0]) {
    const reader = new FileReader();
    reader.onload = function(event) {
      addItem(event.target.result);
    };
    reader.readAsDataURL(imageInput.files[0]);
  } else {
    // Immagine segnaposto se non viene caricata nessuna foto
    addItem('https://placehold.co/400x250/e6f0fa/1c6cc4?text=Nessuna+Foto');
  }
});

// Mostra gli oggetti all'avvio
renderItems();