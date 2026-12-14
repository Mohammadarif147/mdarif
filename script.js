const donorForm = document.getElementById("donorForm");
const donorList = document.getElementById("donorList");

let donors = JSON.parse(localStorage.getItem("donors")) || [];

function displayDonors() {
    donorList.innerHTML = "";

    if (donors.length === 0) {
        donorList.innerHTML = "<p>No donors registered yet.</p>";
        return;
    }

    donors.forEach((donor, index) => {
        const card = document.createElement("div");

        card.style.background = "#ffe6e6";
        card.style.padding = "15px";
        card.style.margin = "10px";
        card.style.borderRadius = "8px";

        card.innerHTML = `
            <h3>${donor.name}</h3>
            <p>Blood Group: ${donor.blood}</p>
            <p>Phone: ${donor.phone}</p>
            <p>Location: ${donor.address}</p>

            <button onclick="editDonor(${index})">
                Edit Donor
            </button>
        `;

        donorList.appendChild(card);
    });
}
function searchDonors() {
    const bloodGroup = document.getElementById("searchBlood").value;

    const filteredDonors = donors.filter(donor =>
        bloodGroup === "" || donor.blood === bloodGroup
    );

    donorList.innerHTML = "";

    if (filteredDonors.length === 0) {
        donorList.innerHTML = "<p>No donor found!</p>";
        return;
    }

    filteredDonors.forEach(donor => {
        donorList.innerHTML += `
            <div style="background:#ffe6e6; padding:15px; margin:10px; border-radius:8px;">
                <h3>${donor.name}</h3>
                <p>Blood Group: ${donor.blood}</p>
                <p>Phone: ${donor.phone}</p>
                <p>Location: ${donor.address}</p>
            </div>
        `;
    });
}
function showAdmin() {
    const adminList = document.getElementById("adminList");

    adminList.innerHTML = "";

    if (donors.length === 0) {
        adminList.innerHTML = "<p>No donors available!</p>";
        return;
    }

    donors.forEach((donor, index) => {
        adminList.innerHTML += `
            <div style="background:white; padding:15px; margin:10px; border-radius:8px;">
                <h3>${donor.name}</h3>
                <p>Blood Group: ${donor.blood}</p>
                <p>Phone: ${donor.phone}</p>
                <p>Location: ${donor.address}</p>
<button onclick="editDonor(${index})">
    Edit Donor
</button>
                <button onclick="deleteDonor(${index})">
                    Delete Donor
                </button>
            </div>
        `;
    });
}

function deleteDonor(index) {
    if (confirm("Are you sure you want to delete this donor?")) {
        donors.splice(index, 1);

        localStorage.setItem("donors", JSON.stringify(donors));

        displayDonors();
        showAdmin();

        alert("Donor Deleted Successfully!");
    }
}
document.getElementById("loginForm").addEventListener("submit", function(event) {
event.preventDefault();

const username = document.getElementById("username").value;
const password = document.getElementById("password").value;

if (username === "admin" && password === "12345") {

    document.getElementById("loginMessage").innerText =
        "Login Successful!";

    document.getElementById("admin").style.display = "block";

    document.getElementById("admin").scrollIntoView();

} else {
    document.getElementById("loginMessage").innerText =
        "Invalid Username or Password!";
}

});
function updateDashboard() {
    document.getElementById("totalDonors").innerText = donors.length;

    document.getElementById("aPositive").innerText =
        donors.filter(d => d.blood === "A+").length;

    document.getElementById("bPositive").innerText =
        donors.filter(d => d.blood === "B+").length;

    document.getElementById("abPositive").innerText =
        donors.filter(d => d.blood === "AB+").length;

    document.getElementById("oPositive").innerText =
        donors.filter(d => d.blood === "O+").length;
}

updateDashboard();
function logoutAdmin() {
    document.getElementById("admin").style.display = "none";

    document.getElementById("loginMessage").innerText =
        "You have logged out successfully!";

    document.getElementById("login").scrollIntoView();

    alert("Admin Logged Out Successfully!");
}
function editDonor(index) {
    const donor = donors[index];

    const newName = prompt("Enter new name:", donor.name);
    if (newName === null) return;

    const newPhone = prompt("Enter new phone:", donor.phone);
    if (newPhone === null) return;

    const newBlood = prompt("Enter new blood group:", donor.blood);
    if (newBlood === null) return;

    const newAddress = prompt("Enter new address:", donor.address);
    if (newAddress === null) return;

    donor.name = newName;
    donor.phone = newPhone;
    donor.blood = newBlood;
    donor.address = newAddress;

    localStorage.setItem("donors", JSON.stringify(donors));

    displayDonors();

    alert("Donor Updated Successfully!");
}
donorForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value;
    const phone = document.getElementById("phone").value;
    const blood = document.getElementById("blood").value;
    const address = document.getElementById("address").value;

    const newDonor = {
        name: name,
        phone: phone,
        blood: blood,
        address: address
    };

    donors.push(newDonor);

    localStorage.setItem("donors", JSON.stringify(donors));

    displayDonors();
    updateDashboard();

    donorForm.reset();

    alert("Registration Successful!");
});
alert("JavaScript is Working!");