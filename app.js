function yey(person) {
    let elem = document.createElement("H1");
    document.querySelector("#gang").appendChild(elem);
    elem.innerHTML = person;
    elem.classList.add("yey");
}