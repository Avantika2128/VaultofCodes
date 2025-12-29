function updateResume() {
    document.getElementById("r-name").innerText =
        document.getElementById("name").value || "Your Name";

    document.getElementById("r-contact").innerText =
        document.getElementById("email").value + " | " +
        document.getElementById("phone").value;

    document.getElementById("r-summary").innerText =
        document.getElementById("summary").value;

    document.getElementById("r-skills").innerText =
        document.getElementById("skills").value;
}

function addEducation() { 
    let div = document.createElement("div");
    div.innerHTML = `<input type="text" placeholder="Education Detail" oninput="updateEducation()">`;
    document.getElementById("education-section").appendChild(div);
}

function updateEducation() {
    let list = document.getElementById("r-education");
    list.innerHTML = "";
    document.querySelectorAll("#education-section input").forEach(e => {
        let li = document.createElement("li");
        li.innerText = e.value;
        list.appendChild(li);
    });
}

function addExperience() {
    let div = document.createElement("div");
    div.innerHTML = `<input type="text" placeholder="Experience Detail" oninput="updateExperience()">`;
    document.getElementById("experience-section").appendChild(div);
}

function updateExperience() {
    let list = document.getElementById("r-experience");
    list.innerHTML = "";
    document.querySelectorAll("#experience-section input").forEach(e => {
        let li = document.createElement("li");
        li.innerText = e.value;
        list.appendChild(li);
    });
}

function clearForm() {
    document.querySelectorAll("input, textarea").forEach(e => e.value = "");
    document.getElementById("r-education").innerHTML = "";
    document.getElementById("r-experience").innerHTML = "";
    updateResume();
}