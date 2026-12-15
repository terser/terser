big_int_positive: {
    input: {
        1000n
    }
    expect_exact: "1000n;"
}

big_int_negative: {
    input: {
        -15n
    }
    expect_exact: "-15n;"
}

big_int_hex: {
    input: {
        0x20n
        0xfabn
    }
    expect_exact: "0x20n;0xfabn;"
    no_mozilla_ast: true
}

regression_big_int_hex_lower_with_e: {
    input: {
        0xaefen;
    }
    expect_exact: "0xaefen;"
    no_mozilla_ast: true
}

big_int_binary: {
    input: {
        0b101n
    }
    expect_exact: "0b101n;"
    no_mozilla_ast: true
}

big_int_octal: {
    input: {
        0o7n
    }
    expect_exact: "0o7n;"
    no_mozilla_ast: true
}

big_int_no_e: {
    bad_input: `1e3n`
    expect_error: ({
        name: "SyntaxError",
        message: "Invalid or unexpected token"
    })
}

big_int_bad_digits_for_base: {
    bad_input: `0o9n`
    expect_error: ({
        name: "SyntaxError",
        message: "Invalid or unexpected token"
    })
}

big_int_math: {
    options = {
        defaults: true
    }
    input: {
        console.log({
            sum: 10n + 15n,
            sub: 1n - 3n,
            mul: 5n * 5n,
            div: 15n / 5n,
        });
    }
    expect_exact: "console.log({sum:25n,sub:-2n,mul:25n,div:3n});"
    expect_stdout: true
}

big_int_math_counter_examples: {
    node_version = ">= 12"
    options = {
        defaults: true
    }
    input: {
        console.log({
            mixing_types: 1 * 10n,
            bad_shift: 1n >>> 0n,
            bad_div: 1n / 0n,
            bad_mod: 1n % 0n,
        });
    }
    expect_exact: "console.log({mixing_types:1*10n,bad_shift:1n>>>0n,bad_div:1n/0n,bad_mod:1n%0n});"
    expect_stdout: true
}

big_int_slow_math_counter_examples: {
    node_version = ">= 12"
    options = {
        defaults: true
    }
    input: {
        console.log({
            slow: 999n ** 999n
        });
    }
    expect_exact: "console.log({slow:999n**999n});"
    expect_stdout: true
}

big_int_division_by_zero_statement: {
    node_version = ">= 12"
    options = {
        defaults: true
    }
    input: {
        0 / 0n;
    }
    expect_exact: "0/0n;"
    expect_stdout: true
}

big_int_mixed_types_statement: {
    node_version = ">= 12"
    options = {
        defaults: true
    }
    input: {
        0n / 1;
    }
    expect_exact: "0n/1;"
    expect_stdout: true
}

big_int_modulo_by_zero_statement: {
    node_version = ">= 12"
    options = {
        defaults: true
    }
    input: {
        1n % 0n;
    }
    expect_exact: "1n%0n;"
    expect_stdout: true
}

big_int_unsigned_shift_statement: {
    node_version = ">= 12"
    options = {
        defaults: true
    }
    input: {
        1n >>> 0n;
    }
    expect_exact: "1n>>>0n;"
    expect_stdout: true
}

big_int_negative_exponent_statement: {
    node_version = ">= 12"
    options = {
        defaults: true
    }
    input: {
        1n ** -1n;
    }
    expect_exact: "1n**-1n;"
    expect_stdout: true
}

big_int_pure_math_statement: {
    node_version = ">= 12"
    options = {
        defaults: true
    }
    input: {
        1n + 2n;
    }
    expect_exact: ""
}

big_int_operator_keeps_side_effect_operand: {
    node_version = ">= 12"
    options = {
        defaults: true
    }
    input: {
        console.log("PASS") / 0n;
    }
    expect_exact: 'console.log("PASS")/0n;'
    expect_stdout: true
}
