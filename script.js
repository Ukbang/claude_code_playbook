const name = "방승욱";
const hobby = "음악";

const greetings = [
  `안녕하세요! 저는 ${name}입니다.`,
  `${hobby}을 좋아하는 ${name}입니다!`,
  `반갑습니다, ${name}입니다.`,
];

let index = 0;

document.getElementById("greet-btn").addEventListener("click", () => {
  const message = document.getElementById("message");
  message.textContent = greetings[index % greetings.length];
  index++;
});
