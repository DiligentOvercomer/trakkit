
/**
 * Create and append a habit list item with a checkbox and label to the element with id "habitList".
 * Attaches a change listener that toggles a line-through style based on the checkbox state. (Uncomment if you want this feature)
 * No item is added if the provided name is falsy or just whitespace.
 *
 * @function createListItem
 * @param {string|null|undefined} name - Habit name used for the label text and element id.
 * @returns {void}
 */
function createListItem(name) {

  // check if name is truthy (not null, undefined, empty) or name is not just whitespace to avoid adding empty habits
  if (name && name.trim() !== '') {
    // create list item element
    const listItem = document.createElement('li');

    // create checkbox element
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.id = `habit-${name}`;

    // create label element for the habit name
    const label = document.createElement('label');
    label.htmlFor = `habit-${name}`;
    label.textContent = ` ${name}`;

    // append checkbox to list item
    listItem.appendChild(checkbox);

    // append label to list item
    listItem.appendChild(label);

    /* Uncomment this section if you want to add a line-through style when the checkbox is checked
    // add event listener to checkbox to toggle text decoration
    checkbox.addEventListener('change', function () {
      if (this.checked) {
        listItem.style.textDecoration = 'line-through';
      } else {
        listItem.style.textDecoration = 'none';
      }
    });
    */

    // append list item to the habit list
    document.getElementById('habitList').appendChild(listItem);
  }
}

// Event listener for the "Add Habit" button
document.getElementById('addHabitButton').addEventListener('click', function () {
  const habitName = prompt("Enter the name of the habit:");
  //addHabit(habitName);
  createListItem(habitName);
});


