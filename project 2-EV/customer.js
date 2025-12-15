// Example data mimicking EV info shared by owners (usually fetched from your backend)
const evData = [
  {
    id: 1, owner: "Ajay", location: "Mumbai",
    type: "2wheeler", model: "Ola S1", battery: 80, range: 100,
    pickup: "Andheri Station", freeFrom: "2025-11-22T10:00", freeTo: "2025-11-22T16:00",
    image: "https://images.firstpost.com/wp-content/uploads/2021/03/ola-electric-scooter-revealed-ahead-of-launch.jpg"
  },
  {
    id: 2, owner: "Sana", location: "Mumbai",
    type: "4wheeler", model: "Tata Nexon EV", battery: 65, range: 200,
    pickup: "Bandra West", freeFrom: "2025-11-21T09:00", freeTo: "2025-11-21T18:00",
    image: "https://www.drivespark.com/car-image/640x480x100/car/33062921-tata_nexon_ev.jpg"
  },
  {
    id: 3, owner: "Rahul", location: "Pune",
    type: "2wheeler", model: "Ather 450X", battery: 90, range: 120,
    pickup: "Shivajinagar", freeFrom: "2025-11-23T08:00", freeTo: "2025-11-23T14:00",
    image: "https://news24online.com/wp-content/uploads/2023/07/New-Project-2023-07-16T192447.600.jpg"
  },
  {
    id: 4,
    owner: "Priya",
    location: "Delhi",
    type: "4wheeler",
    model: "MG ZS EV",
    battery: 75,
    range: 220,
    pickup: "Connaught Place",
    freeFrom: "2025-11-22T10:00",
    freeTo: "2025-11-22T16:00",
    image: "https://tse2.mm.bing.net/th/id/OIP.lZD7SA5YUoXoGrMuXUEWhAHaEh?rs=1&pid=ImgDetMain&o=7&rm=3"
  },
  {
    id: 5,
    owner: "Vikas",
    location: "Bangalore",
    type: "2wheeler",
    model: "Hero Electric Optima",
    battery: 85,
    range: 70,
    pickup: "Majestic Metro",
    freeFrom: "2025-11-23T09:00",
    freeTo: "2025-11-23T17:00",
    image: "https://imgd.aeplcdn.com/1056x594/n/cw/ec/49709/optima-left-front-three-quarter.jpeg?isig=0&q=80&q=80&wm=2"
  },
  {
    id: 6,
    owner: "Simran",
    location: "Chennai",
    type: "4wheeler",
    model: "Hyundai Kona Electric",
    battery: 60,
    range: 250,
    pickup: "T Nagar",
    freeFrom: "2025-11-21T07:30",
    freeTo: "2025-11-21T14:30",
    image: "https://static2.hotcarsimages.com/wordpress/wp-content/uploads/2020/09/Hyundai-Kona-Electric-3-Carscoops.jpg"
  },
  {
    id: 7,
    owner: "Arjun",
    location: "Hyderabad",
    type: "2wheeler",
    model: "Bajaj Chetak",
    battery: 88,
    range: 90,
    pickup: "Dilsukhnagar",
    freeFrom: "2025-11-22T15:00",
    freeTo: "2025-11-22T19:00",
    image: "https://tse3.mm.bing.net/th/id/OIP.6kcpR8pj83eW5pD4VR_8FwHaE8?rs=1&pid=ImgDetMain&o=7&rm=3"
  },
  {
    id: 8,
    owner: "Fatima",
    location: "Delhi",
    type: "2wheeler",
    model: "TVS iQube",
    battery: 80,
    range: 75,
    pickup: "Karol Bagh",
    freeFrom: "2025-11-21T10:30",
    freeTo: "2025-11-21T17:00",
    image: "https://imgcdn.oto.com/large/gallery/color/81/2966/tvs-iqube-s-color-384508.jpg"
  },
  {
    id: 9,
    owner: "Rohan",
    location: "Bangalore",
    type: "4wheeler",
    model: "Mercedes-Benz EQC",
    battery: 93,
    range: 300,
    pickup: "Electronic City",
    freeFrom: "2025-11-22T08:00",
    freeTo: "2025-11-22T20:00",
    image: "https://images.drive.com.au/driveau/image/upload/c_fill,f_auto,g_auto,h_1080,q_auto:eco,w_1920/v1/cms/uploads/llfpq2f7pkxts6kbskuu"
  },
  {
    id: 10,
    owner: "Shreya",
    location: "Pune",
    type: "2wheeler",
    model: "Revolt RV400",
    battery: 82,
    range: 110,
    pickup: "Kothrud",
    freeFrom: "2025-11-23T08:00",
    freeTo: "2025-11-23T13:00",
    image: "https://cdni.autocarindia.com/utils/imageresizer.ashx?n=https://cms.haymarketindia.net/model/uploads/modelimages/Revolt-RV-400-210120210926.jpg"
  },
  {
    id: 11,
    owner: "Dev",
    location: "Kolkata",
    type: "4wheeler",
    model: "Mahindra eVerito",
    battery: 60,
    range: 110,
    pickup: "Salt Lake",
    freeFrom: "2025-11-22T11:00",
    freeTo: "2025-11-22T17:00",
    image: "https://cdn1.acedms.com/uploads/category/mahindra/20171004070430000000-1798421800468305409.png"
  },
  {
    id: 12,
    owner: "Kiran",
    location: "Ahmedabad",
    type: "2wheeler",
    model: "Ampere Magnus",
    battery: 78,
    range: 80,
    pickup: "Paldi",
    freeFrom: "2025-11-23T07:30",
    freeTo: "2025-11-23T12:30",
    image: "https://images.hindustantimes.com/auto/img/2021/10/14/1600x900/Ampere_Electric_Magnus_EX_1634202826981_1634202836761.jpg"
  },
  {
    id: 13,
    owner: "Ritika",
    location: "Chandigarh",
    type: "4wheeler",
    model: "Kia EV6",
    battery: 95,
    range: 350,
    pickup: "Sector 17",
    freeFrom: "2025-11-22T14:00",
    freeTo: "2025-11-22T22:00",
    image: "https://carwow-uk-wp-3.imgix.net/New-Kia-EV6-front.png?auto=format&cs=tinysrgb&fit=crop&h=&ixlib=rb-1.1.0&q=60&w=1600"
  },
  {
    id: 14,
    owner: "Ishan",
    location: "Patna",
    type: "2wheeler",
    model: "PURE EV Etron Plus",
    battery: 85,
    range: 85,
    pickup: "Gandhi Maidan",
    freeFrom: "2025-11-23T09:00",
    freeTo: "2025-11-23T15:00",
    image: "https://5.imimg.com/data5/SELLER/Default/2021/1/NK/JZ/RA/31242522/etron--500x500.jpg"
  },
  {
    id: 15,
    owner: "Meera",
    location: "Surat",
    type: "4wheeler",
    model: "BYD Atto 3",
    battery: 97,
    range: 400,
    pickup: "Citylight",
    freeFrom: "2025-11-22T12:00",
    freeTo: "2025-11-22T18:00",
    image: "https://th.bing.com/th/id/R.464d22f6908da9118440b7659582759c?rik=s9ISOw01N4iXhw&riu=http%3a%2f%2fimages.topgear.com.ph%2ftopgear%2fimages%2f2024%2f12%2f17%2fbyd-atto-2-1-1734411132.webp&ehk=j0326kKCxXIVzRtC%2bu0PKXjPCpMSKt%2bS334eOLGbqeA%3d&risl=&pid=ImgRaw&r=0"
  }
];



// Elements references
const gallery = document.getElementById('evGallery');
const details = document.getElementById('detailsContent');
const bookBtn = document.getElementById('bookEV');
const bookingPopup = document.getElementById('bookingPopup');
const closePopupBtn = document.getElementById('closePopup');
let selectedEV = null;

// Function to render the EV gallery based on filter
function renderGallery(filterType='all') {
  gallery.innerHTML = '';
  let filtered = evData.filter(ev => filterType === 'all' || ev.type === filterType);
  if(filtered.length === 0) gallery.innerHTML = '<p>No EVs available in this category.</p>';
  filtered.forEach(ev => {
    let card = document.createElement('div');
    card.className = 'ev-card';
    card.innerHTML = `
      <img src="${ev.image}" alt="${ev.model}" />
      <strong>${ev.model}</strong><br/>
      Owner: ${ev.owner}<br/>
      Location: ${ev.location}
    `;
    card.onclick = () => showDetails(ev);
    gallery.appendChild(card);
  });
  clearDetails();
}

// Show details of selected EV
function showDetails(ev) {
  selectedEV = ev;
  details.innerHTML = `
    <p><strong>Owner:</strong> ${ev.owner}</p>
    <p><strong>Location:</strong> ${ev.location}</p>
    <p><strong>Type:</strong> ${ev.type === '2wheeler' ? '2 Wheeler' : '4 Wheeler'}</p>
    <p><strong>Model:</strong> ${ev.model}</p>
    <p><strong>Battery Level:</strong> ${ev.battery}%</p>
    <p><strong>Range Left:</strong> ${ev.range} km</p>
    <p><strong>Pickup Point:</strong> ${ev.pickup}</p>
    <p><strong>Available From:</strong> ${new Date(ev.freeFrom).toLocaleString()}</p>
    <p><strong>Available Until:</strong> ${new Date(ev.freeTo).toLocaleString()}</p>
  `;
  bookBtn.style.display = 'inline-block';
}

// Clear details section and hide book button
function clearDetails() {
  selectedEV = null;
  details.textContent = 'Select an EV to see details here.';
  bookBtn.style.display = 'none';
}

// Book button click handler
bookBtn.onclick = () => {
  if(selectedEV) {
    const popup = document.getElementById('bookingPopup');
    popup.style.display = 'flex';
  }
};

document.getElementById('closePopup').onclick = () => {
  document.getElementById('bookingPopup').style.display = 'none';
  clearDetails();
  renderGallery();
};


// Filter buttons handler
document.getElementById('filterButtons').addEventListener('click', function(e) {
  if(e.target.tagName === 'BUTTON') {
    let type = e.target.getAttribute('data-type');
    renderGallery(type);
  }
});

// Popup close button
closePopupBtn.onclick = () => {
  bookingPopup.style.display = 'none';
  clearDetails();
  renderGallery();
};

// Initial render showing all
renderGallery();
