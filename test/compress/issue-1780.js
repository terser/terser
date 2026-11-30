string_concat_associativity: {
    input: {
        var x = 5;
        console.log("n=" + -x + 1);
        console.log("[" + (x | 0) + 0 + "]");
        console.log("flag:" + true + 1);
        console.log("a" + undefined + 1);
    }
    expect_stdout: [
        "n=-51",
        "[50]",
        "flag:true1",
        "aundefined1"
    ]
}

string_concat_associativity_nested: {
    input: {
        var x = 5;
        console.log(("a" + x + 1) + (2 + typeof x));
    }
    expect_stdout: "a512number"
}
