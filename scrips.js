document.addEventListener("DOMContentLoaded", () => {

  // ==========================================
  // DATA COLLECTIONS
  // ==========================================

  // 10 SCHEDULE ITEMS
  const scheduleData = [
    { time: "11:00 AM (IMAX 3D)", hall: "Hall 01 — IMAX 3D", title: "Black Clover: Wizard King", seats: "54 / 120" },
    { time: "13:15 PM (Dolby)", hall: "Hall 03 — Dolby", title: "Jujutsu Kaisen 0", seats: "12 / 100" },
    { time: "15:30 PM (4DX)", hall: "Hall 02 — 4DX", title: "Demon Slayer: Mugen Train", seats: "08 / 120" },
    { time: "17:45 PM (VIP)", hall: "Hall 05 — VIP", title: "Chainsaw Man: Reze Arc", seats: "22 / 80" },
    { time: "19:00 PM (IMAX Laser)", hall: "Hall 01 — IMAX Laser", title: "Solo Leveling: ReAwakening", seats: "02 / 150" },
    { time: "20:30 PM (Standard)", hall: "Hall 04 — Standard", title: "Cyberpunk: Edgerunners Spec", seats: "40 / 110" },
    { time: "21:45 PM (4DX)", hall: "Hall 02 — 4DX", title: "Attack on Titan: The Final", seats: "15 / 120" },
    { time: "22:30 PM (VIP)", hall: "Hall 03 — VIP", title: "Bleach: Thousand-Year Blood", seats: "18 / 80" },
    { time: "23:15 PM (Dolby)", hall: "Hall 06 — Dolby", title: "Fate/stay night: Heaven's Feel", seats: "60 / 120" },
    { time: "00:00 AM (IMAX)", hall: "Hall 01 — Midnight IMAX", title: "Suzume no Tojimari", seats: "05 / 150" }
  ];

  // 20 NEW RELEASE ITEMS
  const newData = [
    { title: "Chainsaw Man: Reze Arc", date: "Premiering Oct 2026", tag: "NEW", genre: "Action", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTgOTJqvkcWj-TqAa-YOLZzvt1EneVb0LCuvfO_-TX0hsBEX36kzw7lhw2A&s=10https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTgOTJqvkcWj-TqAa-YOLZzvt1EneVb0LCuvfO_-TX0hsBEX36kzw7lhw2A&s=10" },
    { title: "Solo Leveling: ReAwakening", date: "Premiering Nov 2026", tag: "NEW", genre: "Fantasy", img: "https://m.media-amazon.com/images/M/MV5BYTIwYzk3YmQtZmMwNS00ZDAwLTk5Y2MtOTEwODFlZmExMzliXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg" },
    { title: "Cyberpunk: Edgerunners Spec", date: "Premiering Dec 2026", tag: "EXCLUSIVE", genre: "Sci-Fi", img: "https://upload.wikimedia.org/wikipedia/en/a/a1/Cyberpunk_Edgerunners_poster.jpg" },
    { title: "Kaiju No. 8 Movie", date: "Premiering Jan 2027", tag: "NEW", genre: "Action", img: "https://m.media-amazon.com/images/M/MV5BNjIxOGY4OWUtMGJiNi00OGU4LTllZDAtYWFkMTI2OWEzY2FiXkEyXkFqcGc@._V1_.jpg" },
    { title: "Dragon Ball Super: Super Hero 2", date: "Premiering Feb 2027", tag: "HOT", genre: "Action", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTPBMwbh0PluulldC0O5FFeN6qOmWOLOuYUNEbq-HuqHmD3mMJ3qX7Si6o&s=10" },
    { title: "My Hero Academia: Final Chapter", date: "Premiering Mar 2027", tag: "NEW", genre: "Action", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRy-_UH_eF2c1O3sPTF5dMKAYjWtpa_b7jIZpnuzxXQAOJvHSnTYSGV1Wqf&s=10" },
    { title: "One Piece Film: Red Sequel", date: "Premiering Apr 2027", tag: "NEW", genre: "Fantasy", img: "https://upload.wikimedia.org/wikipedia/en/4/44/One_Piece_Film_Red_Visual_Poster.jpg" },
    { title: "Spy x Family Code: White 2", date: "Premiering May 2027", tag: "FAMILY", genre: "Action", img: "https://static.wikia.nocookie.net/spy-x-family9171/images/b/b8/SPY_x_FAMILY_CODE_White_Key_Visual_1.png/revision/latest/scale-to-width/360?cb=20230326010425" },
    { title: "Overlord: The Sacred Kingdom", date: "Premiering Jun 2027", tag: "NEW", genre: "Fantasy", img: "https://m.media-amazon.com/images/M/MV5BOWI0ZjQ3ZTYtZGU5NC00NmU1LTlkMzMtMmY1OGM4NjRiZDljXkEyXkFqcGc@._V1_.jpg" },
    { title: "Mob Psycho 100: Reigen Spec", date: "Premiering Jul 2027", tag: "SPECIAL", genre: "Sci-Fi", img: "https://m.media-amazon.com/images/M/MV5BYzU3NDM4ZjgtY2UyMi00YTczLTgyNDEtMjBiMDJlOGUxNjcxXkEyXkFqcGc@._V1_.jpg" },
    { title: "Hunter x Hunter: Dark Continent", date: "Premiering Aug 2027", tag: "NEW", genre: "Action", img: "https://m.media-amazon.com/images/M/MV5BM2IyMGNhZWMtNTc4Mi00OWU5LTllY2ItNzY2MGM5NmRkMTRjXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg" },
    { title: "Demon Slayer: Infinity Castle", date: "Premiering Sep 2027", tag: "HYPED", genre: "Fantasy", img: "https://m.media-amazon.com/images/M/MV5BOGQ3YWUzYjEtMTJiYy00ZjQ0LWI0YjktYjhiNGVhNGExYTM3XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg" },
    { title: "Bleach: Hell Verse Remaster", date: "Premiering Oct 2027", tag: "REMASTER", genre: "Action", img: "https://upload.wikimedia.org/wikipedia/en/5/50/Bleach_Hell_Verse_poster.png" },
    { title: "Blue Lock: Episode Nagi 2", date: "Premiering Nov 2027", tag: "NEW", genre: "Action", img: "https://cdn2.penguin.com.au/covers/original/9798888771761.jpg" },
    { title: "Tokyo Ghoul: Reborn Movie", date: "Premiering Dec 2027", tag: "NEW", genre: "Sci-Fi", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSwwit5gRJRyC7ba3B4jL8CCzi7r2pL3tTpySDTbqFEBhikaQRoHS-xqM47&s=10" },
    { title: "Vinland Saga: Baltic Sea Arc", date: "Premiering Jan 2028", tag: "EPIC", genre: "Action", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQp4-WzeVwRYNbESNfR5JwSUX7w8Rfnc2pKsLtu8ca1vCGtkLbumH_omRQ&s=10" },
    { title: "Fire Force: Final Ignition", date: "Premiering Feb 2028", tag: "NEW", genre: "Sci-Fi", img: "https://m.media-amazon.com/images/M/MV5BNDRhMDMzYzktYmI3My00YzBlLTkxOTMtMTUxNjZjN2NkOWQ4XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg" },
    { title: "Dr. Stone: Science Future", date: "Premiering Mar 2028", tag: "NEW", genre: "Sci-Fi", img: "https://a.storyblok.com/f/178900/1064x1501/8fb8db9b7a/dr-stone-5th-anniversary-kv.png/m/filters:quality(95)format(webp)" },
    { title: "Mushoku Tensei: Turning Point", date: "Premiering Apr 2028", tag: "NEW", genre: "Fantasy", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTdu5VT3-TE_nHSmoDaLpYLtJr_iHlwDq00zMlAN4qXcj96WO2D7muyohiN&s=10" },
    { title: "Re:Zero — Frozen Bonds II", date: "Premiering May 2028", tag: "NEW", genre: "Fantasy", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStzJuykqSrbIGDR_T5AI3qhaVcMpNe4z80xJRruNXBuQ4k-pWoe4v5v_Hx&s=10" }
  ];

  // 30 CATALOG ITEMS
  const moviesCatalog = [
    { title: "Black Clover: Wizard King", genre: "Action", rating: "8.5", img: "https://m.media-amazon.com/images/M/MV5BOGIxZjZlZjUtODM0OC00NDJlLWI5ZjItNDg3MGJmODVmZWNhXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg" },
    { title: "Jujutsu Kaisen 0", genre: "Action", rating: "8.7", img: "https://upload.wikimedia.org/wikipedia/en/7/77/Gekij%C5%8D-ban_Jujutsu_Kaisen_0.png" },
    { title: "Demon Slayer: Mugen Train", genre: "Fantasy", rating: "8.9", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSWfbZxYuM3HmDNFiOgQO8b7UBE_xWaifn6aBdy4ib5e836YHdgkA42Wv4&s=10" },
    { title: "Your Name (Kimi no Na wa)", genre: "Fantasy", rating: "9.1", img: "https://upload.wikimedia.org/wikipedia/en/0/0b/Your_Name_poster.png" },
    { title: "Suzume no Tojimari", genre: "Fantasy", rating: "8.6", img: "https://upload.wikimedia.org/wikipedia/en/thumb/7/7f/Suzume_no_Tojimari_poster.jpg/250px-Suzume_no_Tojimari_poster.jpg" },
    { title: "A Silent Voice", genre: "Fantasy", rating: "9.0", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQUV5-pC9pa9-57t_bgERr4cWF6ska4PZS2WLsFUVe6yQJ6wcUI4YWyxnw&s=10" },
    { title: "Weathering With You", genre: "Fantasy", rating: "8.4", img: "https://m.media-amazon.com/images/M/MV5BMmJiYWI4ZjktMzgyZS00MjBiLThmOTYtZWJmOTUzOTFkMTFiXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg" },
    { title: "Princess Mononoke", genre: "Fantasy", rating: "8.9", img: "https://m.media-amazon.com/images/M/MV5BZTcyN2Y0MDYtMGI1NC00MWQ1LWFhZGMtN2U4NTcxZGYyNjljXkEyXkFqcGc@._V1_.jpg" },
    { title: "Spirited Away", genre: "Fantasy", rating: "9.2", img: "https://m.media-amazon.com/images/M/MV5BNTEyNmEwOWUtYzkyOC00ZTQ4LTllZmUtMjk0Y2YwOGUzYjRiXkEyXkFqcGc@._V1_.jpg" },
    { title: "Akira", genre: "Sci-Fi", rating: "8.8", img: "https://upload.wikimedia.org/wikipedia/en/5/5d/AKIRA_%281988_poster%29.jpg" },
    { title: "Ghost in the Shell", genre: "Sci-Fi", rating: "8.7", img: "https://upload.wikimedia.org/wikipedia/en/2/25/GITS_THE_MOVIE_NO._3.jpg" },
    { title: "Evangelion: 3.0+1.0", genre: "Sci-Fi", rating: "8.6", img: "https://upload.wikimedia.org/wikipedia/en/thumb/3/36/Evangelion_3.0%2B1.0_Poster.png/250px-Evangelion_3.0%2B1.0_Poster.png" },
    { title: "Promare", genre: "Action", rating: "8.2", img: "https://m.media-amazon.com/images/M/MV5BZDFkZTE2NTctMDRhYS00OGUzLTg3MTgtZmNhZGI5M2UzNmFkXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg" },
    { title: "Redline", genre: "Sci-Fi", rating: "8.3", img: "https://m.media-amazon.com/images/M/MV5BMzMxYWE5ZjMtMGJiMi00YmZjLTg2MGEtMWY1YjBkNWUxNzQ5XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg" },
    { title: "Sword Art Online: Ordinal Scale", genre: "Sci-Fi", rating: "8.0", img: "https://m.media-amazon.com/images/M/MV5BNDYxNmUyNDctMmQ5Zi00OTM0LWI1ZjktN2Y5MzliZjU5MmNhXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg" },
    { title: "Fate/stay night: Heaven's Feel III", genre: "Fantasy", rating: "8.8", img: "https://m.media-amazon.com/images/M/MV5BNjA2OTFlMTUtY2E5Ni00NGMwLWI2OGMtMWIzYzQwYWY2MGVjXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg" },
    { title: "No Game No Life: Zero", genre: "Fantasy", rating: "8.5", img: "https://upload.wikimedia.org/wikipedia/en/3/3d/No_Game%2C_No_Life_Zero_poster.jpg" },
    { title: "Dragon Ball Super: Broly", genre: "Action", rating: "8.6", img: "https://upload.wikimedia.org/wikipedia/en/1/13/DB_THE_MOVIE_NO._20.jpg" },
    { title: "One Piece Film: Red", genre: "Action", rating: "8.3", img: "https://upload.wikimedia.org/wikipedia/en/4/44/One_Piece_Film_Red_Visual_Poster.jpg" },
    { title: "Bleach: Memories of Nobody", genre: "Action", rating: "7.8", img: "https://m.media-amazon.com/images/M/MV5BMTcwMTEzMTY2MV5BMl5BanBnXkFtZTgwNTY4NTcwMzE@._V1_.jpg" },
    { title: "Naruto the Movie: Road to Ninja", genre: "Action", rating: "7.9", img: "https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p10067476_p_v13_ae.jpg" },
    { title: "The Boy and the Heron", genre: "Fantasy", rating: "8.7", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS9QAOGzfyQ_M-IzAboz4G2dJVIF7R-bRFWiu_ciaIpumeGhVYuaFwGXxA&s=10" },
    { title: "Psycho-Pass: The Movie", genre: "Sci-Fi", rating: "8.1", img: "https://upload.wikimedia.org/wikipedia/en/a/a1/Psycho-Pass_The_Movie_Visual.jpg" },
    { title: "Cowboy Bebop: Knockin' on Heaven's Door", genre: "Sci-Fi", rating: "8.6", img: "https://upload.wikimedia.org/wikipedia/en/e/e7/Cowboy_Bebop_Knockin%27_on_Heaven%27s_Door_poster.jpg" },
    { title: "Paprika", genre: "Sci-Fi", rating: "8.5", img: "https://m.media-amazon.com/images/M/MV5BZGJkYjkyMDUtM2U3ZC00NDM3LWI0MzItZjU5MmYwYjg2YmIwXkEyXkFqcGc@._V1_.jpg" },
    { title: "Summer Wars", genre: "Sci-Fi", rating: "8.2", img: "https://m.media-amazon.com/images/M/MV5BNGQ5YzI1NzMtM2EyMi00OTQ2LWJiN2UtYmJkZTJhMTM5NWZlXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg" },
    { title: "Wolf Children", genre: "Fantasy", rating: "8.8", img: "https://upload.wikimedia.org/wikipedia/en/9/9c/%C5%8Ckami_Kodomo_no_Ame_to_Yuki_poster.jpg" },
    { title: "The Girl Who Leapt Through Time", genre: "Sci-Fi", rating: "8.4", img: "https://m.media-amazon.com/images/M/MV5BMjA4MjE4NzE4NF5BMl5BanBnXkFtZTgwMjg1NDIxOTE@._V1_.jpg" },
    { title: "I Want to Eat Your Pancreas", genre: "Fantasy", rating: "8.9", img: "https://m.media-amazon.com/images/M/MV5BMTQ1ODIzOGQtOGFkZC00MWViLTgyYmUtNWJkNmIxZjYxMTdmXkEyXkFqcGc@._V1_.jpg" },
    { title: "5 Centimeters per Second", genre: "Fantasy", rating: "8.1", img: "https://resizing.flixster.com/ALS2Djmyte1w2LK9PSMqX9EH2ug=/ems.cHJkLWVtcy1hc3NldHMvbW92aWVzL2U5OTc4MzE3LWJhNTctNDRkNy04ZjE0LTIyNmM4MmU0ZTU2OC5qcGc=" }
  ];

  // ==========================================
  // RENDER ENGINES
  // ==========================================

  // 1. Render Schedule Items with Interactive Reserve Buttons
  const scheduleContainer = document.getElementById("scheduleContainer");
  if (scheduleContainer) {
    scheduleContainer.innerHTML = scheduleData.map(item => `
      <div class="schedule-card">
        <div class="card-header">
          <span class="time">${item.time}</span>
          <span class="hall-badge">${item.hall}</span>
        </div>
        <h3>${item.title}</h3>
        <p>Available Seats: <strong>${item.seats}</strong></p>
        <button class="btn-sm open-schedule-book" data-title="${item.title}" data-time="${item.time}">Reserve Seat</button>
      </div>
    `).join('');
  }

  // 2. Render New Release Items
  const newContainer = document.getElementById("newContainer");
  if (newContainer) {
    newContainer.innerHTML = newData.map(item => `
      <div class="feature-card">
        <div class="card-thumb" style="background-image: url('${item.img}');">
          <span class="badge-tag">${item.tag}</span>
        </div>
        <div class="card-info">
          <h4>${item.title}</h4>
          <p>${item.date}</p>
        </div>
      </div>
    `).join('');
  }

  // 3. Render Movies Catalog Items
  const catalogContainer = document.getElementById("catalogContainer");
  
  function renderCatalog(filter = "All") {
    if (!catalogContainer) return;
    const filtered = filter === "All" 
      ? moviesCatalog 
      : moviesCatalog.filter(m => m.genre === filter);

    catalogContainer.innerHTML = filtered.map(item => `
      <div class="movie-card">
        <div class="movie-thumb" style="background-image: url('${item.img}');"></div>
        <div class="movie-details">
          <h4>${item.title}</h4>
          <span><span><i class="fa-solid fa-star"></i> ${item.rating}</span> <span>${item.genre}</span></span>
        </div>
      </div>
    `).join('');
  }

  renderCatalog();

  // Filter Trigger
  document.querySelectorAll(".filter-btn").forEach(btn => {
    btn.addEventListener("click", (e) => {
      document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
      e.target.classList.add("active");
      renderCatalog(e.target.getAttribute("data-filter"));
    });
  });

  // ==========================================
  // SPA TAB SWITCHING
  // ==========================================
  const navItems = document.querySelectorAll(".nav-item");
  const contentSections = document.querySelectorAll(".content-section");

  navItems.forEach(navLink => {
    navLink.addEventListener("click", (e) => {
      e.preventDefault();
      const targetId = navLink.getAttribute("data-target");

      navItems.forEach(item => item.classList.remove("active"));
      navLink.classList.add("active");

      contentSections.forEach(section => {
        section.classList.toggle("active", section.id === targetId);
      });
    });
  });

  // Global Search Filter Engine
  const searchInput = document.getElementById("globalSearch");
  searchInput?.addEventListener("input", (e) => {
    const query = e.target.value.toLowerCase();
    
    if (query.trim().length > 0) {
      document.querySelector('[data-target="movies"]').click();
      const filtered = moviesCatalog.filter(m => m.title.toLowerCase().includes(query));
      catalogContainer.innerHTML = filtered.map(item => `
        <div class="movie-card">
          <div class="movie-thumb" style="background-image: url('${item.img}');"></div>
          <div class="movie-details">
            <h4>${item.title}</h4>
            <span><span><i class="fa-solid fa-star"></i> ${item.rating}</span> <span>${item.genre}</span></span>
          </div>
        </div>
      `).join('');
    } else {
      renderCatalog();
    }
  });

  // TRAILER MODAL & NATIVE VIDEO CONTROLLER
const openTrailerBtn = document.getElementById("openTrailerBtn");
const closeTrailerBtn = document.getElementById("closeTrailerBtn");
const closeTrailerOverlay = document.getElementById("closeTrailerOverlay");
const trailerModal = document.getElementById("trailerModal");
const trailerVideo = document.getElementById("trailerVideo");

function openTrailer(e) {
  if (e) e.preventDefault();
  if (!trailerModal || !trailerVideo) return;
  
  trailerModal.classList.add("active");
  trailerVideo.currentTime = 0; // Reset video to start
  trailerVideo.play().catch(err => console.log("Autoplay blocked by browser:", err));
}

function closeTrailer() {
  if (!trailerModal || !trailerVideo) return;
  
  trailerModal.classList.remove("active");
  trailerVideo.pause(); // Pause video when modal is closed
}

if (openTrailerBtn) openTrailerBtn.addEventListener("click", openTrailer);
if (closeTrailerBtn) closeTrailerBtn.addEventListener("click", closeTrailer);
if (closeTrailerOverlay) closeTrailerOverlay.addEventListener("click", closeTrailer);

// Close modal with Escape key
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeTrailer();
});

  // ==========================================
  // BOOKING FORM MODAL & DYNAMIC RESERVATION
  // ==========================================
  const openBookingBtn = document.getElementById("openBookingBtn");
  const closeBookingBtn = document.getElementById("closeBookingBtn");
  const closeBookingOverlay = document.getElementById("closeBookingOverlay");
  const bookingModal = document.getElementById("bookingModal");
  const ticketForm = document.getElementById("ticketForm");
  const bookingSuccess = document.getElementById("bookingSuccess");
  const successMessage = document.getElementById("successMessage");
  const closeSuccessBtn = document.getElementById("closeSuccessBtn");

  // Dynamic Form Target Elements
  const modalMovieTitle = document.querySelector(".booking-header p");
  const screeningSelect = document.getElementById("screeningTime");

  function openBooking(movieTitle = "Black Clover: Sword of the Wizard King", showTime = null) {
    if (!bookingModal) return;
    
    ticketForm.style.display = "flex";
    bookingSuccess.classList.remove("active");

    // Dynamic Title update
    if (modalMovieTitle) {
      modalMovieTitle.textContent = movieTitle;
    }

    // Dynamic Showtime selection
    if (showTime && screeningSelect) {
      let optionExists = Array.from(screeningSelect.options).some(opt => opt.value === showTime);
      if (!optionExists) {
        const newOption = new Option(showTime, showTime);
        screeningSelect.add(newOption);
      }
      screeningSelect.value = showTime;
    }

    bookingModal.classList.add("active");
  }

  function closeBooking() {
    if (bookingModal) bookingModal.classList.remove("active");
  }

  if (openBookingBtn) openBookingBtn.addEventListener("click", () => openBooking());
  if (closeBookingBtn) closeBookingBtn.addEventListener("click", closeBooking);
  if (closeBookingOverlay) closeBookingOverlay.addEventListener("click", closeBooking);
  if (closeSuccessBtn) closeSuccessBtn.addEventListener("click", closeBooking);

  // Delegate Reserve Seat click events from the Schedule grid
  document.addEventListener("click", (e) => {
    if (e.target.classList.contains("open-schedule-book")) {
      const title = e.target.getAttribute("data-title");
      const time = e.target.getAttribute("data-time");
      openBooking(title, time);
    }
  });

  // Handle Form Submission
  if (ticketForm) {
    ticketForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const name = document.getElementById("userName").value;
      const time = document.getElementById("screeningTime").value;
      const seats = document.getElementById("ticketCount").value;
      const currentMovie = modalMovieTitle ? modalMovieTitle.textContent : "your selected movie";

      // Update feedback message with title and showtime
      successMessage.textContent = `Thank you, ${name}! Reserved ${seats} seat(s) for "${currentMovie}" at ${time}. Confirmation sent to your email.`;

      // Swap view from form to success confirmation
      ticketForm.style.display = "none";
      bookingSuccess.classList.add("active");

      // Clear inputs
      ticketForm.reset();
    });
  }

  // Keyboard Escape shortcut for modals
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeTrailer();
      closeBooking();
    }
  });

});