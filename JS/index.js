const user = {
  name: "Артём",
  age: 25,
  city: "Алматы",
  profession: "Frontend Developer",
};
const technologies = ["HTML", "CSS", "JavaScript", "React"];
const buttons = ["Сохранить", "Редактировать", "Удалить"];

// Задание 1

const h1 = document.querySelector("h1");

const profile = document.querySelector(".profile");

const items = document.querySelectorAll(".item");

const btn = document.querySelectorAll(".btn");

console.log(btn[1]);

console.log(items[3]);

h1.textContent = "Личный кабинет";
