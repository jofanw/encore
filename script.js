/* Concert Selection */

// Source: MDN Window.localStorage: https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage
// I save the selected ticket so the memory page can show the right concert.
if (document.querySelector("#coldplay")) {

    document.querySelector("#coldplay").addEventListener("click", function() {
        localStorage.setItem("selectedConcert", "coldplay");
    });

    document.querySelector("#ed-sheeran").addEventListener("click", function() {
        localStorage.setItem("selectedConcert", "ed-sheeran");
    });

    document.querySelector("#twice").addEventListener("click", function() {
        localStorage.setItem("selectedConcert", "twice");
    });

    document.querySelector("#day6").addEventListener("click", function() {
        localStorage.setItem("selectedConcert", "day6");
    });

}

/* Concert Memory */

// Show the details and photos for the concert selected on the archive page.

if (document.querySelector("#memory-artist")) {

    let selectedConcert = localStorage.getItem("selectedConcert");

    if (selectedConcert === "ed-sheeran") {
        document.getElementById("memory-number").textContent = "CONCERT MEMORY / 002";
        document.getElementById("memory-artist").textContent = "Ed Sheeran";
        document.getElementById("memory-tour").textContent = "Mathematics Tour";
        document.getElementById("memory-date").textContent = "February 3, 2024";
        document.getElementById("memory-venue").textContent = "Kaohsiung National Stadium";

        document.getElementById("ticket-artist").textContent = "Ed Sheeran";
        document.getElementById("ticket-tour").textContent = "Mathematics Tour";
        document.getElementById("ticket-date").textContent = "February 3, 2024";
        document.getElementById("ticket-venue").textContent = "Kaohsiung National Stadium";
        document.getElementById("ticket-number").textContent = "002";
        document.getElementById("memory-ticket").style.backgroundColor = "#C87560";

        document.getElementById("favorite-song").textContent = "Photograph";
        document.getElementById("favorite-artist").textContent = "Ed Sheeran";
        document.getElementById("memory-note").textContent = "A night to remember.";

        document.getElementById("photo-1").src = "images/ed-sheeran-1.png";
        document.getElementById("photo-2").src = "images/ed-sheeran-2.png";
        document.getElementById("photo-3").src = "images/ed-sheeran-3.png";

        document.getElementById("photo-1").alt = "Ed Sheeran concert stage illuminated by purple lights";
        document.getElementById("photo-2").alt = "Ed Sheeran circular concert stage surrounded by a red-lit audience";
        document.getElementById("photo-3").alt = "Ed Sheeran concert with blue stage lights and glowing audience lights";   
    }
    

    if (selectedConcert === "twice") {
        document.getElementById("memory-number").textContent = "CONCERT MEMORY / 003";
        document.getElementById("memory-artist").textContent = "TWICE";
        document.getElementById("memory-tour").textContent = "THIS IS FOR World Tour";
        document.getElementById("memory-date").textContent = "March 20, 2026";
        document.getElementById("memory-venue").textContent = "Taipei Dome";

        document.getElementById("ticket-artist").textContent = "TWICE";
        document.getElementById("ticket-tour").textContent = "THIS IS FOR World Tour";
        document.getElementById("ticket-date").textContent = "March 20, 2026";
        document.getElementById("ticket-venue").textContent = "Taipei Dome";
        document.getElementById("ticket-number").textContent = "003";
        document.getElementById("memory-ticket").style.backgroundColor = "#C4B1D2";

        document.getElementById("favorite-song").textContent = "One Spark";
        document.getElementById("favorite-artist").textContent = "TWICE";
        document.getElementById("memory-note").textContent = "An unforgettable concert experience.";

        document.getElementById("photo-1").src = "images/twice-1.png";
        document.getElementById("photo-2").src = "images/twice-2.png";
        document.getElementById("photo-3").src = "images/twice-3.png";

        document.getElementById("photo-1").alt = "TWICE THIS IS FOR tour screen surrounded by blue audience lights";
        document.getElementById("photo-2").alt = "TWICE performing on stage under red and purple lights";
        document.getElementById("photo-3").alt = "TWICE members gathered on stage surrounded by glowing audience lights";
            }

    if (selectedConcert === "day6") {
        document.getElementById("memory-number").textContent = "CONCERT MEMORY / 004";
        document.getElementById("memory-artist").textContent = "DAY6";
        document.getElementById("memory-tour").textContent = "The DECADE";
        document.getElementById("memory-date").textContent = "March 7, 2026";
        document.getElementById("memory-venue").textContent = "NTSU Arena, Linkou";

        document.getElementById("ticket-artist").textContent = "DAY6";
        document.getElementById("ticket-tour").textContent = "The DECADE";
        document.getElementById("ticket-date").textContent = "March 7, 2026";
        document.getElementById("ticket-venue").textContent = "NTSU Arena, Linkou";
        document.getElementById("ticket-number").textContent = "004";
        document.getElementById("memory-ticket").style.backgroundColor = "#A6B599";

        document.getElementById("favorite-song").textContent = "You Were Beautiful";
        document.getElementById("favorite-artist").textContent = "DAY6";
        document.getElementById("memory-note").textContent = "A memorable night of live music.";

        document.getElementById("photo-1").src = "images/day6-1.png";
        document.getElementById("photo-2").src = "images/day6-2.png";
        document.getElementById("photo-3").src = "images/day6-3.png";

        document.getElementById("photo-1").alt = "DAY6 performing on stage with The DECADE tour backdrop";
        document.getElementById("photo-2").alt = "DAY6 performing with Time of Our Life displayed on the concert screen";
        document.getElementById("photo-3").alt = "DAY6 concert stage surrounded by blue lights and falling confetti";
    }

    // Source: MDN JSON.parse(): https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON/parse
    // I turn the saved ticket data back into an object for this page.
    if (selectedConcert === "new-ticket") {

    let newTicket = JSON.parse(localStorage.getItem("newTicket"));

    if (newTicket) {

        document.getElementById("memory-number").textContent = "CONCERT MEMORY / 005";
        document.getElementById("memory-artist").textContent = newTicket.artist;
        document.getElementById("memory-tour").textContent = newTicket.tour;
        document.getElementById("memory-date").textContent = newTicket.date;
        document.getElementById("memory-venue").textContent = newTicket.venue;

        document.getElementById("ticket-artist").textContent = newTicket.artist;
        document.getElementById("ticket-tour").textContent = newTicket.tour;
        document.getElementById("ticket-date").textContent = newTicket.date;
        document.getElementById("ticket-venue").textContent = newTicket.venue;
        document.getElementById("ticket-number").textContent = "005";

        // Source: MDN Element.className: https://developer.mozilla.org/en-US/docs/Web/API/Element/className
        // I replace the ticket classes to apply its selected color.
        document.getElementById("memory-ticket").className = "ticket " + newTicket.color;

        document.getElementById("favorite-song").textContent = newTicket.song;
        document.getElementById("favorite-artist").textContent = newTicket.artist;
        document.getElementById("memory-note").textContent = newTicket.memories;

        document.querySelector("#memory-gallery").style.display = "none";

        document.querySelector("#delete-ticket").className = "";

        // Source: MDN Storage.removeItem(): https://developer.mozilla.org/en-US/docs/Web/API/Storage/removeItem
        // Delete the saved ticket and return to the archive.
        document.querySelector("#delete-ticket").addEventListener("click", function() {
            localStorage.removeItem("newTicket");
            window.location.href = "index.html";
        });

    }
}

}

/* Ticket Studio - Live Preview */

// Update the preview as the user enters details or changes the ticket color.

if (document.querySelector("#ticket-form")) {

    document.querySelector("#artist").addEventListener("input", function() {
        document.getElementById("preview-artist").textContent =
            document.getElementById("artist").value;
    });

    document.querySelector("#tour").addEventListener("input", function() {
        document.getElementById("preview-tour").textContent =
            document.getElementById("tour").value;
    });

    document.querySelector("#date").addEventListener("input", function() {
        document.getElementById("preview-date").textContent =
            document.getElementById("date").value;
    });

    document.querySelector("#venue").addEventListener("input", function() {
        document.getElementById("preview-venue").textContent =
            document.getElementById("venue").value;
    });

    document.querySelector("#ticket-color").addEventListener("change", function() {
    document.getElementById("preview-ticket").className =
        "ticket " + document.getElementById("ticket-color").value;
    });
}

/* Save Ticket */

if (document.querySelector("#ticket-form")) {

    /*
    Sources:
    MDN Event.preventDefault(): https://developer.mozilla.org/en-US/docs/Web/API/Event/preventDefault
    MDN JSON.stringify(): https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON/stringify
    MDN Web Storage API: https://developer.mozilla.org/en-US/docs/Web/API/Web_Storage_API
    MDN Location.href: https://developer.mozilla.org/en-US/docs/Web/API/Location/href

    I save the form values as one ticket, then return to the archive.
    */
    document.getElementById("ticket-form").addEventListener("submit", function(event) {

        event.preventDefault();

        let newTicket = {
            artist: document.getElementById("artist").value,
            tour: document.getElementById("tour").value,
            date: document.getElementById("date").value,
            venue: document.getElementById("venue").value,
            song: document.getElementById("song").value,
            memories: document.getElementById("memories").value,
            color: document.getElementById("ticket-color").value
        };

        localStorage.setItem("newTicket", JSON.stringify(newTicket));

        window.location.href = "index.html";
    });
}

/* Display Saved Ticket */

// Fill in the saved ticket details and show the ticket on the archive page.

if (document.querySelector("#new-ticket")) {

    let savedTicket = JSON.parse(localStorage.getItem("newTicket"));

    if (savedTicket) {

        document.getElementById("new-artist").textContent = savedTicket.artist;
        document.getElementById("new-tour").textContent = savedTicket.tour;
        document.getElementById("new-date").textContent = savedTicket.date;
        document.getElementById("new-venue").textContent = savedTicket.venue;

        document.getElementById("new-ticket").className = "ticket " + savedTicket.color;

    }

}

/* Custom Ticket Selection */

if (document.querySelector("#new-ticket")) {

    document.querySelector("#new-ticket").addEventListener("click", function() {

        localStorage.setItem("selectedConcert", "new-ticket");

    });

}