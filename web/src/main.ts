import { greet } from "./greet";

const form = document.querySelector<HTMLFormElement>("#greeter")!;
const greeting = document.querySelector<HTMLElement>("#greeting")!;

form.addEventListener("submit", (event) => {
  event.preventDefault();
  greeting.textContent = greet(String(new FormData(form).get("name")));
});
