const form = document.getElementById("noteForm");
const input = document.getElementById("noteInput");
const list = document.getElementById("notesList");


// Handle form submission
form.addEventListener("submit", function (e) {
    e.preventDefault();

    const note = input.value;

    if (note === "") {
        alert("Please enter a valid note");
        return;
    }

    let notes = localStorage.getItem("notes");

    if (notes === null) {
        notes = [];
    } else {
        notes = JSON.parse(notes);
    }

    notes.push(note);
    localStorage.setItem("notes", JSON.stringify(notes));

    input.value = "";
    displayNotes();
});

// Display notes
function displayNotes() {
    list.innerHTML = "";

    let notes = localStorage.getItem("notes");

    if (notes !== null) {
        notes = JSON.parse(notes);

        for (let i = 0; i < notes.length; i++) {
            const li = document.createElement("li");
            li.textContent = notes[i];
            list.appendChild(li);
        }
    }
}