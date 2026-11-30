nullish_fold_call_position: {
    input: {
        var o = {
            f() { return this === o ? "direct" : "indirect"; },
            g: 1
        };
        console.log((null ?? o.f)());
        console.log(delete (null ?? o.g), "g" in o);
    }
    expect_stdout: [
        "indirect",
        "true true"
    ]
}

nullish_fold_tagged_template: {
    input: {
        var o = {
            f() { return this === o ? "direct" : "indirect"; }
        };
        console.log((null ?? o.f)`x`);
    }
    expect_stdout: "indirect"
}
