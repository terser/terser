sequence_leading_comment_only_once: {
    beautify = {
      comments: true
    }
    input: {
        /*! head */ (a, b);
    }
    expect_exact: [
        "/*! head */a,b;",
    ]
}

sequence_leading_comments_only_once: {
    beautify = {
      comments: true
    }
    input: {
        /*! c1 */ /*! c2 */ (a, b);
    }
    expect_exact: [
        "/*! c1 */ /*! c2 */a,b;",
    ]
}

sequence_leading_comment_in_assign_only_once: {
    beautify = {
      comments: true
    }
    input: {
        x = /*! head */ (a(), b());
    }
    expect_exact: [
        "x=(/*! head */a(),b());",
    ]
}

sequence_leading_comment_in_return_only_once: {
    beautify = {
      comments: true
    }
    input: {
        function f() { return /*! head */ (a(), b()); }
    }
    expect_exact: [
        "function f(){/*! head */return a(),b()}",
    ]
}

print_every_comment_only_once: {
    beautify = {
      comments: true
    }
    input: {
        var foo = {};
        // this is a comment line
        (foo.bar = {}).test = 123;
        var foo2 = {};
        /* this is a block line */
        (foo2.bar = {}).test = 123;
    }
    expect_exact: [
        "var foo={};",
        "// this is a comment line",
        "(foo.bar={}).test=123;var foo2={};",
        "/* this is a block line */(foo2.bar={}).test=123;",
    ]
}

preserve_comments_by_default: {
    beautify = {
        comments: "some"
    }
    input: {
        var foo = {};
        /* @license */
        // @lic
        /**! foo */
        /*! foo */
        /* lost */
        /* @copyright …info… */
    }
    expect_exact: [
        "var foo={};",
        "/* @license */",
        "// @lic",
        "/**! foo */",
        "/*! foo */",
        "/* @copyright …info… */",
    ]
}

comment_moved_between_return_and_value: {
    beautify = {
        comments: "some"
    }
    input: {
        console.log(function (same_name) {
            /* @license Foo bar */
            function licensed(same_name) {
                return same_name.toUpperCase()
            }

            console.log("PASS")

            return licensed("PA") + "SS"
        }())
    }
    expect_stdout: [
        "PASS",
        "PASS"
    ]
}
