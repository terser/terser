// Sloppy-mode function declarations in blocks (ECMA-262 B.3.2): the binding in
// the enclosing function is only assigned when the declaration is reached.

issue_1779_if_else: {
    options = {
        defaults: true,
    }
    input: {
        function setup(debug) {
            if (debug) {
                function log(msg) { return "[debug] " + msg; }
            } else {
                function log(msg) { return msg; }
            }
            return log("hi");
        }
        console.log(setup(true), setup(false));
    }
    expect_stdout: "[debug] hi hi"
}

issue_1779_if_else_passes: {
    options = {
        defaults: true,
        passes: 3,
        toplevel: true,
    }
    mangle = {}
    input: {
        function setup(debug) {
            if (debug) {
                function log(msg) { return "[debug] " + msg; }
            } else {
                function log(msg) { return msg; }
            }
            return log("hi");
        }
        console.log(setup(true), setup(false));
    }
    expect_stdout: "[debug] hi hi"
}

issue_1779_block_not_entered: {
    options = {
        defaults: true,
        passes: 2,
    }
    input: {
        function f(d) {
            if (d) {
                function log() { return 1; }
            }
            return typeof log == "function" ? log() : 0;
        }
        console.log(f(true), f(false));
    }
    expect_stdout: "1 0"
}

issue_1779_shadows_outer_declaration: {
    options = {
        defaults: true,
        passes: 2,
    }
    input: {
        function f(d) {
            function log() { return 0; }
            if (d) {
                function log() { return 1; }
            }
            return log();
        }
        console.log(f(true), f(false));
    }
    expect_stdout: "1 0"
}

issue_1779_assigned_before_block: {
    options = {
        defaults: true,
    }
    input: {
        function f(d) {
            log = null;
            if (d) {
                function log() { return 1; }
            }
            return typeof log;
        }
        console.log(f(true), f(false));
    }
    expect_stdout: "function object"
}

issue_1779_inlined_inside_block: {
    options = {
        defaults: true,
        toplevel: true,
    }
    input: {
        if (id(true)) {
            console.log(log());
            function log() { return "inside"; }
        }
    }
    expect: {
        if (id(!0)) {
            console.log("inside");
        }
    }
}

issue_1779_hoisted_call_through_reassigned_function: {
    options = {
        defaults: true,
    }
    input: {
        function f() {
            var first = indirection();
            var on = true;
            function indirection() { log_on(); }
            function log_on() { console.log(on); }
            if (id(false)) log_on = null;
        }
        f();
    }
    expect_stdout: "undefined"
}

issue_1779_read_before_block: {
    options = {
        defaults: true,
        passes: 2,
    }
    input: {
        function f(d) {
            var before = typeof log;
            if (d) {
                function log() { return 1; }
            }
            return before + " " + typeof log;
        }
        console.log(f(true), f(false));
    }
    expect_stdout: "undefined function undefined undefined"
}
