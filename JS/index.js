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

// Задание 2

h1.textContent = "Личный кабинет";

// Задание 3

const h2 = document.querySelector("h2");
h2.textContent = user.name;

const p = document.querySelectorAll("p");

const age = profile.querySelector(".age");
age.textContent = `Возраст: ${user.age} лет`;

const city = profile.querySelector(".city");
city.textContent = `Город: ${user.city}`;

const proff = profile.querySelector(".profession");
proff.textContent = `Профессия: ${user.profession}`;

// Задание 4

items.forEach((item, index) => {
  item.textContent = technologies[index];
});

// Задание 5
