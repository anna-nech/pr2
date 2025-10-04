const firstRow = "Slow and steady wins the race";
const secondRow = "You can say that again";

function countLetter(row, letter) {
  let count = 0;
  for (let i = 0; i < row.length; i++) {
    if (row.charAt(i).toLowerCase() === letter.toLowerCase()) {
      count++;
    }
  }
  return count;
}

function getRow(firstRow, secondRow, letter = "a") {
  const count1 = countLetter(firstRow, letter);
  const count2 = countLetter(secondRow, letter);

  if (count1 > count2) {
    return firstRow;
  } else if (count2 > count1) {
    return secondRow;
  } else {
    return "Кількість однакова";
  }
}

console.log(getRow(firstRow, secondRow));

document.getElementById("task1-btn").addEventListener("click", () => {
  const userFirst = prompt("Введіть перший рядок:");
  const userSecond = prompt("Введіть другий рядок:");
  const letter = prompt("Яку літеру потрібно порахувати?");
  const result = getRow(userFirst, userSecond, letter);
  alert("Результат: " + result);
});

function formattedPhone(phone) {
  phone = phone.replace(/\D/g, "");

  if (phone.length === 10 && phone.startsWith("0")) {
    phone = "38" + phone;
  } else if (phone.length === 11 && phone.startsWith("80")) {
    phone = "3" + phone;
  } else if (phone.length === 12 && phone.startsWith("380")) {
  } else {
    return "❌ Невірний формат номера";
  }

  if (phone.length !== 12) {
    return "❌ Невірний формат номера";
  }

  const code = phone.slice(2, 5);
  const part1 = phone.slice(5, 8);
  const part2 = phone.slice(8, 10);
  const part3 = phone.slice(10, 12);

  return `+38 (${code}) ${part1}-${part2}-${part3}`;
}

console.log(formattedPhone("+380664567890"));

document.getElementById("task2-btn").addEventListener("click", () => {
  const userPhone = prompt("Введіть номер телефону (наприклад 0671234567 або 80971234567):");
  const result = formattedPhone(userPhone);
  alert("Результат: " + result);
});
