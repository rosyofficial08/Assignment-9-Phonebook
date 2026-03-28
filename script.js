const form = document.getElementById("contactForm");
const contactList = document.getElementById("contactList");

 let contacts = JSON.parse(localStorage.getItem("contacts")) || [];

// Display contacts
function displayContacts() {
  contactList.innerHTML = "";

  contacts.forEach((contact, index) => {
    const li = document.createElement("li");

    li.innerHTML = `
      ${contact.name} - ${contact.phone}
      <div class="actions">
        <button class="edit" onclick="editContact(${index})">Edit</button>
        <button class="delete" onclick="deleteContact(${index})">Delete</button>
      </div>
    `;

    contactList.appendChild(li);
  
  });

  localStorage.setItem("contacts", JSON.stringify(contacts));
}

// Add contact
form.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const phone = document.getElementById("phone").value;

  contacts.push({ name, phone });

  displayContacts();
  form.reset();
});

// Delete contact
function deleteContact(index) {
  contacts.splice(index, 1);
  displayContacts();
}

// Edit contact
function editContact(index) {
  const contact = contacts[index];

  const newName = prompt("Edit Name:", contact.name);
  const newPhone = prompt("Edit Phone:", contact.phone);

  if (newName && newPhone) {
    contacts[index] = { name: newName, phone: newPhone };
    // displayContacts();
  
  }
}

// Load contacts on page load
displayContacts();