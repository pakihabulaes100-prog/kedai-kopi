// ===============================
// TOGGLE NAVBAR
// ===============================
const navbarNav = document.querySelector('.navbar-nav');
const hamburger = document.querySelector('#hamburger-menu');

document.querySelector('#hamburger-menu').onclick = () => {
  navbarNav.classList.toggle('active');
};

// klik di luar sidebar untuk menutup navbar
document.addEventListener('click', function(e){
  if(!hamburger.contains(e.target) && !navbarNav.contains(e.target)) {
    navbarNav.classList.remove('active');
  }
});
// klik di luar search untuk menutup kolom pencarian
document.addEventListener('click', function(e){
  if(!searchButton.contains(e.target) && !searchInput.contains(e.target)) {
    searchInput.classList.remove('active');
  }
});



// ===============================
// SEARCH TOGGLE + FILTER
// ===============================
const searchButton = document.querySelector('#search-button');
const searchInput = document.querySelector('#search-input');
const menuCards = document.querySelectorAll('.menu-card');

// tampilkan input saat icon diklik
searchButton.onclick = (e) => {
  e.preventDefault();
  searchInput.classList.toggle('active');
  searchInput.focus();
};

// filter menu saat mengetik
searchInput.addEventListener('keyup', function() {
  const keyword = searchInput.value.toLowerCase();

  menuCards.forEach(card => {
    const title = card.querySelector('.menu-card-title')
      .textContent
      .toLowerCase();

    if(title.includes(keyword)) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });
});
