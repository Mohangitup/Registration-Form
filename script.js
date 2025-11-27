function registerUser() {
    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let phone = document.getElementById("phone").value.trim();
    let address = document.getElementById("address").value.trim();

    if (name === "" || email === "" || phone === "" || address === "") {
        alert("Please fill all fields!");
        return;
    }

    let table = document.getElementById("userTable");

    let newRow = `
        <tr>
            <td>${name}</td>
            <td>${email}</td>
            <td>${phone}</td>
            <td>${address}</td>
            <td>
                <button class="update-btn" onclick="editUser(this)">Update</button>
                <button class="delete-btn" onclick="deleteUser(this)">Delete</button>
            </td>
        </tr>
    `;

    table.innerHTML += newRow;

    document.getElementById("name").value = "";
    document.getElementById("email").value = "";
    document.getElementById("phone").value = "";
    document.getElementById("address").value = "";
}

function deleteUser(button) {
    button.parentElement.parentElement.remove();
}

function editUser(button) {
    let row = button.parentElement.parentElement;

    let name = prompt("Enter new name:", row.children[0].innerText);
    let email = prompt("Enter new email:", row.children[1].innerText);
    let phone = prompt("Enter new phone:", row.children[2].innerText);
    let address = prompt("Enter new address:", row.children[3].innerText);

    if (name && email && phone && address) {
        row.children[0].innerText = name;
        row.children[1].innerText = email;
        row.children[2].innerText = phone;
        row.children[3].innerText = address;
    }
}