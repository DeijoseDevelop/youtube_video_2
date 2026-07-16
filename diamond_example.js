import { signal, computed, effect } from "./main.js";

console.log("");
console.log("");
console.log("");
console.log("");
console.log("");
console.log("");


const a = signal(1);
const b = computed(() => a.value + 1);
const c = computed(() => a.value * 2);
const d = computed(() => b.value + c.value);

effect(() => console.log('D:', d.value));

a.value = 5;