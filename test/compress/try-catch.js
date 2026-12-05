catch_destructuring_with_sequence: {
    beautify = {
        ecma: 2015
    }
    input: {
        try {
            throw {};
        } catch ({xCover = (0, function() {})} ) {
        }
    }
    expect_exact: "try{throw{}}catch({xCover=(0,function(){})}){}"
}

broken_safari_catch_scope: {
    mangle = {
        safari10: true,
    }
    input: {
        "AAAAAAAA";
        "BBBBBBB";
        new class {
            f(x) {
                try {
                    throw {
                        m: "PASS"
                    };
                } catch ({m: s}) {
                    console.log(s);
                }
            }
        }().f();
    }
    expect: {
        "AAAAAAAA";
        "BBBBBBB";
        new class {
            f(A) {
                try {
                    throw {
                        m: "PASS"
                    };
                } catch ({m: B}) {
                    console.log(B);
                }
            }
        }().f();
    }
    expect_stdout: "PASS"
}

broken_safari_catch_scope_caveat: {
    // The `input` of this test reportedly fails on Safari 10+ despite
    // being valid ECMAScript.
    // The `expect`ed output of this test will also fail on Safari 10+
    // despite of the `safari10` `mangle` option being enabled.
    // This test just exists to prove that both forms will run correctly
    // on ES spec compliant engines such as V8.

    mangle = {
        safari10: true,
    }
    input: {
        "AAAAAAAA";
        "BBBBBBB";
        new class {
            f(x) {
                try {
                    throw {
                        m: "PASS"
                    };
                } catch ({m: x}) {
                    console.log(x);
                }
            }
        }().f();
    }
    expect: {
        "AAAAAAAA";
        "BBBBBBB";
        new class {
            f(A) {
                try {
                    throw {
                        m: "PASS"
                    };
                } catch ({m: A}) {
                    console.log(A);
                }
            }
        }().f();
    }
    expect_stdout: "PASS"
}

parameterless_catch: {
    input: {
        try {
            unknown();
        } catch {
            console.log("PASS");
        }
    }
    expect_exact: 'try{unknown()}catch{console.log("PASS")}'
    expect_stdout: "PASS"
}

parent_scope_of_catch_block_is_not_the_try_block: {
    mangle = {}
    input: {
        function test(foo, bar) {
            try {
                const bar = {};
                throw 'PASS'
            } catch (error) {
                return bar(error);
            }
        }
        console.log(test(null, x => x));
    }
    expect_stdout: "PASS"
}

issue_452: {
    options = {
        toplevel: true,
        unused: true
    }
    input: {
        try {
            const arr = ['PASS'];
            for (const x of arr) { console.log(x) }
        } catch(e) { }
    }
    expect_stdout: 'PASS'
}

issue_1795_compress: {
    options = {
        defaults: true,
    }
    input: {
        {
            let x = 1;
            try {
                throw 0;
            } catch ({ v = x }) {
                let x;
                console.log(v);
            }
        }
    }
    expect: {
        {
            let x = 1;
            try {
                throw 0;
            } catch ({ v: v = x }) {
                console.log(v);
            }
        }
    }
    expect_stdout: "1"
}

issue_1795_mangle: {
    mangle = {}
    input: {
        {
            let x = 1;
            try {
                throw 0;
            } catch ({ v = x }) {
                let x = 2;
                console.log(v, x);
            }
        }
    }
    expect: {
        {
            let t = 1;
            try {
                throw 0;
            } catch ({ v: l = t }) {
                let t = 2;
                console.log(l, t);
            }
        }
    }
    expect_stdout: "1 2"
}

issue_1795_computed_key: {
    options = {
        defaults: true,
    }
    mangle = {}
    input: {
        {
            let x = "a";
            try {
                throw { a: 42 };
            } catch ({ [x]: v }) {
                let x = "b";
                console.log(v, x);
            }
        }
    }
    expect_stdout: "42 b"
}

issue_1795_sibling_param_ref: {
    options = {
        defaults: true,
    }
    mangle = {}
    input: {
        {
            let a = 1;
            try {
                throw { a: 2 };
            } catch ({ a, b = a }) {
                let x = 3;
                console.log(a, b, x);
            }
        }
    }
    expect_stdout: "2 2 3"
}

issue_1795_unused_param_no_mangle_collision: {
    mangle = {}
    input: {
        try {
            throw {};
        } catch ({ v }) {
            let y = 1;
            console.log(y);
        }
    }
    expect_stdout: "1"
}

issue_1795_arrow_in_default: {
    options = {
        defaults: true,
    }
    mangle = {}
    input: {
        {
            let x = 7;
            try {
                throw {};
            } catch ({ f = () => x }) {
                let x = 9;
                console.log(f(), x);
            }
        }
    }
    expect_stdout: "7 9"
}

issue_1795_outer_var_body_let: {
    options = {
        defaults: true,
    }
    mangle = {}
    input: {
        function f() {
            var x = 1;
            try {
                throw {};
            } catch ({ v = x }) {
                let x = 2;
                console.log(v, x);
            }
        }
        f();
    }
    expect_stdout: "1 2"
}
