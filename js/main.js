var contactPhotoInput = document.getElementById("contactPhoto");
var contactNameInput = document.getElementById("contactName");
var contactNumberInput = document.getElementById("contactNumber");
var contactEmailInput = document.getElementById("contactEmail");
var contactAddressInput = document.getElementById("contactAddress");
var contactGroupInput = document.getElementById("contactGroup");
var contactNoteInput = document.getElementById("contactNote");
var favoriteCheck = document.getElementById("favoriteCheck");
var emergencyCheck = document.getElementById("emergencyCheck");
var contactData = document.getElementById("contactData");
var totalCountData = document.getElementById("tCount");
var totalEmData = document.getElementById("emCount");
var totalFavData = document.getElementById("favCount");
var favContacts = document.getElementById("favContacts");
var emergContacts = document.getElementById("emergContacts");

var totalSearchData = document.getElementById("search");
var searchInput = document.getElementById("searchInput");
var addBtn = document.getElementById("addBtn");
var saveBtn = document.getElementById("saveBtn");
var iAfterEdit;

var contactList;
if (localStorage.getItem("contacts")) {
  contactList = JSON.parse(localStorage.getItem("contacts"));
  displayContact(contactList);
} else {
  contactList = [];
}

function addContact() {

  var options = [
    {
      contactInput: contactNameInput,
      message: 'Name',
      reminder: 'Please enter a name for the contact!',
      mistake: 'Invalid Name',
      invalid: 'Name should contain only letters and spaces (2-50 characters)'
    },
    {
      contactInput: contactNumberInput,
      message: 'Phone',
      reminder: 'Please enter a phone number!',
      mistake: 'Invalid Phone',
      invalid: 'Please enter a valid Egyptian phone number'
    },
    {
      contactInput: contactEmailInput,
      message: 'Email',
      mistake: 'Invalid Email',
      invalid: 'Please enter a valid email address'
    }
  ];
for (var i = 0; i < options.length; i++) {
  var contactInput = options[i].contactInput;
  if (contactInput.id !== "contactEmail" && contactInput.value.trim() === "") {
    Swal.fire({
      icon: "error",
      title: `Missing ${options[i].message}`,
      text: options[i].reminder
    });
    return;
  }
  if (contactInput.id === "contactEmail" && contactInput.value.trim() === "") {
    continue;
  }
  if (!formValidation(contactInput)) {
    Swal.fire({
      icon: "error",
      title: options[i].mistake,
      text: options[i].invalid
    });
    return;
  }
}
if (formValidation(contactNameInput) && formValidation (contactNumberInput)) {
  var isDuplicate = contactList.find(function (contact) {
    return contact.number === contactNumberInput.value.trim();
  });
  if (isDuplicate) {
    Swal.fire({
      icon: "error",
      title: "Duplicate Phone Number",
      text: `A contact with this phone number already exists: ${isDuplicate.name}`
    });
    return;
  }

  var contact = {
    image: "images/" + contactPhotoInput.files[0]?.name,
    name: contactNameInput.value,
    number: contactNumberInput.value,
    email: contactEmailInput.value,
    address: contactAddressInput.value,
    group: contactGroupInput.value,
    note: contactNoteInput.value,
    favorite: favoriteCheck.checked,
    emergency: emergencyCheck.checked,
  };
  contactList.push(contact);

  clearForm();

  localStorage.setItem("contacts", JSON.stringify(contactList));

  displayContact(contactList);

  var modal = bootstrap.Modal.getInstance(
    document.getElementById("exampleModal")
  );

  modal.hide();
  Swal.fire({
    title: "Added!",
    text: "Contact has been added successfully.",
    icon: "success",
    timer: 1500,
    showConfirmButton: false,
  });
}
}

function clearForm() {
  contactPhotoInput.value = null;
  contactNameInput.value = "";
  contactNumberInput.value = "";
  contactEmailInput.value = "";
  contactAddressInput.value = "";
  contactGroupInput.selectedIndex = 0;
  contactNoteInput.value = "";
  favoriteCheck.checked = false;
  emergencyCheck.checked = false;
}

function displayContact(array) {
  var groupData = "";
  var allContact = "";
  var allFavContacts = "";
  var allEmergContacts = "";
  if (array.length === 0) {
    contactData.innerHTML = `<div class="col-12">
                <div class="d-flex flex-column gap-3 justify-content-center align-items-center">
                  <span class="bg-gray p-4 rounded-4"><i class="fa-solid fa-address-book contact-color"></i></span>
                  <article class="text-center">
                    <h3 class="not-found">No contacts found</h3>
                <p class="get-started">Click "Add Contact" to get started</p>
                  </article>
                </div>
              </div>`;
    totalCountData.innerHTML = 0;
    totalSearchData.innerHTML = `<p id="search" class="contact-p">Manage and organize your 0 contacts</p>`;
    return;
  }
  
  for (var i = 0; i < array.length; i++) {
    var photoContent = "";
    groupData = "";
    if (array[i].image !== "images/undefined") {
      photoContent = `
        <img src="${array[i].image}" 
             class="card-img-top w-60 rounded-4" alt="">
    `;
    } else {
      photoContent = `
        <div class="card-img-top no-image rounded-3 text-center">${array[i].name.trim().split(" ").filter(Boolean).slice(0, 2).map(w => w[0].toUpperCase()).join("")}</div>
    `;
    }
    var photoFav = "";
    if (array[i].image !== "images/undefined") {
      photoFav = `
        <img src="${array[i].image}" 
             class="card-img-top w-40 rounded-3" alt="">
    `;
    } else {
      photoFav = `
        <div class="card-img-top no-image-fav rounded-3 initials-text text-center">${array[i].name.trim().split(" ").filter(Boolean).slice(0, 2).map(w => w[0].toUpperCase()).join("")}</div>
    `;
    }
    var photoEmerg = "";
    if (array[i].image !== "images/undefined") {
      photoEmerg = `
        <img src="${array[i].image}" 
             class="card-img-top w-40 rounded-3" alt="">
    `;
    } else {
      photoEmerg = `
        <div class="card-img-top no-image-fav rounded-3 initials-text text-center">${array[i].name.trim().split(" ").filter(Boolean).slice(0, 2).map(w => w[0].toUpperCase()).join("")}</div>
    `;
    }
    if (array[i].email == "") {
      var emailData = ``;
      var emailContent = ``;
    } else {
      var emailData = `<a href="mailto:${array[i].email}"><span class="email-footer rounded-3"><i class="fa-solid fa-envelope"></i></span></a>`;
      var emailContent = `<span class="bg-light-violet rounded-3 fs-12 me-1"><i class="fa-solid fa-envelope"></i></span>`;
    }
    if (array[i].address == "") {
      var addContent = ``;
    } else {
      var addContent = `<span class="bg-light-green rounded-3 fs-12 me-1"><i class="fa-solid fa-location-dot"></i></span>`;
    }
    if (array[i].group == "1") {
      groupData = `
           <div class="fam-group">Family</div>
           `;
    }
    if (array[i].group == "2") {
      groupData = `
                      <div class="fri-group">Friends</div>
                      `;
    }
    if (array[i].group == "3") {
      groupData = `
                      <div class="work-group">Work</div>
                      `;
    }
    if (array[i].group == "4") {
      groupData = `
                      <div class="sch-group">School</div>
                      `;
    }
    if (array[i].group == "5") {
      groupData = `
                      <div class="oth-group">Other</div>
                      `;
    }
    if (array[i].emergency == true) {
      var emergData = `
            <div class="position-absolute bottom-0 bg-red-1 fs-8 text-white rounded-circle z-3">
                        <i class="fa-solid fa-heart-pulse"></i>
                      </div>
                      `;
      var emergDet = `<div class="emergency d-flex justify-content-start align-items-center">
                        <i class="fa-solid fa-heart-pulse me-1"></i>
                        <p class="m-0">Emergency</p>
                      </div>`;
    }
    if (array[i].emergency == false) {
      var emergData = ` `;
      var emergDet = ` `;
    }
    if (array[i].favorite == true) {
      var favData = `
            <div class="position-absolute top-0 bg-orange-1 fs-8 text-white rounded-circle z-3">
                        <i class="fa-solid fa-star"></i>
                      </div>
                      `;
      var favDet = `<div class="emergency d-flex justify-content-start align-items-center">
                        <i class="fa-solid fa-heart-pulse me-1"></i>
                        <p class="m-0">Emergency</p>
                      </div>`;
    }
    if (array[i].favorite == false) {
      var favData = ` `;
      var favDet = ` `;
    }
    var offBtnEm = "";
    var onBtnEm = "d-none";
    if (array[i].emergency == true) {
      offBtnEm = "d-none";
      onBtnEm = "";
    }
    var offBtnFav = "";
    var onBtnFav = "d-none";
    if (array[i].favorite == true) {
      offBtnFav = "d-none";
      onBtnFav = "";
    }
    allContact += `<div class="col-12 col-lg-6">
                <div class="card rounded-4 card-shadow h-100">
                  <div class="d-flex flex-row pt-3 px-3 gap-3 justify-content-start align-items-center">
                    <picture id="picDetails" class="position-relative">
                      ${photoContent}
                      ${favData}
                      ${emergData}
                    </picture>
                    <article>
                      <h3 class="contact-name">${array[i].name}</h3>
                      <div class="d-flex flex-row justify-content-start align-items-center">
                        <span class="phone-icon me-2 rounded-3"><i class="fa-solid fa-phone"></i></span>
                        <p class="contact-number mb-0">${array[i].number}</p>
                      </div>
                    </article>
                  </div>
                  <div class="card-body">
                    <div class="mb-3">
                      ${emailContent}
                      <span class="">${array[i].email}</span>
                    </div>
                    <div class="mb-3">
                      ${addContent}
                      <span>${array[i].address}</span>
                    </div>
                    <div id ="group" class="more-det d-flex gap-2">
                      ${groupData}
                      ${emergDet}
                    </div>
                  </div>
                  <div class="card-footer p-3 d-flex flex-row justify-content-between align-items-center">
                    <div class="d-flex flex-row gap-2 justify-content-start align-item-center">
                    <a href="tel:${array[i].number}" class="m-0"><span class="phone-num rounded-3"><i class="fa-solid fa-phone"></i></i></span></a>
                    ${emailData}
                    </div>
                    <div class="d-flex flex-row">
                      <div class="d-flex flex-row">
                        <button id="favOn${i}" onclick="toggleFavorites(${i})" class="border-0 bg-light-yellow rounded-3 mx-1 ${onBtnFav}">
                        <i class="fa-solid fa-star"></i></button>
                        <button id="favOff${i}" onclick="toggleFavorites(${i})" class="border-0 bg-light-gray-star rounded-3 mx-1 ${offBtnFav}">
                        <i
                            class="fa-regular fa-star"></i></button>
                      </div>
                      <div class="d-flex flex-row">
                        <button id="emergOff${i}" onclick="toggleEmergency(${i})" class="border-0 bg-light-gray-heart rounded-3 mx-1 ${offBtnEm}">
                        <i class="fa-regular fa-heart"></i>
                        </button>
                        <button id="emergOn${i}" onclick="toggleEmergency(${i})" class="border-0 bg-light-pink rounded-3 mx-1 ${onBtnEm}">
                        <i class="fa-solid fa-heart-pulse"></i>
                        </button>
                      </div>
                      <div class="d-flex flex-row gap-2">
                        <button onclick="editContact(${i})" class="border-0 bg-dark-gray-pen rounded-3 ms-1"><i class="fa-solid fa-pen"></i></button>
                        <button onclick="deleteContact(${i})" class="border-0 bg-dark-gray-bin rounded-3"><i class="fa-solid fa-trash"></i></button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>`;
           if (array[i].favorite == true) {   
    allFavContacts += `<li class="list-group-item">
                      <div class="row">
                        <div class="col-12 col-md-6 col-xl-12 w-100">
                          <a href="tel:${array[i].number}">
                            <div
                              class="fav-con d-flex flex-row justify-content-between align-items-center p-2 rounded-3">
                              <div class="d-flex flex-row justify-content-start align-items-center gap-2">
                                ${photoFav}
                                <article>
                                  <h4 class="main-text-color fs-11 m-0">${array[i].name}</h4>
                                  <p class="fs-10 text-light-gray m-0">${array[i].number}</p>
                                </article>
                              </div>
                              <span class="phone-num1 rounded-3"><i class="fa-solid fa-phone"></i></span>
                            </div>
                          </a>
                        </div>
                      </div>
                    </li>`;
           }
           if (array[i].emergency == true) {   
    allEmergContacts += `<li class="list-group-item">
                      <div class="row">
                        <div class="col-12 col-md-6 col-xl-12 w-100">
                          <a href="tel:${array[i].number}">
                            <div
                              class="emrg-con d-flex flex-row justify-content-between align-items-center p-2 rounded-3">
                              <div class="d-flex flex-row justify-content-start align-items-center gap-2">
                                ${photoEmerg}
                                <article>
                                  <h4 class="main-text-color fs-11 m-0">${array[i].name}</h4>
                                  <p class="fs-10 text-light-gray m-0">${array[i].number}</p>
                                </article>
                              </div>
                              <span class="phone-num2 rounded-3"><i class="fa-solid fa-phone"></i></span>
                            </div>
                          </a>
                        </div>
                      </div>
                    </li>`;
           }
           
  }
  var total = `
                <p class="stat-p m-0">${array.length}</p>
              `;
              var emergencyCount = 0;
for (var j = 0; j < contactList.length; j++) {
  if (contactList[j].emergency == true) {
    emergencyCount++;
  }
}
var emTotal = `
  <p class="stat-p m-0">${emergencyCount}</p>
`;
var favoriteCount = 0;
for (var k = 0; k < contactList.length; k++) {
  if (contactList[k].favorite == true) {
    favoriteCount++;
  }
}
var favTotal = `
  <p class="stat-p m-0">${favoriteCount}</p>
`;
  var search = `<p id="search" class="contact-p">Manage and organize your ${array.length} contacts</p>`;
  if(allFavContacts == ""){
    favContacts.innerHTML = `<li class="list-group-item">
    <p class="no-fav text-center py-4">No favorites yet</p>
                    </li>`;
  }else{
      favContacts.innerHTML = allFavContacts;
  }
 if(allEmergContacts == ""){
    emergContacts.innerHTML = `<li class="list-group-item">
    <p class="no-fav text-center py-4">No emergency contacts</p>
                    </li>`;
  }else{
      emergContacts.innerHTML = allEmergContacts;
  }
  totalCountData.innerHTML = total;
  totalEmData.innerHTML = emTotal;
  totalFavData.innerHTML = favTotal;
  totalSearchData.innerHTML = search;
  contactData.innerHTML = allContact;
 }

function toggleEmergency(i) {
  contactList[i].emergency = !contactList[i].emergency;

  localStorage.setItem("contacts", JSON.stringify(contactList));

  displayContact(contactList);
}

function toggleFavorites(i) {
  contactList[i].favorite = !contactList[i].favorite;

  localStorage.setItem("contacts", JSON.stringify(contactList));

  displayContact(contactList);
}

function deleteContact(contactIndex) {
  Swal.fire({
    title: "Delete Contact?",
    text:
      "Are you sure you want to delete " +
      contactList[contactIndex].name +
      "? This action cannot be undone.",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#dc2626",
    cancelButtonColor: "#6b7280",
    confirmButtonText: "Yes, delete it!",
  }).then((result) => {
    if (result.isConfirmed) {
      contactList.splice(contactIndex, 1);
      localStorage.setItem("contacts", JSON.stringify(contactList));
      favContacts.innerHTML = `<li class="list-group-item">
    <p class="no-fav text-center py-4">No favorites yet</p>
                    </li>`;
      emergContacts.innerHTML = `<li class="list-group-item">
    <p class="no-fav text-center py-4">No emergency contacts</p>
                    </li>`;
      displayContact(contactList);
      Swal.fire({
        title: "Deleted!",
        text: "Your file has been deleted.",
        icon: "success",
        timer: 1500,
        showConfirmButton: false,
      });
    }
  });
}

function search() {
  var searchResults = [];
  for (var i = 0; i < contactList.length; i++) {
    if (
      contactList[i].name
        .toLowerCase()
        .includes(searchInput.value.toLowerCase()) ||
      contactList[i].number
        .toLowerCase()
        .includes(searchInput.value.toLowerCase()) ||
      contactList[i].email
        .toLowerCase()
        .includes(searchInput.value.toLowerCase())
    ) {
      searchResults.push(contactList[i]);
    }
  }
  displayContact(searchResults);
}

function editContact(i) {
  iAfterEdit = i;
  contactNameInput.value = contactList[i].name;
  contactNumberInput.value = contactList[i].number;
  contactEmailInput.value = contactList[i].email;
  contactAddressInput.value = contactList[i].address;
  contactGroupInput.value = contactList[i].group;
  contactNoteInput.value = contactList[i].note;
  favoriteCheck.checked = contactList[i].favorite;
  emergencyCheck.checked = contactList[i].emergency;
  var modal = new bootstrap.Modal(document.getElementById("exampleModal"));
  modal.show();
  saveBtn.classList.remove("d-none");
  addBtn.classList.add("d-none");
}

function updateContact() {
  contactList[iAfterEdit].name = contactNameInput.value;
  contactList[iAfterEdit].number = contactNumberInput.value;
  contactList[iAfterEdit].email = contactEmailInput.value;
  contactList[iAfterEdit].address = contactAddressInput.value;
  contactList[iAfterEdit].group = contactGroupInput.value;
  contactList[iAfterEdit].note = contactNoteInput.value;
  contactList[iAfterEdit].favorite = favoriteCheck.checked;
  contactList[iAfterEdit].emergency = emergencyCheck.checked;
  contactList[iAfterEdit].image = "images/" + contactPhotoInput.files[0]?.name;
  clearForm();
  localStorage.setItem("contacts", JSON.stringify(contactList));
  displayContact(contactList);
  var modal = bootstrap.Modal.getInstance(
    document.getElementById("exampleModal"),
  );
  modal.hide();
  Swal.fire({
    title: "updated!",
    text: "Contact has been updated successfully.",
    icon: "success",
    timer: 1500,
    showConfirmButton: false,
  });
  saveBtn.classList.add("d-none");
  addBtn.classList.remove("d-none");
}


function formValidation(x) {
  if (contactEmailInput.value.trim() === "") {
    contactEmailInput.classList.remove("is-invalid");
    contactEmailInput.nextElementSibling.classList.add("d-none");
    return true;
  }
  var regex = {
    contactName: /^[A-Za-z\s]{2,50}$/i,
    contactNumber: /^(?:\+20|0)1[0125]\d{8}$/,
    contactEmail: /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  };
  if(regex[x.id].test(x.value)===false){
    x.classList.add('is-invalid');
            x.nextElementSibling.classList.remove('d-none');
            return false;
  }else{
    x.classList.remove('is-invalid');
            x.nextElementSibling.classList.add('d-none');
            return true;
  }
}