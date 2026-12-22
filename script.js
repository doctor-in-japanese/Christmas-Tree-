const firebaseConfig = {
  apiKey: "AIzaSyDlsuvAOsJKnfJRguNIy7Gs90uSgf6t-0c",
  authDomain: "my-tree-a8bfb.firebaseapp.com",
  databaseURL: "https://my-tree-a8bfb-default-rtdb.firebaseio.com",
  projectId: "my-tree-a8bfb",
  storageBucket: "my-tree-a8bfb.firebasestorage.app",
  messagingSenderId: "696654333691",
  appId: "1:696654333691:web:4debbf74c33a54faea525e"
};

firebase.initializeApp(firebaseConfig);
const notebook = firebase.database().ref("gifts");

const tree = document.getElementById("tree");
const count = document.getElementById("count");
const hangButton = document.getElementById("hangButton");
const cancelButton = document.getElementById("cancelButton");
const hint = document.getElementById("hint");
const messageInput = document.getElementById("messageInput");
const writeBox = document.getElementById("writeBox");
const form = document.getElementById("form");
const nameInput = document.getElementById("nameInput");
const formCancel = document.getElementById("formCancel");
const readBox = document.getElementById("readBox");
const readGift = document.getElementById("readGift");
const readMessage = document.getElementById("readMessage");
const readName = document.getElementById("readName");
const closeButton = document.getElementById("closeButton");

let tapX = 0;
let tapY = 0;
let giftCount = 0;
let placing = false;

function showGift(gift){
    const image = document.createElement("img");
    image.src = gift.picture;
    image.className = "gift";
    image.style.left = gift.x +"%";
    image.style.top = gift.y + "%";

    image.addEventListener("click", function(){
        readGift.src = gift.picture;
        readMessage.textContent = gift.message;
        readName.textContent = "from " + gift.name;
        readBox.showModal();
    })

    tree.appendChild(image);

    giftCount = giftCount + 1;
    count.textContent = "gifts: " + giftCount;
}

notebook.on("child_added", function(snapshot){
    showGift(snapshot.val());
})

hangButton.addEventListener("click", function(){
    placing = true;
    tree.classList.add("placing");
    hint.hidden = false;
    hangButton.hidden = true;
    cancelButton.hidden = false;
});

function stopPlacing(){
    placing = false;
    tree.classList.remove("placing");
    hint.hidden = true;
    hangButton.hidden = false;
    cancelButton.hidden = true;
}

cancelButton.addEventListener("click", stopPlacing);

tree.addEventListener("click", function(event){
    if(!placing) return;

    const box = tree.getBoundingClientRect();
    tapX  = Math.round((event.clientX - box.left) / box.width * 100);
    tapY = Math.round((event.clientY - box.top) / box.height * 100);

    stopPlacing();
    writeBox.showModal();
})


form.addEventListener("submit", function (event) {
    event.preventDefault();
    const checked = form.querySelector("input[name='gift']:checked");
    if (!checked) {
        alert("Pick a gift first!");
        return;
    }

    notebook.push({
        name: nameInput.value.trim() || "Anonymous",
        message: messageInput.value.trim(),
        picture: checked.value,
        x: tapX,
        y: tapY
    }, function (error) {
        if (error) alert("Save failed: " + error.message);
    });

    nameInput.value = "";
    messageInput.value = "";
    writeBox.close();
});


formCancel.addEventListener("click", function() {
    writeBox.close();
});

closeButton.addEventListener("click", function(){
    readBox.close();
});

