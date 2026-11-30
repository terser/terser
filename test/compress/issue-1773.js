async_generator_return_undefined: {
    input: {
        async function* g() {
            return undefined;
        }
    }
    expect_exact: "async function*g(){return void 0}"
}

async_generator_return_void_condition: {
    input: {
        async function* g(x) {
            if (x) return void 0;
            yield 1;
        }
    }
    expect_exact: "async function*g(x){if(x)return void 0;yield 1}"
}

sync_function_still_drops_return_void: {
    input: {
        function f() {
            return void 0;
        }
    }
    expect_exact: "function f(){return}"
}
