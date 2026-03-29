document.addEventListener("DOMContentLoaded", () => {

    const input = document.getElementById("medicineInput");

    // ENTER KEY
    if (input) {
        input.addEventListener("keypress", function (event) {
            if (event.key === "Enter") {
                checkSideEffect();
            }
        });
    }

    // AUTO SUGGESTIONS
    const medicines = ["paracetamol","ibuprofen","aspirin","cetirizine","amoxicillin"];

    input.addEventListener("input", function() {
        let value = this.value.toLowerCase();
        let list = document.getElementById("suggestions");

        list.innerHTML = "";

        if(value === "") return;

        medicines.forEach(med => {
            if(med.includes(value)){
                let li = document.createElement("li");
                li.innerText = med;

                li.onclick = () => {
                    input.value = med;
                    list.innerHTML = "";
                };

                list.appendChild(li);
            }
        });
    });

});

// 🔍 SEARCH FUNCTION
function checkSideEffect() {

    let medicine = document.getElementById("medicineInput").value.trim();

    if (medicine === "") {
        alert("⚠️ Please enter a medicine name");
        return;
    }

    medicine = medicine.toLowerCase();

    // 💾 SAVE SEARCH
    fetch("http://localhost:3000/save-search", {
        method: "POST",
        headers: {"Content-Type":"application/json"},
        body: JSON.stringify({ name: medicine })
    });

    // REDIRECT
    window.location.href = `details.html?name=${medicine}`;
}

// 🚪 LOGOUT
function logout(){
    localStorage.removeItem("user");
    window.location.href = "login.html";
}