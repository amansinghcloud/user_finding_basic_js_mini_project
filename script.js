
let users = [
  {
    name: "amisha rathore",
    pic: "https://i.pinimg.com/736x/cd/9b/1c/cd9b1cf5b96e8300751f952488d6c002.jpg",
    bio: "silent chaos in a loud world 🌑🖤 | not for everyone"
  },
  {
    name: "amita mehta",
    pic: "https://i.pinimg.com/736x/1f/2f/85/1f2f856bf3a020ed8ee9ecb3306ae074.jpg",
    bio: "main character energy 🎬 | coffee > everything ☕✨"
  },
  {
    name: "isha oberoi",
    pic: "https://i.pinimg.com/736x/23/48/7e/23487ef1268cfe017047a0640318c0d0.jpg",
    bio: "walking through dreams 💭🖤 | late night thinker"
  },
  {
    name: "ojin oklawa",
    pic: "https://i.pinimg.com/736x/01/be/94/01be94b0b5bf03a50b5d6c4bfec78063.jpg",
    bio: "too glam to give a damn 💅 | filter free soul"
  },
  {
    name: "diya bansal",
    pic: "https://i.pinimg.com/736x/74/b0/67/74b067e6c5ece09d99f68c42c5f6754e.jpg",
    bio: "a little chaos, a lot of art 🎨✨ | just vibes"
  },
  {
    name: "tanay rawat",
    pic: "https://i.pinimg.com/736x/9b/78/b9/9b78b95425278ee37e88869b8c5fb2c6.jpg",
    bio: "don't text, just vibe 🪩 | soft heart, sharp mind"
  },
  {
    name: "mohit chhabra",
    pic: "https://i.pinimg.com/736x/22/8b/cf/228bcf5a0800f813cd1744d4ccbf01ea.jpg",
    bio: "aesthetic overload 📸🕊️ | living in lowercase"
  },
  {
    name: "riya sharma",
    pic: "https://i.pravatar.cc/400?img=47",
    bio: "sunshine mixed with a little madness ☀️🌸"
  },
  {
    name: "aarav malhotra",
    pic: "https://i.pravatar.cc/400?img=12",
    bio: "chasing sunsets and big dreams 🌅"
  },
  {
    name: "ananya kapoor",
    pic: "https://i.pravatar.cc/400?img=44",
    bio: "pretty little things & peaceful mornings 🌷"
  },
  {
    name: "kabir singh",
    pic: "https://i.pravatar.cc/400?img=13",
    bio: "less perfection, more authenticity 🖤"
  },
  {
    name: "mehak arora",
    pic: "https://i.pravatar.cc/400?img=49",
    bio: "creating my own kind of magic ✨"
  },
  {
    name: "vivaan khanna",
    pic: "https://i.pravatar.cc/400?img=14",
    bio: "music, mountains and midnight drives 🎧"
  },
  {
    name: "sanya verma",
    pic: "https://i.pravatar.cc/400?img=45",
    bio: "romanticizing every little moment 🦋"
  },
  {
    name: "reyansh gupta",
    pic: "https://i.pravatar.cc/400?img=15",
    bio: "building dreams one day at a time 🚀"
  }
];

let cards = document.querySelector(".cards");
let inp = document.querySelector(".inp");

function showUsers(arr) {
  cards.innerHTML = "";

  if (arr.length === 0) {
    cards.innerHTML = `<h2 class="no-result">No users found 😕</h2>`;
    return;
  }

  arr.forEach(function(user) {
    let card = document.createElement("div");
    card.classList.add("card");

    let img = document.createElement("img");
    img.src = user.pic;
    img.classList.add("bg-img");
    img.alt = user.name;
    img.loading = "lazy";

    let blurredLayer = document.createElement("div");
    blurredLayer.classList.add("blurred-layer");
    blurredLayer.style.backgroundImage = `url(${user.pic})`;

    let content = document.createElement("div");
    content.classList.add("content");

    let heading = document.createElement("h3");
    heading.textContent = user.name;

    let para = document.createElement("p");
    para.textContent = user.bio;

    let btn = document.createElement("button");
    btn.textContent = "View Profile";
    btn.classList.add("profile-btn");

    content.appendChild(heading);
    content.appendChild(para);
    content.appendChild(btn);

    card.appendChild(img);
    card.appendChild(blurredLayer);
    card.appendChild(content);

    cards.appendChild(card);
  });
}

showUsers(users);

inp.addEventListener("input", function() {
  let searchValue = inp.value.toLowerCase().trim();

  let newUsers = users.filter(function(user) {
    return user.name.toLowerCase().includes(searchValue);
  });

  showUsers(newUsers);
});
