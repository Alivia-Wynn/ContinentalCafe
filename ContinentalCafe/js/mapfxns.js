//Sources:
// https://leafletjs.com/examples/quick-start/
//https://www.youtube.com/watch?v=INNVFfrbalU

// First we’ll initialize the map and set its view to our chosen geographical coordinates and a zoom level:

//map centered on atlanta
//var map = L.map('map').setView([33.75, -84.38], 13);

//map centered on chicago
var map = L.map('map').setView([41.910619, -87.675984], 10);

L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>'
}).addTo(map);


// markers, popups, and rating cards 

//Sarima
var sarimacafe = L.marker([41.910619, -87.675984],{title: "Sarmia Coffee"}).addTo(map)

sarimacafe.bindPopup("<img src= '../assets/images/cafeLogos/sarmia.png'> <h1><a href= 'https://sarimacafe.com/' target='_blank'>Sarima Cafe<a></h1>")

var sarimaCard = `
  <h2>Sarima Cafe</h2>

  <img src="../assets/images/drinks/lilac.jpeg" width="200">
  <p>
    <i class="bi bi-star-fill text-warning"></i>
    <i class="bi bi-star-fill text-warning"></i>
    <i class="bi bi-star-fill text-warning"></i>
    <i class="bi bi-star-half text-warning"></i>
    <i class="bi bi-star text-warning"></i> 
  </p>
  <p><strong>Drink:</strong> The Lilac Latte </p>
  <p><strong>Description:</strong> Ube | Coconut | Espresso </p>
  <p><strong>Review:</strong> I was worried that I wouldnt like this because od the coconut. When I asked the barista if it was coconut syrup, milk, or whatever, they didn't know. Thankfully it was a good drink!
  It wasnt very sweet, but it wasn't bitter. The ube flavor wasn't very strong, and by the time i finished, the drink just tasted like a boring not ube latte. Also...gave me the runs.</p>
  <p><a href="https://sarimacafe.com/" target="_blank">Visit Website</a></p>
`;

// On marker click, load card content
sarimacafe.on("click", function () {
    document.getElementById("rating-card").innerHTML = sarimaCard;
    this._map.setView(sarimacafe.getLatLng(), 16, { animate: true });

  });



//peets

  var peets = L.marker([42.046990, -87.679949],{title: "Peet's Coffee"}).addTo(map)

  peets.bindPopup("<img src= '../assets/images/cafeLogos/peets.png'> <h1><a href= 'https://www.peets.com/' target='_blank'>Peet's Coffee<a></h1>")

var peetsCard = `
  <h2>Peet's Coffee</h2>

  <img src="../assets/images/drinks/black-tie.jpeg" width="200">
  <p>
    <i class="bi bi-star-fill text-warning"></i>
    <i class="bi bi-star-fill text-warning"></i>
    <i class="bi bi-star-fill text-warning"></i>
    <i class="bi bi-star-fill text-warning"></i>
    <i class="bi bi-star-fill text-warning"></i> <!-- empty -->
  </p>
  <p><strong>Drink:</strong> The Black Tie </p>
  <p><strong>Description:</strong> Layered sweetened condensed milk, Cold Brew iced coffee, chicory infused simple syrup, and a float of half and half.  </p>
  <p><strong>Review:</strong> You've found my favorite drink! It's simple but perfect. Most people like to stir the condensed milk into the coffee before they drink, but I like to keep it separated. That way I can control how much coffee vs condensed milk I get. <br> *note: I usually get a large with extra condensed milk (for no extra charge) </p>
  <p><a href="https://sarimacafe.com/" target="_blank">Visit Website</a></p>
`;

// On marker click, load card content
peets.on("click", function () {
    document.getElementById("rating-card").innerHTML = peetsCard;
    this._map.setView(peets.getLatLng(), 16, { animate: true });

  });



//barcelona

var barce = L.marker([41.382267, 2.190906],{title: "Home Made"}).addTo(map)

peets.bindPopup("<img src= '../assets/images/cafeLogos/peets.png'> <h1><a href= 'https://www.peets.com/' target='_blank'>Peet's Coffee<a></h1>")

var cafecitoCard = `
<h2>Home Made</h2>

<img src="../assets/images/drinks/cafecito-min.jpg" width="200">
<p>
  <i class="bi bi-star-fill text-warning"></i>
  <i class="bi bi-star-fill text-warning"></i>
  <i class="bi bi-star-fill text-warning"></i>
  <i class="bi bi-star-half text-warning"></i>
  <i class="bi bi-star text-warning"></i> 
</p>
<p><strong>Drink:</strong> Cafecito </p>
<p><strong>Description:</strong> Coffee made in a mocha pot with a dash of Horchata de Chufa </p>
<p><strong>Review:</strong> I made this just about every day during my while I studied abroad. The Horchata added the perfect amount of sweetness!</p>
`;

// On marker click, load card content
barce.on("click", function () {
  document.getElementById("rating-card").innerHTML = cafecitoCard;
  this._map.setView(barce.getLatLng(), 16, { animate: true });
 
});




//lighthouse 

var lighthouse = L.marker([34.178516, -80.897443],{title: "Lighthouse Cafe"}).addTo(map)

lighthouse.bindPopup("<img src= '../assets/images/cafeLogos/lighthouse.jpg'> <h1><a href= 'https://www.instagram.com/lighthousecafecolumbia/'>Lighthouse Cafe<a></h1>")

var lighthouseCard = `
<h2>Lighthouse Cafe</h2>

<img src="../assets/images/drinks/lav-min.jpg" width="200">
<p>
  <i class="bi bi-star-fill text-warning"></i>
  <i class="bi bi-star-fill text-warning"></i>
  <i class="bi bi-star-fill text-warning"></i>
  <i class="bi bi-star-fill text-warning"></i>
  <i class="bi bi-star text-warning"></i> 
</p>
<p><strong>Drink:</strong> Lavender Latte </p>
<p><strong>Description:</strong> Lavender syrup | whole milk| esspresso | ice </p>
<p><strong>Review:</strong> Aah yes, the drink that started it all. This is the first lavendar latte I ever had. Smooth, sweet, and just a bit earthy. Ever since I've had this latte, I've been trying to remake it myself</p>
<p><a href="cafeLogos/lighthouse.png" target="_blank">Visit Website</a></p>
`;


// On marker click, load card content and zoom in on marker
lighthouse.on("click", function () {
  document.getElementById("rating-card").innerHTML = lighthouseCard;
  this._map.setView(lighthouse.getLatLng(), 16, { animate: true });
});


//lighthouse 

var lighthouse = L.marker([34.178516, -80.897443],{title: "Lighthouse Cafe"}).addTo(map)

lighthouse.bindPopup("<img src= '../assets/images/cafeLogos/lighthouse.jpg'> <h1><a href='https://www.instagram.com/lighthousecafecolumbia/' target='_blank'>Lighthouse Cafe<a></h1>")

var lighthouseCard = `
<h2>Lighthouse Cafe</h2>

<img src="../assets/images/drinks/lav-min.jpg" width="200">
<p>
  <i class="bi bi-star-fill text-warning"></i>
  <i class="bi bi-star-fill text-warning"></i>
  <i class="bi bi-star-fill text-warning"></i>
  <i class="bi bi-star-fill text-warning"></i>
  <i class="bi bi-star text-warning"></i> 
</p>
<p><strong>Drink:</strong> Lavender Latte </p>
<p><strong>Description:</strong> Lavender syrup | whole milk| esspresso | ice </p>
<p><strong>Review:</strong> Aah yes, the drink that started it all. This is the first lavendar latte I ever had. Smooth, sweet, and just a bit earthy. Ever since I've had this latte, I've been trying to remake it myself</p>
<p><a href="https://www.instagram.com/lighthousecafecolumbia/" target="_blank">Visit Website</a></p>
`;


// On marker click, load card content and zoom in on marker
lighthouse.on("click", function () {
  document.getElementById("rating-card").innerHTML = lighthouseCard;
  this._map.setView(lighthouse.getLatLng(), 16, { animate: true });
});


//paris baguette 

var pbag = L.marker([42.046698, -87.682188],{title: "Paris Baguette"}).addTo(map)

pbag.bindPopup("<img src= '../assets/images/cafeLogos/pb-min.jpg'  width='200'> <h1><a href='https://parisbaguette.com/'>Paris Baguette<a></h1>")

var pbagCard = `
<h2>Paris Baguette</h2>

<img src="../assets/images/drinks/dubai-min.jpeg" width="200">
<p>
  <i class="bi bi-star-fill text-warning"></i>
  <i class="bi bi-star-fill text-warning"></i>
  <i class="bi bi-star text-warning"></i>
  <i class="bi bi-star text-warning"></i>
  <i class="bi bi-star text-warning"></i> 
</p>
<p><strong>Drink:</strong> Dubai Chocolate Macchiato </p>
<p><strong>Description:</strong> iced pistachio-flavored latte topped with chocolate mousse soft cream, crunchy kataifi, chocolate sauce, and crushed pistachio.</p>
<p><strong>Review:</strong> I only got this because I have never had Dubai Chocolate anything. This was.... a lot, and yet it didn't taste like much more than coffee with a little bit of chocolate syrup. The kataifi added a nice crunch, but it was not fun to suck through the straw.  </p>
<p><a href="https://parisbaguette.com/" target="_blank">Visit Website</a></p>
`;
// On marker click, load card content and zoom in on marker
pbag.on("click", function () {
  document.getElementById("rating-card").innerHTML = pbagCard;
  this._map.setView(pbag.getLatLng(), 16, { animate: true });
})



//cafe coralie 

var coralie = L.marker([42.060928, -87.674232],{title: "Patisserie Coralie"}).addTo(map)

coralie.bindPopup("<img src= '../assets/images/cafeLogos/coralie-min.jpeg'  width='200'> <h1><a href= 'https://www.bestfrenchpastries.com/'><a>Patisserie Coralie</h1>")

var coralieCard = `<h2>Cafe Coralie</h2>

<img src="../assets/images/drinks/pepMocha.jpeg" width="200">
<p>
  <i class="bi bi-star-fill text-warning"></i>
  <i class="bi bi-star-fill text-warning"></i>
  <i class="bi bi-star-fill text-warning"></i>
  <i class="bi bi-star text-warning"></i>
  <i class="bi bi-star text-warning"></i> 
</p>
<p><strong>Drink:</strong> Pepermint Mocha </p>
<p><strong>Description:</strong> Pepermint syrup | chocolate sauce | whole milk | espresso | whipped cream  </p>
<p><strong>Review:</strong> For a pepermint mocha there could have been more mint flavor. It was average, but I don't love chocolte flavored coffee.</p>
<p><a href="https://www.bestfrenchpastries.com/" target="_blank">Visit Website</a></p>
`;


// On marker click, load card content and zoom in on marker
coralie.on("click", function () {
  document.getElementById("rating-card").innerHTML = coralieCard;
  this._map.setView(coralie.getLatLng(), 16, { animate: true });
})



//Drink Happy thoughts

var happy = L.marker([41.961880, -87.653038],{title: "Drink Happy Thoughts"}).addTo(map)

happy.bindPopup("<img src= '../assets/images/cafeLogos/happy.png'  width='200'> <h1><a href= 'https://www.instagram.com/accounts/login/?next=https%3A%2F%2Fwww.instagram.com%2Fdrink.happy.thoughts%2F%3Fhl%3Den&is_from_rle'><a>Drink Happy Thoughts</h1>")

var happyCard = `
<h2>Drink Happy Thoughts</h2>

<img src="../assets/images/drinks/theGrinch.jpeg" width="200">
<p>
  <i class="bi bi-star-fill text-warning"></i>
  <i class="bi bi-star-fill text-warning"></i>
  <i class="bi bi-star-half text-warning"></i>
  <i class="bi bi-star text-warning"></i>
  <i class="bi bi-star text-warning"></i> 
</p>
<p><strong>Drink:</strong> The Grinch </p>
<p><strong>Description:</strong> Pistachio latte </p>
<p><strong>Review:</strong> First of all, I was expecting something green. As you can see the drink isnt green. Pistachio adds a nutty flavor but nothing memorable.</p>
<p><a href="https://www.instagram.com/accounts/login/?next=https%3A%2F%2Fwww.instagram.com%2Fdrink.happy.thoughts%2F%3Fhl%3Den&is_from_rle" target="_blank">Visit Website</a></p>
`;


// On marker click, load card content and zoom in on marker
happy.on("click", function () {
  document.getElementById("rating-card").innerHTML = happyCard;
  this._map.setView(happy.getLatLng(), 16, { animate: true });
});



//Howard Dunkin

var Hdunkin = L.marker([42.018310, -87.672853],{title: "Dunkin Donuts"}).addTo(map)

Hdunkin.bindPopup("<img src= '../assets/images/cafeLogos/dd.jpg'  width='200'> <h1><a href= 'https://www.dunkindonuts.com/en'><a>Dunkin Donuts</h1>")

var HdunkinCard = `
<h2>Dunkin Donuts</h2>

<img src="../assets/images/drinks/lavaCake.jpeg" width="200">
<p>
  <i class="bi bi-star-fill text-warning"></i>
  <i class="bi bi-star-fill text-warning"></i>
  <i class="bi bi-star text-warning"></i>
  <i class="bi bi-star text-warning"></i>
  <i class="bi bi-star text-warning"></i> 
</p>
<p><strong>Drink:</strong> Lava Cake Iced Coffee </p>
<p><strong>Description:</strong> Large iced coffee | Sugar | cream | lava cake chocolate swirl</p>
<p><strong>Review:</strong> This was just an iced coffee with chocolate sauce. Disapointing. I wasn't expecting much from Dunkin, but this seems lazy</p>
<p><a href="https://www.dunkindonuts.com/en" target="_blank">Visit Website</a></p>
`;


// On marker click, load card content and zoom in on marker
Hdunkin.on("click", function () {
  document.getElementById("rating-card").innerHTML = HdunkinCard;
  this._map.setView(Hdunkin.getLatLng(), 16, { animate: true });
});


// N Western dunkin

var Ndunkin = L.marker([42.019255, -87.690482],{title: "Dunkin Donuts"}).addTo(map)

Ndunkin.bindPopup("<img src= '../assets/images/cafeLogos/dd.jpg'  width='200'> <h1><a href= 'https://www.dunkindonuts.com/en'><a>Dunkin Donuts</h1>")

var NdunkinCard = `
<h2>Dunkin Donuts</h2>

<img src="../assets/images/drinks/sabrina.jpeg" width="200">
<p>
  <i class="bi bi-star-fill text-warning"></i>
  <i class="bi bi-star-fill text-warning"></i>
  <i class="bi bi-star-fill text-warning"></i>
  <i class="bi bi-star text-warning"></i>
  <i class="bi bi-star text-warning"></i> 
</p>
<p><strong>Drink:</strong>  Sabrina's Brown Sugar Shakin' Espresso</p>
<p><strong>Description:</strong> espresso | brown sugar | oat milk </p>
<p><strong>Review:</strong> The brown sugar shaken espresso at St*rb*cks had me in a chokehold. This was a decent dupe. could have had more brown sugar flavor but it's dunkin.</p>
<p><a href="https://www.dunkindonuts.com/en" target="_blank">Visit Website</a></p>
`;


// On marker click, load card content and zoom in on marker
Ndunkin.on("click", function () {
  document.getElementById("rating-card").innerHTML = NdunkinCard;
  this._map.setView(Ndunkin.getLatLng(), 16, { animate: true });
});


//Hem 377
var hem = L.marker([49.2386936,-123.065199],{title: "Hem 377"}).addTo(map)

hem.bindPopup("<img src= '../assets/images/cafeLogos/hem.jpg'  width='200'> <h1><a href= 'https://www.instagram.com/accounts/login/?next=https%3A%2F%2Fwww.instagram.com%2Fhem377.ca%2F%3Fhl%3Den&is_from_rle'><a>Hem 377</h1>")

var hemCard = `
<h2>Hẻm 377</h2>

<img src="../assets/images/drinks/egg.png" width="200">
<p>
  <i class="bi bi-star-fill text-warning"></i>
  <i class="bi bi-star-fill text-warning"></i>
  <i class="bi bi-star-fill text-warning"></i>
  <i class="bi bi-star-fill text-warning"></i>
  <i class="bi bi-star-fill text-warning"></i> 
</p>
<p><strong>Drink:</strong> Egg Coffee (Cà phê trứng)</p>
<p><strong>Description:</strong> House special Viet drip coffee w/ creamy egg cream on top & cocoa powder </p>
<p><strong>Price:</strong> 6.75 Canadian Dollars </p>
<p><strong>Review:</strong>I was a little scared at first but this was so tasty. The egg cream added a perfect level of sweetness. Would buy again.</p>
<p><a href="https://www.instagram.com/accounts/login/?next=https%3A%2F%2Fwww.instagram.com%2Fhem377.ca%2F%3Fhl%3Den&is_from_rle" target="_blank">Visit Website</a></p>
`;


// On marker click, load card content and zoom in on marker
hem.on("click", function () {
  document.getElementById("rating-card").innerHTML =hemCard;
  this._map.setView(hem.getLatLng(), 16, { animate: true });
});


//search bar

var searchBar = L.control.pinSearch({
  position: 'topright',
  placeholder: 'Search...',
  buttonText: 'Search',
  onSearch: function(query) {
      console.log('Search query:', query);
      // Handle the search query here
  },
  searchBarWidth: '200px',
  searchBarHeight: '30px',
  maxSearchResults: 3
}).addTo(map);
