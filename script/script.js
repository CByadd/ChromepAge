document.addEventListener('DOMContentLoaded', (event) => {
    loadShortcuts('itemcon1');
    loadShortcuts('itemcon3-1');

    var modal = document.getElementById("myModal");
    var addShortcutBtn = document.getElementById("addShortcutBtn");
    var toggleDeleteBtn = document.getElementById("toggleDeleteBtn");
    var span = document.getElementsByClassName("close")[0];

    addShortcutBtn.onclick = function() {
        modal.style.display = "block";
        // Set the target container to itemcon1
        document.getElementById('myModal').dataset.target = 'itemcon1';
    }

    // When the user clicks on <span> (x), close the modal
    span.onclick = function() {
        modal.style.display = "none";
    }

    // When the user clicks anywhere outside of the modal, close it
    window.onclick = function(event) {
        if (event.target == modal) {
            modal.style.display = "none";
        }
    }

    // Toggle delete mode
    toggleDeleteBtn.onclick = function() {
        document.getElementById('itemcon1').classList.toggle('delete-mode');
        document.getElementById('toggleDeleteBtn').classList.toggle('active');
    }

    // Add event listeners for the second section
    var addShortcutBtn1 = document.getElementById("addShortcutBtn1");
    var toggleDeleteBtn1 = document.getElementById("toggleDeleteBtn1");

    addShortcutBtn1.onclick = function() {
        modal.style.display = "block";
        // Set the target container to itemcon3-1
        document.getElementById('myModal').dataset.target = 'itemcon3-1';
    }

    toggleDeleteBtn1.onclick = function() {
        document.getElementById('itemcon3-1').classList.toggle('delete-mode');
        document.getElementById('toggleDeleteBtn1').classList.toggle('active');
    }
});

function addShortcut() {
    const nameInput = document.getElementById('nameInput').value;
    const urlInput = document.getElementById('urlInput').value;
    const iconInput = document.getElementById('iconInput').files[0];

    if (nameInput && urlInput && iconInput) {
        const reader = new FileReader();
        reader.onload = function(e) {
            const shortcut = {
                id: Date.now(),
                name: nameInput,
                url: urlInput,
                icon: e.target.result // Data URL of the uploaded image
            };

            const target = document.getElementById('myModal').dataset.target;
            saveShortcut(shortcut, target);
            displayShortcut(shortcut, target);

            // Close the modal
            document.getElementById("myModal").style.display = "none";

            // Clear the input fields
            document.getElementById('nameInput').value = '';
            document.getElementById('urlInput').value = '';
            document.getElementById('iconInput').value = '';
        };
        reader.readAsDataURL(iconInput);
    }
}

function displayShortcut(shortcut, targetId) {
    const container = document.getElementById(targetId);
    const div = document.createElement('div');
    div.className = 'shortcut';
    div.setAttribute('data-id', shortcut.id);
    div.innerHTML = `
        <a href="${shortcut.url}" target="_blank">
            <img src="${shortcut.icon}" onerror="this.src='default-favicon.ico'">
        </a>
        <span>${shortcut.name}</span>
        <button class="delete-btn" onclick="deleteShortcut(${shortcut.id}, '${targetId}')">&times;</button>
    `;
    container.appendChild(div);
}

function saveShortcut(shortcut, targetId) {
    let shortcuts = JSON.parse(localStorage.getItem(targetId)) || [];
    shortcuts.push(shortcut);
    localStorage.setItem(targetId, JSON.stringify(shortcuts));
}

function loadShortcuts(targetId) {
    let shortcuts = JSON.parse(localStorage.getItem(targetId)) || [];
    shortcuts.forEach(shortcut => displayShortcut(shortcut, targetId));
}

function deleteShortcut(id, targetId) {
    let shortcuts = JSON.parse(localStorage.getItem(targetId)) || [];
    shortcuts = shortcuts.filter(shortcut => shortcut.id !== id);
    localStorage.setItem(targetId, JSON.stringify(shortcuts));

    // Add the fade-out class to the shortcut
    const shortcut = document.querySelector(`.shortcut[data-id="${id}"]`);
    shortcut.classList.add('fade-out');

    // Remove the shortcut after the animation completes
    setTimeout(() => {
        shortcut.remove();
    }, 300);
}



// const con3 =document.getElementById('itemcon3-1');

// con3.onclick = function() {
//   document.getElementById('sectioncon3').classList.toggle('cactive');
// }


function starttime(){
    var date = new Date();
    var h = date.getHours();
    var m = date.getMinutes();
    var s = date.getSeconds();
    var session = "AM";

    if (h == 0){
        h = 12;
    }

    if (h > 12){
        h = h - 12;
        session = "PM";
    }

    h = (h < 10) ? "0" + h : h;
    m = (m < 10) ? "0" + m : m;
    s = (s < 10) ? "0" + s : s;

    document.getElementById("hours").innerText = h;
    document.getElementById("minutes").innerText = m;
    document.getElementById("seconds").innerText = s;
    document.getElementById("session").innerText = session;
    
    setTimeout(starttime, 1000);
}

starttime();

document.addEventListener("DOMContentLoaded", function() {
    const greetingElement = document.getElementById('greetings');
    const user = "Srini";
    const now = new Date();
    const hours = now.getHours();

    if (hours >= 0 && hours < 10) {
        greetingElement.innerText = 'Good Morning  , Srini';
    } else if (hours >= 10 && hours <= 15) {
        greetingElement.innerText = 'Good Afternoon , Srini';
    } else if (hours >= 16 && hours <= 19) {
        greetingElement.innerText = 'Good Evening , Srini';
    } else if (hours >= 20 && hours <= 24) {
        greetingElement.innerText = 'Good Night , Srini';
    }
    else{
        greetingElement.innerText = 'Whats the Plan, Srini'
    }
});


// document.addEventListener("DOMContentLoaded", function() {
//     const userElement = document.querySelector('.user');
//     const head = document.getElementById('greetings');
   

//     userElement.addEventListener("mouseover", function(){
//         head.classList.add("hovpad");
//     }, 5000);

//     userElement.addEventListener("mouseout", function(){
//         head.classList.remove("hovpad");
//     });
// });