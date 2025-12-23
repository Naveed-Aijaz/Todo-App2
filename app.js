let MyArr = [];

function createTodo(e) {
    e.preventDefault();
    const input = document.getElementById("todo");

    MyArr.unshift(input.value);
    input.value = "";
    render();
}

function removeTodo(index) {
    MyArr.splice(index, 1);
    render();
}

function render() {
    const result = document.getElementById("result");
    result.innerHTML = "";

    MyArr.forEach((todo, index) => {
        result.innerHTML += `
            <li>
                <span>${todo}</span>
                <button onclick="removeTodo(${index})">Remove</button>
            </li>
        `;
    });
}
