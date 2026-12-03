export default function Checklist() {
  return `
    <section>
    <div class="todo-container">
      <div class="title">
          <h1>Checklist</h1>
          <p>2/5</p>
      </div>
      <progress  id="file" value="32" max="100"></progress>
      <div class="todo-add-btn">
          <input type="text" id="inputField" placeholder="Enter text">
          <button id="submitButton">+</button>
      </div>
      <div class="todo-items">
          <div class="todo-element">
            <div class="todo-content">
              <input type="checkbox" name="" id="">
              <p>Have new friends</p>
              <button>X</button>
            </div>
            <hr>
          </div>
          <div class="todo-element">
            <div class="todo-content">
              <input type="checkbox" name="" id="">
              <p>Have new friends</p>
              <button>X</button>
            </div>
            <hr>
          </div>
          <div class="todo-element">
            <div class="todo-content">
              <input type="checkbox" name="" id="">
              <p>Have new friends</p>
              <button>X</button>
            </div>
            <hr>
          </div>
          <div class="todo-element">
            <div class="todo-content">
              <input type="checkbox" name="" id="">
              <p>Have new friends</p>
              <button>X</button>
            </div>
            <hr>
          </div>
          <div class="todo-element">
            <div class="todo-content">
              <input type="checkbox" name="" id="">
              <p>Have new friends</p>
              <button>X</button>
            </div>
            <hr>
          </div>
      </div>
    </div>
    </section>
  `;
}
