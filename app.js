const books = [
  { title: "吾輩は猫である", author: "夏目漱石", finishedOn: "2026-11-02" },
  { title: "走れメロス", author: "太宰治", finishedOn: "2026-11-15" },
  { title: "銀河鉄道の夜", author: "宮沢賢治", finishedOn: "2026-12-01" },
];

const tbody = document.getElementById("books");
for (const book of books) {
  const row = document.createElement("tr");
  row.innerHTML = `<td>${book.title}</td><td>${book.author}</td><td>${book.finishedOn}</td>`;
  tbody.appendChild(row);
}

const count = document.createElement("p");
count.textContent = `読んだ本：${books.length}冊`;
document.body.appendChild(count);
