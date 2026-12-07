issue_1773_return_undefined: {
    options = {
        defaults: true,
    }
    input: {
        async function* g() {
            return undefined;
        }
    }
    expect: {
        async function* g() {
            return void 0;
        }
    }
}

issue_1773_return_void_0: {
    options = {
        defaults: true,
    }
    input: {
        async function* g() {
            return void 0;
        }
    }
    expect: {
        async function* g() {
            return void 0;
        }
    }
}

issue_1773_if_return_void: {
    options = {
        defaults: true,
    }
    input: {
        async function* h(x) {
            if (x) return void 0;
            yield 1;
        }
    }
    expect: {
        async function* h(x) {
            if (x) return void 0;
            yield 1;
        }
    }
}

issue_1773_trailing_return_void: {
    options = {
        defaults: true,
    }
    input: {
        async function* i() {
            yield 1;
            return undefined;
        }
    }
    expect: {
        async function* i() {
            return void (yield 1);
        }
    }
}

issue_1773_sync_generator_still_stripped: {
    options = {
        defaults: true,
    }
    input: {
        function* s() {
            return undefined;
        }
    }
    expect: {
        function* s() {
        }
    }
}

issue_1773_plain_async_still_stripped: {
    options = {
        defaults: true,
    }
    input: {
        async function a() {
            return undefined;
        }
    }
    expect: {
        async function a() {
        }
    }
}
