import assert from "assert";
import { parse } from "../../lib/parse.js";
import { _PURE, _INLINE, _NOINLINE, _KEY, _MANGLEPROP } from "../../lib/ast.js";
import { has_annotation } from "../../lib/utils/index.js";

describe("annotations", () => {
    describe("#__PURE__", function() {
        it("Should add a 'pure' annotation to the AST node", () => {
            const ast = parse("/*@__PURE__*/foo.bar.baz();impure()");
            const [{body: call}, {body: call2}] = ast.body;
            assert(has_annotation(call, _PURE));
            assert(!has_annotation(call2, _PURE));
        });

        it("Should not leak trailing annotations after a parenthesized sequence to the next statement", () => {
            const pure_ast = parse("((A(), B()) /*#__PURE__*/); run();");
            assert(!has_annotation(pure_ast.body[1].body, _PURE));

            const key_ast = parse('((A(), B()) /*#__KEY__*/); "keyName";');
            assert(!has_annotation(key_ast.body[1].body, _KEY));

            const prop_ast = parse("((A(), B()) /*#__MANGLE_PROP__*/); obj.foo;");
            assert(!has_annotation(prop_ast.body[1].body, _MANGLEPROP));

            const tpl_ast = parse("((A(), `x`) /*C1*/); run();");
            assert.deepStrictEqual(
                tpl_ast.body[0].body.end.comments_after.map(c => c.value),
                ["C1"]
            );
            assert.deepStrictEqual(tpl_ast.body[1].body.start.comments_before, []);

            const seq_ast = parse("A(), B(); run();");
            assert.strictEqual(seq_ast.body[0].body.end.value, ")");
            assert.strictEqual(seq_ast.body[0].body.end.pos, 7);
        });
    });
    describe("#__INLINE__", () => {
        it("Adds an annotation", () => {
            const ast = parse("/*@__INLINE__*/foo();");
            const [{body: call}] = ast.body;
            assert(has_annotation(call, _INLINE));
        });
    });
    describe("#__NOINLINE__", () => {
        it("Adds an annotation", () => {
            const ast = parse("/*@__NOINLINE__*/foo();");
            const [{body: call}] = ast.body;
            assert(has_annotation(call, _NOINLINE));
        });
    });
});
