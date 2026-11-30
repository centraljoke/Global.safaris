"use strict";

// ======================================================
// GLOBAL SAFARIS — COMPLETE WEBSITE JAVASCRIPT
// ======================================================

const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];

let toastTimer;
let selectedAirlineName = "";
let selectedHotel = null;
let selectedWildlife = null;
let selectedSGRJourney = null;

// ======================================================
// NOTIFICATIONS
// ======================================================

function showToast(message) {
  const toast = $("#toast");
  if (!toast) return;

  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 4000);
}

// ======================================================
// PAGE ANIMATIONS
// ======================================================

function addPageAnimations() {
  if ($("#globalSafarisPageAnimations")) return;

  const style = document.createElement("style");
  style.id = "globalSafarisPageAnimations";

  style.textContent = `
    @keyframes flightPageEnter {
      from { opacity: 0; transform: translateY(35px); }
      to { opacity: 1; transform: translateY(0); }
    }

    @keyframes airlineCardEnter {
      from { opacity: 0; transform: translateY(20px); }
      to { opacity: 1; transform: translateY(0); }
    }

    .page.flight-page-enter {
      animation: flightPageEnter .65s ease both;
    }

    .airline-card-animated {
      animation: airlineCardEnter .55s ease both;
    }

    .aircraft-section {
      margin: 25px 0;
      padding: 22px;
      background: #f3f6fb;
      border: 1px solid #dce4ef;
      border-radius: 14px;
    }

    .aircraft-section h3 { color: #061a35; }

    .aircraft-search {
      width: 100%;
      padding: 13px;
      margin: 15px 0;
      border: 1px solid #dce4ef;
      border-radius: 8px;
    }

    .aircraft-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(190px, 1fr));
      gap: 12px;
    }

    .aircraft-card {
      padding: 15px;
      background: #fff;
      border: 1px solid #dce4ef;
      border-radius: 10px;
      cursor: pointer;
      transition: .25s;
    }

    .aircraft-card:hover {
      border-color: #f5bd45;
      transform: translateY(-3px);
    }

    .aircraft-card.selected {
      border: 2px solid #f5bd45;
      background: #fff9e9;
    }

    .aircraft-card strong {
      display: block;
      color: #061a35;
      margin-bottom: 5px;
    }

    .aircraft-card span {
      color: #69778b;
      font-size: 13px;
    }

    .selected-airline-display {
      margin-top: 15px;
      padding: 15px;
      background: #061a35;
      color: #fff;
      border-radius: 10px;
      font-weight: 700;
    }

    .booking-success-message {
      display: none;
      margin: 20px 0;
      padding: 18px;
      color: #12643b;
      background: #e7f8ee;
      border: 1px solid #a7e4bd;
      border-left: 5px solid #168b52;
      border-radius: 10px;
      line-height: 1.6;
    }

    .booking-success-message.show {
      display: block;
      animation: flightPageEnter .45s ease both;
    }

    .flight-back-button {
      margin: 20px 0;
      padding: 11px 18px;
      border: 1px solid #f5bd45;
      border-radius: 8px;
      background: #061a35;
      color: white;
      cursor: pointer;
      font-weight: 700;
    }

    .flight-back-button:hover { background: #0b2d56; }

    .inner-page,
    #hotelDetailsPage.active,
    #wildlifeBookingPage.active,
    #sgrPassengerPage.active {
      animation: flightPageEnter .6s ease both;
    }

    .shopping-bag {
      display: inline-block;
      transform-origin: bottom center;
    }

    .bag-one { animation: shoppingBagOne 2s ease-in-out infinite; }
    .bag-two { animation: shoppingBagTwo 2.4s ease-in-out infinite; }

    @keyframes shoppingBagOne {
      0%, 100% { transform: translateY(0) rotate(-5deg); }
      50% { transform: translateY(-14px) rotate(5deg); }
    }

    @keyframes shoppingBagTwo {
      0%, 100% { transform: translateY(-3px) rotate(5deg); }
      50% { transform: translateY(-17px) rotate(-5deg); }
    }
  `;

  document.head.appendChild(style);
}

addPageAnimations();

// ======================================================
// INTERNATIONAL PHONE NUMBER INPUTS
// Kenya is the default country.
// Selected country codes are included in submitted numbers.
// ======================================================

function initializeInternationalPhoneInputs() {
  if (typeof window.intlTelInput !== "function") {
    console.warn(
      "International phone input library could not be loaded. Check the intl-tel-input CDN."
    );
    return;
  }

  document.querySelectorAll(".international-phone").forEach(input => {
    if (input.dataset.itiInitialized === "true") return;

    const iti = window.intlTelInput(input, {
      initialCountry: "ke",
      preferredCountries: ["ke", "us", "gb", "ae", "in", "za"],
      separateDialCode: true,
      nationalMode: false,
      formatOnDisplay: true,
      autoPlaceholder: "polite",
      utilsScript:
        "https://cdn.jsdelivr.net/npm/intl-tel-input@25.3.1/build/js/utils.js"
    });

    input.dataset.itiInitialized = "true";

    const form = input.closest("form");

    if (form) {
      form.addEventListener("submit", () => {
        if (!input.value.trim()) return;

        const internationalNumber = iti.getNumber();

        if (internationalNumber) {
          input.value = internationalNumber;
        }
      }, true);
    }
  });
}

initializeInternationalPhoneInputs();

// ======================================================
// PAGE NAVIGATION
// ======================================================

function openPage(pageName) {
  const page = document.getElementById(pageName);
  if (!page) {
    showToast("This page could not be opened.");
    return;
  }

  $$(".page").forEach(item => {
    item.classList.remove("active", "flight-page-enter");
  });

  page.classList.add("active");

  void page.offsetWidth;
  page.classList.add("flight-page-enter");

  $$(".nav-link").forEach(button => {
    button.classList.toggle(
      "active",
      button.dataset.page === pageName
    );
  });

  $("#navigation")?.classList.remove("open");

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}

$$("[data-page]").forEach(button => {
  button.addEventListener("click", () => {
    openPage(button.dataset.page);
  });
});

$("#menuToggle")?.addEventListener("click", () => {
  $("#navigation")?.classList.toggle("open");
});

// ======================================================
// HOTEL DATABASE
// ======================================================

const hotelPhotos = [
  "photo-1566073771259-6a8506099945",
  "photo-1571896349842-33c89424de2d",
  "photo-1542314831-068cd1dbfeeb",
  "photo-1582719508461-905c673771fd",
  "photo-1578683010236-d716f9a3f461",
  "photo-1564501049412-61c2a3083791",
  "photo-1510798831971-661eb04b3739",
  "photo-1445019980597-93fa8acb246c"
];

const hotels = [
  {name:"Giraffe Manor",location:"Nairobi",category:"Nairobi",rating:"5.0",description:"Iconic boutique hotel famous for its resident giraffes.",photo:0},
  {name:"Angama Mara",location:"Maasai Mara",category:"Maasai Mara",rating:"4.9",description:"Luxury safari lodge overlooking the Mara landscape.",photo:1},
  {name:"Mara Serena Safari Lodge",location:"Maasai Mara",category:"Maasai Mara",rating:"4.8",description:"Safari accommodation in the heart of the Mara.",photo:2},
  {name:"Hemingways Nairobi",location:"Nairobi",category:"Nairobi",rating:"4.8",description:"Elegant luxury accommodation in Karen.",photo:3},
  {name:"Serena Beach Resort & Spa",location:"Mombasa",category:"Mombasa",rating:"4.7",description:"Coastal resort on Kenya's beautiful Indian Ocean shore.",photo:4},
  {name:"Radisson Blu Hotel Nairobi",location:"Nairobi",category:"Nairobi",rating:"4.7",description:"Contemporary hotel with upscale facilities.",photo:5},
  {name:"Diani Reef Beach Resort",location:"Diani Beach",category:"Diani Beach",rating:"4.6",description:"Beachfront accommodation on the south coast.",photo:6},
  {name:"Sarova Mara Game Camp",location:"Maasai Mara",category:"Maasai Mara",rating:"4.6",description:"Safari camp surrounded by the Mara wilderness.",photo:7},
  {name:"Villa Rosa Kempinski",location:"Nairobi",category:"Nairobi",rating:"4.8",description:"Luxury hotel in the heart of Nairobi.",photo:0},
  {name:"JW Marriott Hotel Nairobi",location:"Nairobi",category:"Nairobi",rating:"4.8",description:"Premium city hotel and hospitality.",photo:1},
  {name:"Tribe Hotel",location:"Nairobi",category:"Nairobi",rating:"4.7",description:"Contemporary luxury hotel in Gigiri.",photo:2},
  {name:"Fairmont The Norfolk",location:"Nairobi",category:"Nairobi",rating:"4.7",description:"Historic Nairobi luxury hotel.",photo:3},
  {name:"Sarova Stanley",location:"Nairobi",category:"Nairobi",rating:"4.6",description:"Historic hotel in central Nairobi.",photo:4},
  {name:"Nairobi Serena Hotel",location:"Nairobi",category:"Nairobi",rating:"4.7",description:"Refined city hotel with landscaped gardens.",photo:5},
  {name:"Tamarind Tree Hotel",location:"Nairobi",category:"Nairobi",rating:"4.5",description:"Modern hotel near Nairobi National Park.",photo:6},
  {name:"Ole Sereni",location:"Nairobi",category:"Nairobi",rating:"4.5",description:"Hotel overlooking Nairobi National Park.",photo:7},
  {name:"Mahali Mzuri",location:"Maasai Mara",category:"Maasai Mara",rating:"4.9",description:"Luxury safari camp in the Mara ecosystem.",photo:0},
  {name:"Mara Intrepids",location:"Maasai Mara",category:"Maasai Mara",rating:"4.7",description:"Safari camp in the Maasai Mara.",photo:1},
  {name:"Governors' Camp",location:"Maasai Mara",category:"Maasai Mara",rating:"4.8",description:"Classic safari accommodation near the river.",photo:2},
  {name:"Kichwa Tembo Tented Camp",location:"Maasai Mara",category:"Maasai Mara",rating:"4.8",description:"Luxury tented safari camp.",photo:3},
  {name:"Entim Camp",location:"Maasai Mara",category:"Maasai Mara",rating:"4.7",description:"Safari camp in a prime wildlife area.",photo:4},
  {name:"Sala's Camp",location:"Maasai Mara",category:"Maasai Mara",rating:"4.8",description:"Exclusive tented safari experience.",photo:5},
  {name:"Olare Mara Kempinski",location:"Maasai Mara",category:"Maasai Mara",rating:"4.8",description:"Exclusive safari lodge.",photo:6},
  {name:"JW Marriott Masai Mara Lodge",location:"Maasai Mara",category:"Maasai Mara",rating:"4.8",description:"Luxury lodge in the Maasai Mara.",photo:7},
  {name:"Enashipai Resort & Spa",location:"Naivasha",category:"Naivasha",rating:"4.6",description:"Lakeside resort and spa.",photo:0},
  {name:"Lake Naivasha Sopa Resort",location:"Naivasha",category:"Naivasha",rating:"4.5",description:"Resort surrounded by natural scenery.",photo:1},
  {name:"Great Rift Valley Lodge",location:"Naivasha",category:"Naivasha",rating:"4.5",description:"Scenic lodge overlooking the Rift Valley.",photo:2},
  {name:"Loldia House",location:"Naivasha",category:"Naivasha",rating:"4.6",description:"Country house on the shores of Lake Naivasha.",photo:3},
  {name:"Fairmont Mount Kenya Safari Club",location:"Nanyuki",category:"Other",rating:"4.8",description:"Luxury resort with views of Mount Kenya.",photo:4},
  {name:"Sweetwaters Serena Camp",location:"Ol Pejeta",category:"Other",rating:"4.7",description:"Safari accommodation at Ol Pejeta Conservancy.",photo:5},
  {name:"The Ark",location:"Aberdare",category:"Other",rating:"4.5",description:"Unique wildlife-viewing forest lodge.",photo:6},
  {name:"Sarova Lion Hill Game Lodge",location:"Nakuru",category:"Other",rating:"4.5",description:"Safari lodge overlooking Lake Nakuru.",photo:7},
  {name:"Sarova Whitesands Beach Resort",location:"Mombasa",category:"Mombasa",rating:"4.6",description:"Beach resort on the Kenyan coast.",photo:0},
  {name:"Leopard Beach Resort & Spa",location:"Diani Beach",category:"Diani Beach",rating:"4.6",description:"Coastal resort in Diani.",photo:1},
  {name:"Swahili Beach Resort",location:"Diani Beach",category:"Diani Beach",rating:"4.7",description:"Swahili-inspired beachfront resort.",photo:2},
  {name:"The Sands at Nomad",location:"Diani Beach",category:"Diani Beach",rating:"4.7",description:"Boutique beach accommodation.",photo:3},
  {name:"Baobab Beach Resort & Spa",location:"Diani Beach",category:"Diani Beach",rating:"4.6",description:"Beach resort with tropical gardens.",photo:4},
  {name:"Almanara Luxury Villas",location:"Diani Beach",category:"Diani Beach",rating:"4.8",description:"Private luxury villas on the coast.",photo:5},
  {name:"Sarova Shaba Game Lodge",location:"Samburu",category:"Other",rating:"4.6",description:"Riverside safari lodge in Shaba.",photo:6},
  {name:"Samburu Intrepids",location:"Samburu",category:"Other",rating:"4.6",description:"Safari camp in Samburu National Reserve.",photo:7}
];

// ======================================================
// HOTEL FEATURES
// ======================================================

const hotelFeatures = [
  "Comfortable accommodation",
  "Restaurant and dining facilities",
  "Free Wi-Fi (where available)",
  "Room service (where available)",
  "Swimming pool (where available)",
  "Reception and guest assistance",
  "Laundry services (where available)",
  "Airport transfers on request",
  "Tour and excursion assistance",
  "Secure parking (where available)"
];

function getHotelFeatures(hotel) {
  if (hotel.name === "Giraffe Manor") {
    return [
      "Boutique luxury accommodation",
      "Giraffe encounters",
      "Restaurant and dining",
      "Beautiful gardens",
      "Personalised guest service",
      "Wi-Fi",
      "Airport transfers on request",
      "Wildlife experiences"
    ];
  }

  if (hotel.category === "Maasai Mara" || hotel.category === "Other") {
    return [
      "Safari accommodation",
      "Game drives on request",
      "Restaurant and dining",
      "Wildlife viewing opportunities",
      "Guided safari experiences",
      "Outdoor relaxation areas",
      "Guest assistance",
      "Airport or airstrip transfers on request"
    ];
  }

  if (hotel.category === "Mombasa" || hotel.category === "Diani Beach") {
    return [
      "Beach access",
      "Swimming pool (where available)",
      "Restaurant and dining",
      "Water activities on request",
      "Spa services (where available)",
      "Garden and relaxation areas",
      "Wi-Fi (where available)",
      "Airport transfers on request"
    ];
  }

  return hotelFeatures;
}

// ======================================================
// HOTEL CARDS
// ======================================================

function hotelCard(hotel) {
  const image = hotelPhotos[hotel.photo];

  return `
    <article class="hotel-card">
      <div class="hotel-image">
        <img
          src="https://images.unsplash.com/${image}?auto=format&fit=crop&w=850&q=80"
          alt="${hotel.name} accommodation"
          loading="lazy"
        >
        <span class="hotel-rating">★ ${hotel.rating}</span>
      </div>

      <div class="hotel-info">
        <h3>${hotel.name}</h3>
        <p class="hotel-location">📍 ${hotel.location}, Kenya</p>
        <p class="hotel-description">${hotel.description}</p>

        <div class="hotel-bottom">
          <span class="hotel-price">
            Request quote
            <small>Rates depend on dates and room</small>
          </span>

          <button type="button" class="details-button"
            data-hotel="${encodeURIComponent(hotel.name)}">
            View Details →
          </button>
        </div>
      </div>
    </article>
  `;
}

function displayHotels(list, target) {
  const container = document.getElementById(target);
  if (!container) return;

  if (!list.length) {
    container.innerHTML = "<p>No matching hotels found.</p>";
    return;
  }

  container.innerHTML = list.map(hotelCard).join("");

  container.querySelectorAll("[data-hotel]").forEach(button => {
    button.addEventListener("click", () => {
      const name = decodeURIComponent(button.dataset.hotel);
      const hotel = hotels.find(item => item.name === name);

      if (hotel) openHotelDetails(hotel);
    });
  });
}

displayHotels(hotels.slice(0, 8), "homeHotelGrid");
displayHotels(hotels, "allHotelGrid");

// ======================================================
// HOTEL DETAILS AND BOOKING PAGE
// ======================================================

function openHotelDetails(hotel) {
  selectedHotel = hotel;

  const name = $("#selectedHotelName");
  const details = $("#selectedHotelDetails");

  if (name) name.value = hotel.name;

  if (details) {
    details.innerHTML = `
      <div class="hotel-detail-heading">
        <h2>${hotel.name}</h2>
        <p class="hotel-location">📍 ${hotel.location}, Kenya</p>
        <p>${hotel.description}</p>
      </div>

      <h3>Hotel Features & Facilities</h3>

      <ul class="hotel-feature-list">
        ${getHotelFeatures(hotel).map(feature =>
          `<li>✓ ${feature}</li>`
        ).join("")}
      </ul>

      <p class="form-note">
        Facilities may vary by room, season and hotel availability.
        Submit your booking enquiry for confirmation.
      </p>
    `;
  }

  $("#hotelBookingForm")?.reset();

  if (name) name.value = hotel.name;

  openPage("hotelDetailsPage");
}

$("#hotelBookingForm")?.addEventListener("submit", event => {
  event.preventDefault();

  if (!selectedHotel) {
    showToast("Please select a hotel first.");
    return;
  }

  const data = Object.fromEntries(
    new FormData(event.currentTarget).entries()
  );

  data.hotel = selectedHotel.name;

  console.log("Hotel booking enquiry:", data);

  showToast(
    "Your hotel booking enquiry has been received. Please wait for availability and booking confirmation."
  );

  event.currentTarget.reset();

  if ($("#selectedHotelName")) {
    $("#selectedHotelName").value = selectedHotel.name;
  }
});

// ======================================================
// HOTEL CATEGORY FILTERS
// ======================================================

$$(".category-tab").forEach(button => {
  button.addEventListener("click", () => {
    $$(".category-tab").forEach(tab => tab.classList.remove("active"));
    button.classList.add("active");

    const category = button.dataset.category;

    const filtered = category === "All"
      ? hotels
      : hotels.filter(hotel => hotel.category === category);

    displayHotels(filtered.slice(0, 12), "homeHotelGrid");
  });
});

function filterHotelPage() {
  const search = ($("#hotelSearch")?.value || "").toLowerCase();
  const category = $("#hotelFilter")?.value || "All";

  const filtered = hotels.filter(hotel => {
    const matchesSearch =
      hotel.name.toLowerCase().includes(search) ||
      hotel.location.toLowerCase().includes(search);

    const matchesCategory =
      category === "All" || hotel.category === category;

    return matchesSearch && matchesCategory;
  });

  displayHotels(filtered, "allHotelGrid");
}

$("#hotelSearch")?.addEventListener("input", filterHotelPage);
$("#hotelFilter")?.addEventListener("change", filterHotelPage);

$("#homeHotelSearch")?.addEventListener("submit", event => {
  event.preventDefault();

  const checkIn = $("#homeCheckIn")?.value;
  const checkOut = $("#homeCheckOut")?.value;

  if (checkIn && checkOut && checkOut <= checkIn) {
    showToast("Please choose a check-out date after check-in.");
    return;
  }

  if ($("#hotelSearch")) $("#hotelSearch").value = "";
  if ($("#hotelFilter")) $("#hotelFilter").value = "All";

  filterHotelPage();
  openPage("hotels");

  showToast("Browse hotels and submit an enquiry for current availability.");
});
// WILDLIFE DESTINATIONS — 42 DESTINATIONS
// ======================================================

const wildlifeDestinations = [
  {name:"Maasai Mara National Reserve",location:"Narok County",animals:["Lions","Elephants","Leopards","Cheetahs","Buffaloes","Giraffes","Zebras","Wildebeest"],photo:"photo-1516426122078-c23e76319801"},
  {name:"Amboseli National Park",location:"Kajiado County",animals:["Elephants","Lions","Giraffes","Zebras","Buffaloes","Hyenas","Warthogs"],photo:"photo-1516026672322-bc52d61a55d5"},
  {name:"Tsavo East National Park",location:"Coast Region",animals:["Red Elephants","Lions","Leopards","Giraffes","Zebras","Buffaloes","Crocodiles"],photo:"photo-1534177616072-ef7dc120449d"},
  {name:"Tsavo West National Park",location:"Coast Region",animals:["Elephants","Lions","Leopards","Rhinos","Giraffes","Zebras","Buffaloes"],photo:"photo-1549366021-9f761d450615"},
  {name:"Lake Nakuru National Park",location:"Nakuru County",animals:["White Rhinos","Black Rhinos","Flamingos","Lions","Leopards","Buffaloes","Giraffes"],photo:"photo-1535338454770-8be927b5a00b"},
  {name:"Nairobi National Park",location:"Nairobi",animals:["Lions","Rhinos","Giraffes","Zebras","Buffaloes","Cheetahs","Ostriches"],photo:"photo-1516026672322-bc52d61a55d5"},
  {name:"Samburu National Reserve",location:"Samburu County",animals:["Grevy's Zebras","Reticulated Giraffes","Elephants","Lions","Leopards","Oryx","Gerenuks"],photo:"photo-1516426122078-c23e76319801"},
  {name:"Ol Pejeta Conservancy",location:"Laikipia County",animals:["Black Rhinos","White Rhinos","Chimpanzees","Lions","Elephants","Buffaloes","Giraffes"],photo:"photo-1549366021-9f761d450615"},
  {name:"Meru National Park",location:"Meru County",animals:["Elephants","Lions","Leopards","Rhinos","Cheetahs","Giraffes","Hippos"],photo:"photo-1535338454770-8be927b5a00b"},
  {name:"Aberdare National Park",location:"Nyeri County",animals:["Elephants","Buffaloes","Leopards","Bongos","Hyenas","Black Rhinos","Colobus Monkeys"],photo:"photo-1511497584788-876760111969"},
  {name:"Hell's Gate National Park",location:"Naivasha",animals:["Zebras","Giraffes","Buffaloes","Gazelles","Warthogs","Hyraxes"],photo:"photo-1511497584788-876760111969"},
  {name:"Lake Naivasha",location:"Nakuru County",animals:["Hippos","Giraffes","Zebras","Buffaloes","Waterbucks","Fish Eagles"],photo:"photo-1500530855697-b586d89ba3ee"},
  {name:"Mount Kenya National Park",location:"Central Kenya",animals:["Elephants","Buffaloes","Colobus Monkeys","Hyenas","Leopards","Bongo Antelopes"],photo:"photo-1464822759023-fed622ff2c3b"},
  {name:"Shimba Hills National Reserve",location:"Kwale County",animals:["Sable Antelopes","Elephants","Buffaloes","Leopards","Giraffes","Monkeys"],photo:"photo-1511497584788-876760111969"},
  {name:"Arabuko Sokoke Forest",location:"Kilifi County",animals:["Elephants","Sykes Monkeys","Baboons","Civets","Rare Birds","Butterflies"],photo:"photo-1448375240586-882707db888b"},
  {name:"Kakamega Forest",location:"Kakamega County",animals:["Colobus Monkeys","De Brazza's Monkeys","Bush Babies","Duikers","Rare Birds"],photo:"photo-1448375240586-882707db888b"},
  {name:"Ruma National Park",location:"Homa Bay County",animals:["Roan Antelopes","Rothschild's Giraffes","Rhinos","Buffaloes","Zebras","Leopards"],photo:"photo-1535338454770-8be927b5a00b"},
  {name:"Saiwa Swamp National Park",location:"Trans Nzoia County",animals:["Sitatunga Antelopes","Otters","Monkeys","Bushbucks","Rare Birds"],photo:"photo-1448375240586-882707db888b"},
  {name:"Marsabit National Park",location:"Marsabit County",animals:["Elephants","Leopards","Lions","Grevy's Zebras","Greater Kudus","Giraffes"],photo:"photo-1516426122078-c23e76319801"},
  {name:"Buffalo Springs National Reserve",location:"Samburu County",animals:["Elephants","Lions","Leopards","Grevy's Zebras","Oryx","Gerenuks"],photo:"photo-1534177616072-ef7dc120449d"},
  {name:"Shaba National Reserve",location:"Isiolo County",animals:["Elephants","Lions","Leopards","Gerenuks","Oryx","Zebras"],photo:"photo-1516426122078-c23e76319801"},
  {name:"Mwea National Reserve",location:"Kirinyaga County",animals:["Hippos","Crocodiles","Buffaloes","Waterbucks","Warthogs","Birds"],photo:"photo-1500530855697-b586d89ba3ee"},
  {name:"Tana River Primate Reserve",location:"Tana River County",animals:["Tana River Red Colobus","Mangabeys","Baboons","Monkeys","Rare Birds"],photo:"photo-1448375240586-882707db888b"},
  {name:"Ndere Island National Park",location:"Kisumu County",animals:["Hippos","Monitor Lizards","Crocodiles","Fish Eagles","Waterbirds"],photo:"photo-1500530855697-b586d89ba3ee"},
  {name:"Central Island National Park",location:"Lake Turkana",animals:["Nile Crocodiles","Waterbirds","Fish","Aquatic Wildlife"],photo:"photo-1500530855697-b586d89ba3ee"},
  {name:"South Island National Park",location:"Lake Turkana",animals:["Crocodiles","Waterbirds","Fish","Migratory Birds"],photo:"photo-1500530855697-b586d89ba3ee"},
  {name:"Kora National Park",location:"Tana River County",animals:["Elephants","Lions","Leopards","Hippos","Crocodiles","Buffaloes"],photo:"photo-1534177616072-ef7dc120449d"},
  {name:"Malka Mari National Park",location:"Mandera County",animals:["Gazelles","Antelopes","Hyenas","Jackals","Desert Wildlife"],photo:"photo-1516426122078-c23e76319801"},
  {name:"Bisanadi National Reserve",location:"Meru County",animals:["Elephants","Lions","Buffaloes","Hippos","Crocodiles","Zebras"],photo:"photo-1534177616072-ef7dc120449d"},
  {name:"Arawale National Reserve",location:"Garissa County",animals:["Hirola Antelopes","Gerenuks","Gazelles","Buffaloes","Wild Dogs"],photo:"photo-1516426122078-c23e76319801"},
  {name:"Dodori National Reserve",location:"Lamu County",animals:["Dugongs","Sea Turtles","Dolphins","Antelopes","Coastal Birds"],photo:"photo-1518837695005-2083093ee35b"},
  {name:"Kiunga Marine National Reserve",location:"Lamu County",animals:["Sea Turtles","Dolphins","Dugongs","Reef Fish","Coral Wildlife"],photo:"photo-1518837695005-2083093ee35b"},
  {name:"Mombasa Marine National Park",location:"Mombasa County",animals:["Sea Turtles","Dolphins","Reef Fish","Starfish","Coral Wildlife"],photo:"photo-1518837695005-2083093ee35b"},
  {name:"Watamu Marine National Park",location:"Kilifi County",animals:["Sea Turtles","Dolphins","Whale Sharks","Reef Fish","Octopuses"],photo:"photo-1518837695005-2083093ee35b"},
  {name:"Malindi Marine National Park",location:"Kilifi County",animals:["Sea Turtles","Dolphins","Reef Fish","Coral Wildlife","Crabs"],photo:"photo-1518837695005-2083093ee35b"},
  {name:"Kisite-Mpunguti Marine Park",location:"Kwale County",animals:["Dolphins","Sea Turtles","Reef Fish","Whales (seasonal)","Coral Wildlife"],photo:"photo-1518837695005-2083093ee35b"},
  {name:"Taita Hills Wildlife Sanctuary",location:"Taita Taveta County",animals:["Elephants","Lions","Leopards","Buffaloes","Giraffes","Zebras"],photo:"photo-1534177616072-ef7dc120449d"},
  {name:"Lewa Wildlife Conservancy",location:"Laikipia County",animals:["Black Rhinos","White Rhinos","Grevy's Zebras","Elephants","Lions","Giraffes"],photo:"photo-1549366021-9f761d450615"},
  {name:"Naboisho Conservancy",location:"Maasai Mara",animals:["Lions","Elephants","Cheetahs","Leopards","Giraffes","Zebras"],photo:"photo-1516426122078-c23e76319801"},
  {name:"Mara North Conservancy",location:"Maasai Mara",animals:["Lions","Leopards","Cheetahs","Elephants","Giraffes","Wildebeest"],photo:"photo-1534177616072-ef7dc120449d"},
  {name:"Ol Kinyei Conservancy",location:"Maasai Mara",animals:["Lions","Elephants","Cheetahs","Giraffes","Zebras","Hyenas"],photo:"photo-1516426122078-c23e76319801"},
  {name:"Olare Motorogi Conservancy",location:"Maasai Mara",animals:["Lions","Leopards","Cheetahs","Elephants","Buffaloes","Giraffes"],photo:"photo-1534177616072-ef7dc120449d"},
  {name:"Mara Triangle",location:"Maasai Mara",animals:["Wildebeest","Zebras","Lions","Cheetahs","Elephants","Crocodiles"],photo:"photo-1516426122078-c23e76319801"},
  {name:"Lumo Conservancy",location:"Taita Taveta County",animals:["Elephants","Lions","Leopards","Giraffes","Zebras","Buffaloes"],photo:"photo-1534177616072-ef7dc120449d"}
];

// ======================================================
// WILDLIFE CARDS
// ======================================================

function wildlifeCard(destination, index) {
  return `
    <article class="wildlife-card">
      <div class="hotel-image">
        <img
          src="https://images.unsplash.com/${destination.photo}?auto=format&fit=crop&w=850&q=80"
          alt="${destination.name}"
          loading="lazy"
        >
      </div>

      <div class="hotel-info">
        <h3>${destination.name}</h3>
        <p class="hotel-location">📍 ${destination.location}, Kenya</p>
        <p class="hotel-description">
          Explore wildlife and natural scenery at this destination.
        </p>

        <div class="hotel-description">
          <strong>Wildlife:</strong>
          ${destination.animals.slice(0, 4).join(", ")}
        </div>

        <div class="hotel-bottom">
          <span class="hotel-price">
            Wildlife Safari
            <small>Enquire for safari details</small>
          </span>

          <button type="button" class="details-button"
            data-wildlife="${index}">
            Explore →
          </button>
        </div>
      </div>
    </article>
  `;
}

function displayWildlife() {
  const grid = $("#wildlifeGrid");
  if (!grid) return;

  grid.innerHTML = wildlifeDestinations
    .map((destination, index) => wildlifeCard(destination, index))
    .join("");

  grid.querySelectorAll("[data-wildlife]").forEach(button => {
    button.addEventListener("click", () => {
      const destination = wildlifeDestinations[
        Number(button.dataset.wildlife)
      ];

      if (destination) openWildlifeBooking(destination);
    });
  });
}

displayWildlife();

// ======================================================
// WILDLIFE BOOKING PAGE
// ======================================================

function openWildlifeBooking(destination) {
  selectedWildlife = destination;

  const name = $("#selectedWildlifeName");
  const details = $("#selectedWildlifeDetails");

  if (name) name.value = destination.name;

  if (details) {
    details.innerHTML = `
      <h2>${destination.name}</h2>
      <p class="hotel-location">📍 ${destination.location}, Kenya</p>

      <h3>Animals Found in This Destination</h3>

      <div class="wildlife-animal-list">
        ${destination.animals.map(animal =>
          `<span class="wildlife-animal">🐾 ${animal}</span>`
        ).join("")}
      </div>

      <p class="form-note">
        Wildlife sightings depend on season, weather and natural conditions.
        Animals are not guaranteed to be seen during every visit.
      </p>
    `;
  }

  $("#wildlifeBookingForm")?.reset();

  if (name) name.value = destination.name;

  openPage("wildlifeBookingPage");
}

$("#wildlifeBookingForm")?.addEventListener("submit", event => {
  event.preventDefault();

  if (!selectedWildlife) {
    showToast("Please select a wildlife destination first.");
    return;
  }

  const data = Object.fromEntries(
    new FormData(event.currentTarget).entries()
  );

  data.destination = selectedWildlife.name;
  data.animals = selectedWildlife.animals.join(", ");

  console.log("Wildlife safari booking enquiry:", data);

  showToast(
    "Your wildlife safari enquiry has been received. Please wait for booking confirmation."
  );

  event.currentTarget.reset();

  if ($("#selectedWildlifeName")) {
    $("#selectedWildlifeName").value = selectedWildlife.name;
  }
});
// AIRLINE DIRECTORY
// ======================================================

const airlines = [
  {name:"Kenya Airways",code:"KQ"},
  {name:"Emirates",code:"EK"},
  {name:"Qatar Airways",code:"QR"},
  {name:"Turkish Airlines",code:"TK"},
  {name:"United Airlines",code:"UA"},
  {name:"SWISS International Air Lines",code:"LX"},
  {name:"British Airways",code:"BA"},
  {name:"Lufthansa",code:"LH"},
  {name:"Air France",code:"AF"},
  {name:"KLM",code:"KL"},
  {name:"Delta Air Lines",code:"DL"},
  {name:"American Airlines",code:"AA"},
  {name:"Singapore Airlines",code:"SQ"},
  {name:"Ethiopian Airlines",code:"ET"},
  {name:"Etihad Airways",code:"EY"},
  {name:"RwandAir",code:"WB"},
  {name:"Air Canada",code:"AC"},
  {name:"Virgin Atlantic",code:"VS"},
  {name:"Qantas",code:"QF"},
  {name:"Cathay Pacific",code:"CX"},
  {name:"Japan Airlines",code:"JL"},
  {name:"South African Airways",code:"SA"},
  {name:"EgyptAir",code:"MS"},
  {name:"Brussels Airlines",code:"SN"},
  {name:"Austrian Airlines",code:"OS"},
  {name:"Finnair",code:"AY"},
  {name:"Iberia",code:"IB"},
  {name:"TAP Air Portugal",code:"TP"},
  {name:"Air India",code:"AI"},
  {name:"Malaysia Airlines",code:"MH"},
  {name:"Thai Airways",code:"TG"},
  {name:"Air Arabia",code:"G9"}
];

// ======================================================
// AIRCRAFT DIRECTORY
// Aircraft types are examples, not live flight assignments.
// ======================================================

const aircraftByAirline = {
  "Kenya Airways":["Boeing 787-8 Dreamliner","Boeing 737-800","Embraer E190"],
  "Emirates":["Airbus A380","Boeing 777-300ER","Airbus A350-900"],
  "Qatar Airways":["Airbus A350-1000","Airbus A350-900","Boeing 777-300ER","Boeing 787-9 Dreamliner","Airbus A380"],
  "Turkish Airlines":["Airbus A350-900","Airbus A330-300","Boeing 777-300ER","Boeing 787-9 Dreamliner"],
  "United Airlines":["Boeing 787 Dreamliner","Boeing 777","Boeing 737","Airbus A320"],
  "SWISS International Air Lines":["Airbus A330-300","Airbus A340-300","Airbus A350-900","Boeing 777-300ER"],
  "British Airways":["Airbus A380","Boeing 787-9 Dreamliner","Boeing 777-300ER","Airbus A350-1000"],
  "Lufthansa":["Airbus A380","Airbus A350-900","Boeing 747-8","Boeing 787-9 Dreamliner"],
  "Air France":["Airbus A350-900","Airbus A330-200","Boeing 777-300ER","Boeing 787-9 Dreamliner"],
  "KLM":["Boeing 777-300ER","Boeing 787-10 Dreamliner","Boeing 787-9 Dreamliner","Airbus A321neo"],
  "Delta Air Lines":["Airbus A350-900","Airbus A330-900neo","Boeing 767-300ER","Airbus A321"],
  "American Airlines":["Boeing 777-300ER","Boeing 787-9 Dreamliner","Airbus A321","Boeing 737-800"],
  "Singapore Airlines":["Airbus A380","Airbus A350-900","Boeing 777-300ER","Boeing 787-10"],
  "Ethiopian Airlines":["Airbus A350-900","Boeing 787-9 Dreamliner","Boeing 777-300ER","Boeing 737 MAX 8"],
  "Etihad Airways":["Airbus A380","Airbus A350-1000","Boeing 787-9 Dreamliner","Boeing 777-300ER"],
  "RwandAir":["Airbus A330-300","Airbus A330-200","Boeing 737-800","Boeing 737 MAX 8"],
  "Air Canada":["Boeing 787-9 Dreamliner","Airbus A330-300","Boeing 777-300ER","Airbus A220"],
  "Virgin Atlantic":["Airbus A350-1000","Airbus A330neo","Boeing 787-9 Dreamliner"],
  "Qantas":["Airbus A380","Airbus A330-300","Boeing 787-9 Dreamliner","Boeing 737-800"],
  "Cathay Pacific":["Airbus A350-1000","Airbus A350-900","Boeing 777-300ER","Airbus A330-300"],
  "Japan Airlines":["Airbus A350-1000","Airbus A350-900","Boeing 787-9 Dreamliner","Boeing 777-300ER"],
  "South African Airways":["Airbus A330-300","Airbus A340-600","Airbus A320"],
  "EgyptAir":["Boeing 787-9 Dreamliner","Airbus A330-300","Boeing 777-300ER","Airbus A320neo"],
  "Brussels Airlines":["Airbus A330-300","Airbus A320","Airbus A319"],
  "Austrian Airlines":["Boeing 787-9 Dreamliner","Boeing 777-200ER","Airbus A320"],
  "Finnair":["Airbus A350-900","Airbus A330-300","Airbus A321"],
  "Iberia":["Airbus A350-900","Airbus A330-300","Airbus A320neo"],
  "TAP Air Portugal":["Airbus A330neo","Airbus A321neo","Airbus A320neo"],
  "Air India":["Airbus A350-900","Boeing 787-8 Dreamliner","Boeing 777-300ER","Airbus A320neo"],
  "Malaysia Airlines":["Airbus A350-900","Airbus A330-300","Boeing 737-800"],
  "Thai Airways":["Airbus A350-900","Boeing 777-300ER","Boeing 787-9 Dreamliner","Airbus A320"],
  "Air Arabia":["Airbus A320","Airbus A321neo"]
};

function getAirlineOptionName(airlineName) {
  if (airlineName === "SWISS International Air Lines") return "SWISS";
  return airlineName;
}

// ======================================================
// AIRLINE CARDS
// ======================================================

function renderAirlines() {
  const airlineGrid = $("#airlineGrid");
  if (!airlineGrid) return;

  airlineGrid.innerHTML = airlines.map((airline, index) => `
    <article class="airline-card airline-card-animated"
      style="animation-delay:${Math.min(index * .035, .5)}s">

      <div class="airline-logo-wrap">
        <img
          class="airline-logo"
          src="https://images.kiwi.com/airlines/64/${airline.code}.png"
          alt="${airline.name} logo"
          loading="lazy"
          onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';"
        >
        <span class="airline-logo-fallback">${airline.code}</span>
      </div>

      <h3>${airline.name}</h3>
      <p>Choose ${airline.name} for your flight enquiry.</p>

      <button type="button" class="airline-select-button"
        data-airline="${airline.name}">
        Select Airline →
      </button>
    </article>
  `).join("");

  airlineGrid.querySelectorAll("[data-airline]").forEach(button => {
    button.addEventListener("click", () => {
      selectAirline(button.dataset.airline);
    });
  });
}

// ======================================================
// AIRCRAFT DISPLAY AND SEARCH
// ======================================================

function renderAircraft(airlineName) {
  const bookingHeading = $(".flight-booking-heading");
  if (!bookingHeading) return;

  let section = $("#aircraftSection");

  if (!section) {
    section = document.createElement("section");
    section.id = "aircraftSection";
    section.className = "aircraft-section";

    const selectedDisplay = $("#selectedAirlineDisplay");

    if (selectedDisplay) {
      selectedDisplay.insertAdjacentElement("afterend", section);
    } else {
      bookingHeading.appendChild(section);
    }
  }

  const aircraft = aircraftByAirline[airlineName] || [
    "Aircraft details available on request"
  ];

  section.innerHTML = `
    <h3>Available Aircraft — ${airlineName}</h3>
    <p>Search and select your preferred aircraft.</p>

    <input type="search" id="aircraftSearch"
      class="aircraft-search"
      placeholder="Search aircraft name..."
      aria-label="Search aircraft">

    <div class="aircraft-grid" id="aircraftGrid">
      ${aircraft.map((plane, index) => `
        <article class="aircraft-card ${index === 0 ? "selected" : ""}"
          data-aircraft="${plane}"
          tabindex="0"
          role="button"
          aria-pressed="${index === 0 ? "true" : "false"}">
          <strong>✈ ${plane}</strong>
          <span>${airlineName}</span>
        </article>
      `).join("")}
    </div>

    <input type="hidden" name="aircraft"
      id="selectedAircraft" value="${aircraft[0]}">
  `;

  section.querySelectorAll(".aircraft-card").forEach(card => {
    const chooseAircraft = () => {
      section.querySelectorAll(".aircraft-card").forEach(item => {
        item.classList.remove("selected");
        item.setAttribute("aria-pressed", "false");
      });

      card.classList.add("selected");
      card.setAttribute("aria-pressed", "true");

      if ($("#selectedAircraft")) {
        $("#selectedAircraft").value = card.dataset.aircraft;
      }
    };

    card.addEventListener("click", chooseAircraft);

    card.addEventListener("keydown", event => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        chooseAircraft();
      }
    });
  });

  $("#aircraftSearch")?.addEventListener("input", event => {
    const search = event.target.value.toLowerCase();

    section.querySelectorAll(".aircraft-card").forEach(card => {
      card.style.display = card.dataset.aircraft
        .toLowerCase()
        .includes(search) ? "" : "none";
    });
  });
}

// ======================================================
// SELECT AIRLINE — SEPARATE BOOKING PAGE
// ======================================================

function selectAirline(airlineName) {
  selectedAirlineName = airlineName;

  const select = $("#flightAirline");

  if (select) {
    const optionName = getAirlineOptionName(airlineName);

    const matchingOption = [...select.options].find(option =>
      option.value.trim().toLowerCase() === optionName.toLowerCase() ||
      option.textContent.trim().toLowerCase() === optionName.toLowerCase()
    );

    if (matchingOption) {
      select.value = matchingOption.value;
    } else {
      const otherOption = [...select.options].find(option =>
        option.value.trim().toLowerCase() === "other"
      );

      if (otherOption) select.value = otherOption.value;
    }
  }

  const display = $("#selectedAirlineDisplay");

  if (display) {
    display.innerHTML = `
      <div style="font-size:18px;">✈ ${airlineName}</div>
      <small style="font-weight:400;">Your selected airline</small>
    `;
  }

  renderAircraft(airlineName);

  const success = $("#flightBookingSuccess");
  if (success) {
    success.classList.remove("show");
    success.textContent = "";
  }

  openPage("airlineBookingPage");
  updateTripType();
  updateFlightFare();
}

function addFlightBackButton() {
  const heading = $(".flight-booking-heading");
  if (!heading || $("#flightBackButton")) return;

  const button = document.createElement("button");
  button.type = "button";
  button.id = "flightBackButton";
  button.className = "flight-back-button";
  button.textContent = "← Back to Airlines";

  button.addEventListener("click", () => openPage("flights"));

  heading.insertAdjacentElement("beforebegin", button);
}

addFlightBackButton();
renderAirlines();
// FLIGHT TRIP TYPE
// ======================================================

function updateTripType() {
  const selected = $('input[name="tripType"]:checked')?.value;
  const returnField = $("#returnDateField");
  const returnInput = $("#flightReturnDate");

  if (returnField && returnInput) {
    const roundTrip = selected === "Round trip";
    returnField.style.display = roundTrip ? "block" : "none";
    returnInput.required = roundTrip;
  }

  updateFlightFare();
}

$$('input[name="tripType"]').forEach(radio => {
  radio.addEventListener("change", updateTripType);
});

// ======================================================
// FLIGHT ROUTE-BASED ESTIMATED FARES
// These are estimates, not live airline prices.
// ======================================================

const flightBaseFares = {
  economy: 650,
  business: 1900,
  first: 4200
};

const childFareRate = .75;
const infantFareRate = .10;

function getFlightClassMultiplier() {
  const classValue = (
    $("#travelClass")?.value ||
    $("#flightClass")?.value ||
    "Economy"
  ).toLowerCase();

  if (classValue.includes("first")) return "first";
  if (classValue.includes("business")) return "business";

  return "economy";
}

function getRouteFieldValue(selectors) {
  for (const selector of selectors) {
    const element = $(selector);
    if (element?.value) return element.value.trim();
  }

  return "";
}

function getFlightRouteMultiplier() {
  const departure = getRouteFieldValue([
    "#flightFrom",
    "#departure",
    "#from",
    '[name="departure"]',
    '[name="from"]'
  ]).toLowerCase();

  const destination = getRouteFieldValue([
    "#flightTo",
    "#destination",
    "#to",
    '[name="destination"]',
    '[name="to"]'
  ]).toLowerCase();

  if (!departure || !destination) return 1;
  if (departure === destination) return 1;

  const routeText = `${departure} ${destination}`;

  const isKenya = /nairobi|mombasa|kisumu|eldoret|kenya|nakuru/.test(routeText);
  const isEastAfrica = /uganda|kampala|tanzania|dar es salaam|rwanda|kigali|ethiopia|addis/.test(routeText);
  const isAfrica = /south africa|johannesburg|cape town|nigeria|lagos|ghana|accra|egypt|cairo|morocco|casablanca/.test(routeText);
  const isMiddleEast = /dubai|abu dhabi|doha|qatar|saudi|riyadh|jeddah|oman|muscat|turkey|istanbul/.test(routeText);
  const isEurope = /london|united kingdom|uk|paris|france|germany|berlin|rome|italy|amsterdam|netherlands|switzerland|zurich|spain|madrid/.test(routeText);
  const isAsia = /india|mumbai|delhi|china|beijing|japan|tokyo|singapore|malaysia|thailand|hong kong/.test(routeText);
  const isAmerica = /usa|united states|new york|los angeles|canada|toronto|vancouver/.test(routeText);
  const isAustralia = /australia|sydney|melbourne|perth|new zealand/.test(routeText);

  if (isKenya) return 1;
  if (isEastAfrica) return 1.25;
  if (isAfrica) return 1.55;
  if (isMiddleEast) return 1.8;
  if (isEurope) return 2.3;
  if (isAsia) return 2.5;
  if (isAmerica) return 3.1;
  if (isAustralia) return 3.4;

  return 1.7;
}

function getPassengerCount(id, fallback = 0) {
  const input = document.getElementById(id);
  return input ? Math.max(0, Number(input.value) || 0) : fallback;
}

function formatUSD(amount) {
  return "$" + Number(amount).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
}

function updateFlightFare() {
  const adultInput = $("#adults");
  const childInput = $("#children");
  const infantInput = $("#infants");

  if (!adultInput || !childInput || !infantInput) return;

  const adults = getPassengerCount("adults", 1);
  const children = getPassengerCount("children");
  const infants = getPassengerCount("infants");

  const fareClass = getFlightClassMultiplier();
  const baseFare = flightBaseFares[fareClass];

  const tripType = $('input[name="tripType"]:checked')?.value;
  const tripMultiplier = tripType === "Round trip" ? 2 : 1;
  const routeMultiplier = getFlightRouteMultiplier();

  const routeFare = baseFare * routeMultiplier;

  const adultTotal = adults * routeFare * tripMultiplier;
  const childTotal = children * routeFare * childFareRate * tripMultiplier;
  const infantTotal = infants * routeFare * infantFareRate * tripMultiplier;

  const grandTotal = adultTotal + childTotal + infantTotal;

  if ($("#passengerTotal")) {
    $("#passengerTotal").textContent = adults + children + infants;
  }

  if ($("#flightTotal")) {
    $("#flightTotal").textContent = formatUSD(grandTotal);
  }
}

[
  "#flightFrom",
  "#flightTo",
  "#departure",
  "#destination",
  "#from",
  "#to",
  '[name="departure"]',
  '[name="destination"]',
  '[name="from"]',
  '[name="to"]'
].forEach(selector => {
  $(selector)?.addEventListener("change", updateFlightFare);
});

// ======================================================
// PASSENGER COUNTERS
// ======================================================

$$("[data-counter]").forEach(button => {
  button.addEventListener("click", () => {
    const input = document.getElementById(button.dataset.counter);
    if (!input) return;

    const change = Number(button.dataset.change);
    const minimum = Number(input.min || 0);
    const maximum = Number(input.max || 20);

    const next = Number(input.value || 0) + change;

    input.value = Math.max(minimum, Math.min(maximum, next));

    if (
      input.id === "adults" &&
      Number($("#infants")?.value || 0) > Number(input.value)
    ) {
      $("#infants").value = input.value;
    }

    updateFlightFare();
  });
});

["adults", "children", "infants"].forEach(id => {
  $("#" + id)?.addEventListener("input", updateFlightFare);
});

$("#travelClass")?.addEventListener("change", updateFlightFare);
$("#flightClass")?.addEventListener("change", updateFlightFare);

// ======================================================
// FLIGHT DATE VALIDATION
// ======================================================

const today = new Date().toISOString().split("T")[0];

[
  "#flightDepartureDate",
  "#flightReturnDate",
  "#homeCheckIn",
  "#homeCheckOut",
  "#sgrDate"
].forEach(selector => {
  $(selector)?.setAttribute("min", today);
});

$("#flightDepartureDate")?.addEventListener("change", event => {
  const returnDate = $("#flightReturnDate");

  if (returnDate) {
    returnDate.min = event.target.value;

    if (returnDate.value && returnDate.value < event.target.value) {
      returnDate.value = "";
    }
  }

  updateFlightFare();
});

// ======================================================
// FLIGHT BOOKING SUCCESS MESSAGE
// ======================================================

function createBookingSuccessMessage() {
  const form = $("#flightForm");
  if (!form || $("#flightBookingSuccess")) return;

  const message = document.createElement("div");
  message.id = "flightBookingSuccess";
  message.className = "booking-success-message";
  message.setAttribute("role", "status");
  message.setAttribute("aria-live", "polite");

  form.insertAdjacentElement("beforebegin", message);
}

createBookingSuccessMessage();

// ======================================================
// FLIGHT REQUEST SUBMISSION
// ======================================================

$("#flightForm")?.addEventListener("submit", event => {
  event.preventDefault();

  const form = event.currentTarget;
  const data = Object.fromEntries(new FormData(form).entries());

  const adults = Number(data.adults || 0);
  const children = Number(data.children || 0);
  const infants = Number(data.infants || 0);

  if (!selectedAirlineName) {
    showToast("Please select an airline first.");
    return;
  }

  if (
    data.tripType === "Round trip" &&
    data.returnDate <= data.departureDate
  ) {
    showToast("Return date must be after departure date.");
    return;
  }

  if (infants > adults) {
    showToast("The number of infants cannot exceed the number of adults.");
    return;
  }

  if (adults + children + infants < 1) {
    showToast("Please select at least one passenger.");
    return;
  }

  if (data.airline === "Other" || !data.airline) {
    data.airline = selectedAirlineName;
  }

  data.airline = selectedAirlineName;
  data.aircraft = $("#selectedAircraft")?.value || "To be confirmed";
  data.estimatedTotal = $("#flightTotal")?.textContent || "To be confirmed";

  console.log("Flight booking enquiry:", data);

  const success = $("#flightBookingSuccess");

  if (success) {
    success.innerHTML = `
      <strong>✓ Successful! Your flight booking request has been accepted.</strong>
      <p>
        Kindly wait. We will contact you to provide more details,
        including baggage size and allowance, flight availability,
        final ticket price and other travel information.
      </p>
      <p>
        <strong>Airline:</strong> ${data.airline}<br>
        <strong>Aircraft:</strong> ${data.aircraft}<br>
        <strong>Passenger:</strong> ${data.fullName}
      </p>
    `;

    success.classList.add("show");

    success.scrollIntoView({
      behavior: "smooth",
      block: "center"
    });
  }
});
// MADARAKA EXPRESS — SGR BOOKING
// ======================================================

const sgrTerminals = [
  "Nairobi Terminus",
  "Athi River",
  "Emali",
  "Kibwezi",
  "Mtito Andei",
  "Voi",
  "Miasenyi",
  "Mariakani",
  "Mombasa Terminus",
  "Suswa"
];

const sgrTimes = {
  "Inter-county": [
    {value:"08:00", label:"8:00 AM"},
    {value:"15:00", label:"3:00 PM"}
  ],
  "Express": [
    {value:"15:00", label:"3:00 PM"},
    {value:"22:00", label:"10:00 PM"}
  ],
  "Suswa train": [
    {value:"08:50", label:"8:50 AM"},
    {value:"16:05", label:"4:05 PM"}
  ]
};

function populateSGRTimes() {
  const trainType = $("#sgrTrainType");
  const timeSelect = $("#sgrTime");

  if (!trainType || !timeSelect) return;

  const selectedType = trainType.value || "Inter-county";
  const times = sgrTimes[selectedType] || sgrTimes["Inter-county"];

  timeSelect.innerHTML = times.map(time => `
    <option value="${time.value}">${time.label}</option>
  `).join("");
}

$("#sgrTrainType")?.addEventListener("change", populateSGRTimes);

function populateSGRTerminals() {
  const from = $("#sgrFrom");
  const to = $("#sgrTo");

  if (!from || !to) return;

  const options = sgrTerminals.map(terminal =>
    `<option value="${terminal}">${terminal}</option>`
  ).join("");

  from.innerHTML = `<option value="">Select departure terminal</option>${options}`;
  to.innerHTML = `<option value="">Select destination terminal</option>${options}`;
}

populateSGRTerminals();
populateSGRTimes();

// ======================================================
// SGR JOURNEY SEARCH
// ======================================================

$("#sgrForm")?.addEventListener("submit", event => {
  event.preventDefault();

  const trainType = $("#sgrTrainType")?.value;
  const from = $("#sgrFrom")?.value;
  const to = $("#sgrTo")?.value;
  const date = $("#sgrDate")?.value;
  const time = $("#sgrTime")?.value;

  if (!trainType || !from || !to || !date || !time) {
    showToast("Please complete all train journey details.");
    return;
  }

  if (from === to) {
    showToast("Departure and destination terminals cannot be the same.");
    return;
  }

  if (date < today) {
    showToast("Please select a future travel date.");
    return;
  }

  selectedSGRJourney = {
    trainType,
    from,
    to,
    date,
    time
  };

  const journeyDisplay = $("#sgrSelectedJourney");

  if (journeyDisplay) {
    journeyDisplay.innerHTML = `
      <h3>Selected Train Journey</h3>
      <p><strong>Train:</strong> ${trainType}</p>
      <p><strong>From:</strong> ${from}</p>
      <p><strong>To:</strong> ${to}</p>
      <p><strong>Date:</strong> ${date}</p>
      <p><strong>Departure:</strong> ${time}</p>
    `;
  }

  openPage("sgrPassengerPage");
  updateSGRFare();
});

// ======================================================
// SGR FARE CALCULATOR
// Booking charge is added ONCE to the entire booking.
// ======================================================

const SGR_BOOKING_CHARGE = 300;

function getSGRBaseFare() {
  if (!selectedSGRJourney) return 12;

  const route = `${selectedSGRJourney.from} ${selectedSGRJourney.to}`.toLowerCase();

  if (route.includes("suswa")) return 2;
  if (route.includes("mombasa")) return 12;
  if (route.includes("voi")) return 9;
  if (route.includes("nairobi") && route.includes("mombasa")) return 12;

  return 7;
}

function getSGRCoachMultiplier() {
  const selected = $('input[name="coachType"]:checked')?.value || "Economy";

  if (selected.toLowerCase().includes("business")) return 3;

  return 1;
}

function updateSGRFare() {
  if (!selectedSGRJourney) return;

  const adults = Math.max(1, Number($("#sgrAdults")?.value || 1));
  const children = Math.max(0, Number($("#sgrChildren")?.value || 0));

  const baseFare = getSGRBaseFare();
  const coachMultiplier = getSGRCoachMultiplier();

  const adultFare = baseFare * coachMultiplier;
  const childFare = baseFare * coachMultiplier;

  const adultTotal = adults * adultFare;
  const childTotal = children * childFare;

  const passengerTotal = adultTotal + childTotal;
  const grandTotal = passengerTotal + SGR_BOOKING_CHARGE;

  if ($("#sgrAdultFare")) {
    $("#sgrAdultFare").textContent = formatUSD(adultTotal);
  }

  if ($("#sgrChildFare")) {
    $("#sgrChildFare").textContent = formatUSD(childTotal);
  }

  if ($("#sgrCoachDisplay")) {
    $("#sgrCoachDisplay").textContent =
      $('input[name="coachType"]:checked')?.value || "Economy";
  }

  if ($("#sgrBookingCharge")) {
    $("#sgrBookingCharge").textContent =
      formatUSD(SGR_BOOKING_CHARGE);
  }

  if ($("#sgrGrandTotal")) {
    $("#sgrGrandTotal").textContent = formatUSD(grandTotal);
  }
}

$("#sgrAdults")?.addEventListener("input", updateSGRFare);
$("#sgrChildren")?.addEventListener("input", updateSGRFare);

$$('input[name="coachType"]').forEach(radio => {
  radio.addEventListener("change", updateSGRFare);
});

// ======================================================
// SGR PASSENGER BOOKING SUBMISSION
// ======================================================

$("#sgrPassengerForm")?.addEventListener("submit", event => {
  event.preventDefault();

  if (!selectedSGRJourney) {
    showToast("Please select your train journey first.");
    openPage("sgr");
    return;
  }

  const adults = Math.max(1, Number($("#sgrAdults")?.value || 1));
  const children = Math.max(0, Number($("#sgrChildren")?.value || 0));

  const coach = $('input[name="coachType"]:checked')?.value || "Economy";
  const total = $("#sgrGrandTotal")?.textContent || "$0.00";

  const data = {
    ...selectedSGRJourney,
    adults,
    children,
    coach,
    total
  };

  console.log("SGR booking enquiry:", data);

  const success = $("#sgrSuccessMessage");

  if (success) {
    success.textContent =
      "You will be contacted for payments and reciepts.";
    success.classList.remove("hidden");
    success.scrollIntoView({
      behavior: "smooth",
      block: "center"
    });
  } else {
    showToast("You will be contacted for payments and reciepts.");
  }
});

// ======================================================
// SHOPPING — COMING SOON
// Keep the HTML shopping bags and animation intact.
// ======================================================

function showShoppingComingSoon() {
  const shoppingPage = $("#shopping");
  if (!shoppingPage) return;

  const shoppingForm = $("#shoppingForm");

  if (shoppingForm) {
    shoppingForm.classList.add("hidden");
  }
}

showShoppingComingSoon();

// ======================================================
// CONTACT FORM
// ======================================================

$("#contactForm")?.addEventListener("submit", event => {
  event.preventDefault();

  const form = event.currentTarget;
  const data = Object.fromEntries(new FormData(form).entries());

  console.log("Contact enquiry:", data);

  showToast(
    "Your message is ready. Connect a website backend to receive customer messages."
  );

  form.reset();
});

// ======================================================
// GLOBAL SAFARIS AI CHAT ASSISTANT
// Enquiry dropdown opens the animated chat room.
// Connects to the secure Vercel endpoint: /api/chat.
// Never put your OpenAI API key in this public file.
// ======================================================

const AI_CHAT_ENDPOINT = "/api/chat";
const AI_CHAT_MAX_MESSAGE_LENGTH = 1000;
const AI_CHAT_HISTORY_LIMIT = 8;

const AI_CHAT_OFF_TOPIC_MESSAGE =
  "I’m the Global Safaris Assistant, so I can only help with Global Safaris services, including hotels, wildlife safaris, flights, SGR journeys and customer support. What would you like to know about your trip?";

const AI_CHAT_ERROR_MESSAGE =
  "The AI chat service is not connected right now. Please use the Contact section to reach Global Safaris.";

let aiChatHistory = [];
let aiChatIsSending = false;
let aiChatInitialized = false;

const aiChatTopics = {
  "Hotel Booking": "I need help with a hotel booking.",
  "Flight Booking": "I need help with booking a flight.",
  "Wildlife Safari": "I would like information about a wildlife safari.",
  "SGR Booking": "I need help with an SGR train booking.",
  "Tickets": "I need help with tickets.",
  "Shopping": "I have a question about shopping services.",
  "Payment Support": "I need help with a payment or payment-related question.",
  "General Question": "I have a general question about Global Safaris.",
  "Other": "I need help with another Global Safaris enquiry."
};

function getAIChatWindow() {
  return $("#aiChatMessages") || $("#aiChatWindow");
}

function isGlobalSafarisTopic(message) {
  const text = String(message || "").toLowerCase().trim();

  const greetings = [
    "hi", "hello", "hey", "good morning", "good afternoon",
    "good evening", "how are you", "thank you", "thanks",
    "bye", "goodbye"
  ];

  if (greetings.some(greeting =>
    text === greeting || text.startsWith(greeting + " ")
  )) return true;

  const topics = [
    "global safaris", "safari", "safaris", "wildlife", "animals",
    "maasai mara", "amboseli", "tsavo", "nakuru", "samburu",
    "ol pejeta", "hotel", "hotels", "accommodation", "resort",
    "lodge", "room", "booking", "book", "reservation", "travel",
    "trip", "holiday", "vacation", "tour", "tours", "flight",
    "flights", "airline", "airlines", "airport", "aircraft", "plane",
    "ticket", "tickets", "baggage", "luggage", "departure", "arrival",
    "destination", "passenger", "economy", "business class",
    "first class", "train", "sgr", "madaraka", "express", "nairobi",
    "mombasa", "kenya", "diani", "naivasha", "price", "prices",
    "cost", "quote", "payment", "paypal", "pay", "contact", "support",
    "customer service", "service", "services", "enquiry", "inquiry",
    "help", "website", "travel dates", "check in", "check-in",
    "check out", "check-out", "shopping", "problem", "question",
    "refund", "receipt", "cancel", "change booking"
  ];

  return topics.some(topic => text.includes(topic));
}

function createAIChatMessage(message, sender = "bot") {
  const chatWindow = getAIChatWindow();
  if (!chatWindow) return null;

  const row = document.createElement("div");
  row.className = `ai-chat-message ai-message-${sender}`;

  const avatar = document.createElement("div");
  avatar.className = "ai-chat-avatar";
  avatar.textContent = sender === "user" ? "You" : "GS";

  const bubble = document.createElement("div");
  bubble.className = "ai-chat-bubble";
  bubble.textContent = String(message);

  row.appendChild(avatar);
  row.appendChild(bubble);
  chatWindow.appendChild(row);
  chatWindow.scrollTop = chatWindow.scrollHeight;

  return row;
}

function showAIChatTyping() {
  const existingTyping = $("#aiChatTyping");
  if (existingTyping) {
    existingTyping.hidden = false;
    existingTyping.classList.add("show");
    const chatWindow = getAIChatWindow();
    if (chatWindow) chatWindow.scrollTop = chatWindow.scrollHeight;
    return existingTyping;
  }

  const chatWindow = getAIChatWindow();
  if (!chatWindow) return null;

  const typing = document.createElement("div");
  typing.className = "ai-chat-message ai-message-bot ai-chat-typing";
  typing.setAttribute("aria-label", "Global Safaris Assistant is typing");

  const avatar = document.createElement("div");
  avatar.className = "ai-chat-avatar";
  avatar.textContent = "GS";

  const bubble = document.createElement("div");
  bubble.className = "ai-chat-bubble";
  bubble.textContent = "Global Safaris Assistant is typing...";

  typing.append(avatar, bubble);
  chatWindow.appendChild(typing);
  chatWindow.scrollTop = chatWindow.scrollHeight;
  return typing;
}

function hideAIChatTyping(typingIndicator) {
  if (!typingIndicator) return;
  if (typingIndicator.id === "aiChatTyping") {
    typingIndicator.hidden = true;
    typingIndicator.classList.remove("show");
  } else {
    typingIndicator.remove();
  }
}

function setAIChatSendingState(sending) {
  aiChatIsSending = sending;

  const sendButton = $("#aiChatSend");
  const input = $("#aiChatInput");

  if (sendButton) {
    sendButton.disabled = sending;
    sendButton.textContent = sending ? "Sending..." : "Send";
  }

  if (input) input.disabled = sending;
}

function saveAIChatHistory(role, content) {
  aiChatHistory.push({ role, content });
  aiChatHistory = aiChatHistory.slice(-AI_CHAT_HISTORY_LIMIT);
}

function getAIChatReply(data) {
  if (typeof data === "string") return data;
  if (!data || typeof data !== "object") return "";

  return data.reply || data.answer || data.message || data.output || "";
}

function showAIEnquiryRoom(topic, details = "") {
  const enquiryScreen = $("#aiEnquiryScreen");
  const liveRoom = $("#aiLiveRoom");
  const topicLabel = $("#aiLiveTopic");
  const chatWindow = getAIChatWindow();

  if (!enquiryScreen || !liveRoom || !chatWindow) {
    showToast("The AI chat room could not be opened. Please refresh the page.");
    return;
  }

  const selectedTopic = String(topic || "General Question").trim();
  const initialMessage = aiChatTopics[selectedTopic] || aiChatTopics["Other"];
  const fullMessage = details.trim()
    ? `${initialMessage}\n\nMy details: ${details.trim()}`
    : initialMessage;

  enquiryScreen.hidden = true;
  enquiryScreen.classList.remove("ai-screen-active");
  liveRoom.hidden = false;
  liveRoom.classList.add("ai-room-entering");

  if (topicLabel) topicLabel.textContent = selectedTopic;

  // Start a fresh conversation whenever a new enquiry is submitted.
  chatWindow.replaceChildren();
  aiChatHistory = [];
  aiChatInitialized = true;

  createAIChatMessage(
    "Welcome to Global Safaris! I’m your travel assistant. I can help with your selected enquiry and other Global Safaris services. How can I help you?"
  );

  window.setTimeout(() => {
    liveRoom.classList.remove("ai-room-entering");
    $("#aiChatInput")?.focus();
  }, 450);

  sendAIChatMessage(fullMessage);
}

function returnToAIEnquiries() {
  const enquiryScreen = $("#aiEnquiryScreen");
  const liveRoom = $("#aiLiveRoom");

  if (!enquiryScreen || !liveRoom) return;

  liveRoom.classList.remove("ai-room-entering");
  liveRoom.hidden = true;
  enquiryScreen.hidden = false;
  enquiryScreen.classList.add("ai-screen-active");

  const details = $("#aiProblemDetails");
  if (details) details.value = "";

  const select = $("#aiProblemSelect");
  if (select) select.value = "";

  aiChatHistory = [];
  aiChatInitialized = false;
}

async function sendAIChatMessage(message) {
  const cleanMessage = String(message || "").trim();

  if (!cleanMessage || aiChatIsSending) return;

  if (cleanMessage.length > AI_CHAT_MAX_MESSAGE_LENGTH) {
    createAIChatMessage(
      `Please keep your message under ${AI_CHAT_MAX_MESSAGE_LENGTH} characters.`
    );
    return;
  }

  createAIChatMessage(cleanMessage, "user");

  const input = $("#aiChatInput");
  if (input) input.value = "";

  if (!isGlobalSafarisTopic(cleanMessage)) {
    createAIChatMessage(AI_CHAT_OFF_TOPIC_MESSAGE, "bot");
    return;
  }

  setAIChatSendingState(true);
  const typingIndicator = showAIChatTyping();

  // Include the latest user message in the request history.
  const requestHistory = [
    ...aiChatHistory,
    { role: "user", content: cleanMessage }
  ].slice(-AI_CHAT_HISTORY_LIMIT);

  try {
    const response = await fetch(AI_CHAT_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        message: cleanMessage,
        history: requestHistory
      })
    });

    if (!response.ok) {
      throw new Error(`Chat request failed: ${response.status}`);
    }

    const result = await response.json();
    const reply = getAIChatReply(result);

    if (typeof reply !== "string" || !reply.trim()) {
      throw new Error("The chat service returned an empty response.");
    }

    saveAIChatHistory("user", cleanMessage);
    saveAIChatHistory("assistant", reply.trim());

    hideAIChatTyping(typingIndicator);
    createAIChatMessage(reply.trim(), "bot");

  } catch (error) {
    console.error("Global Safaris AI chat error:", error);
    hideAIChatTyping(typingIndicator);
    createAIChatMessage(AI_CHAT_ERROR_MESSAGE, "bot");

  } finally {
    setAIChatSendingState(false);
    input?.focus();
  }
}

function initializeAIChat() {
  const enquiryForm = $("#aiEnquiryForm");
  const chatForm = $("#aiChatForm");
  const chatInput = $("#aiChatInput");
  const chatWindow = getAIChatWindow();

  // The dropdown enquiry form starts the animated chat room.
  if (enquiryForm) {
    enquiryForm.addEventListener("submit", event => {
      event.preventDefault();

      const topic = $("#aiProblemSelect")?.value || "";
      const details = $("#aiProblemDetails")?.value || "";

      if (!topic) {
        showToast("Please select a problem or question first.");
        $("#aiProblemSelect")?.focus();
        return;
      }

      showAIEnquiryRoom(topic, details);
    });
  }

  $("#aiBackToEnquiries")?.addEventListener("click", returnToAIEnquiries);

  // Support the existing chat markup as a fallback if the enquiry
  // dropdown screen has not yet been added to the HTML.
  if (!chatForm || !chatInput || !chatWindow) {
    console.info("Global Safaris AI Chat elements were not found.");
    return;
  }

  if (!$("#aiEnquiryForm") && !chatWindow.dataset.initialized) {
    chatWindow.dataset.initialized = "true";
    createAIChatMessage(
      "Welcome to Global Safaris! I’m your travel assistant. I can help you with hotels, wildlife safaris, flights, SGR journeys, bookings and customer support. How can I help you plan your journey?"
    );
  }

  chatForm.addEventListener("submit", event => {
    event.preventDefault();
    sendAIChatMessage(chatInput.value);
  });

  // Enter sends the message. Shift + Enter creates a new line.
  chatInput.addEventListener("keydown", event => {
    if (
      event.key === "Enter" &&
      !event.shiftKey &&
      !event.isComposing
    ) {
      event.preventDefault();
      chatForm.requestSubmit();
    }
  });

  // Preserve existing suggested prompts if they remain in the HTML.
  $$("[data-chat-prompt]").forEach(button => {
    button.addEventListener("click", () => {
      const prompt = button.dataset.chatPrompt?.trim();
      if (!prompt || aiChatIsSending) return;

      chatInput.value = prompt;
      chatForm.requestSubmit();
    });
  });
}

initializeAIChat();

// ======================================================
// FOOTER
// ======================================================

if ($("#year")) {
  $("#year").textContent = new Date().getFullYear();
}

// ======================================================
// INITIALIZE WEBSITE
// ======================================================

updateTripType();
updateFlightFare();
updateSGRFare();

console.log("Global Safaris website loaded successfully.");
console.log("Hotels available:", hotels.length);
console.log("Wildlife destinations available:", wildlifeDestinations.length);
console.log("Airlines available:", airlines.length);
console.log("Global Safaris AI Chat initialized.");