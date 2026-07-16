let activeEffect = null;

export const signal = (initialValue) => {
    let value = initialValue;
    const deps = new Set();

    return {
        get value() {
            if (activeEffect) deps.add(activeEffect);
            return value;
        },
        set value(newValue) {
            value = newValue;
            deps.forEach(fn => fn());
        },
        get deps() {
            return deps;
        }
    }
};


const count = signal(0);

console.log("Count: ", count.value);

count.value = 1;

console.log("Count: ", count.value);

export const effect = (fn) => {
    activeEffect = fn;
    fn();
    activeEffect = null;
}

effect(() => {
    console.log("Effect: ", count.value);
});

count.value = 2;

effect(() => {
    console.log("Effect 2: ", count.value);
});

console.log("Count deps:", count.deps);

count.value = 3;

export const computed = (fn) => {
    const result = signal(fn());
    effect(() => (result.value = fn()));
    return result;
}

const double = computed(() => {
    return count.value * 2;
});

console.log("DOUBLED: ", double.value);

count.value += 5;

console.log("DOUBLED: ", double.value);