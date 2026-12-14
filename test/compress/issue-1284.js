issue_1284_const_reassign: {
    options = {
        dead_code: true,
        side_effects: true,
        unused: true,
    }
    input: {
        try {
            const x = 0;
            x = x;
        } catch {
            console.log("caught");
        }
    }
    expect: {
        try {
            const x = 0;
            x = x;
        } catch {
            console.log("caught");
        }
    }
    expect_stdout: "caught"
}

issue_1284_const_reassign_value: {
    options = {
        dead_code: true,
        side_effects: true,
        unused: true,
    }
    input: {
        try {
            const x = 0;
            x = x;
            console.log("nope");
        } catch {
            console.log("caught");
        }
    }
    expect: {
        try {
            const x = 0;
            x = x;
            console.log("nope");
        } catch {
            console.log("caught");
        }
    }
    expect_stdout: "caught"
}

issue_1284_const_self_assign_expr: {
    options = {
        side_effects: true,
        unused: true,
    }
    input: {
        try {
            const x = 0;
            (x = x, console.log("nope"));
        } catch {
            console.log("caught");
        }
    }
    expect: {
        try {
            const x = 0;
            x = x, console.log("nope");
        } catch {
            console.log("caught");
        }
    }
    expect_stdout: "caught"
}

issue_1284_using_self_assign: {
    options = {
        side_effects: true,
        unused: true,
    }
    input: {
        {
            using x = null;
            x = x;
        }
    }
    expect: {
        {
            using x = null;
            x = x;
        }
    }
}
