---
title: fire stands on its own feet
tag: Inside
---
The plan from November is done: .NET is gone. The compiler and the VM are C, spark and ember are fire programs, and a C compiler is all you need to build everything.

- **forge and the VM in C.** Both are single programs and libraries at the same time (`libforge`, `libfirevm`). With `#import "script"`, a fire program compiles and runs other fire programs.
- **spark, written in fire.** The IDE is a native fire program now, with the debugger, the FXML designer and the circuit, pixel and Markdown editors. New are editors for block and mesh models.
- **ember, too.** The package manager moved to fire as well.

The language moved just as much. Old programs will need a few changes:

- **Stricter types.** `defined` values are never `undefined`, and that holds inside lists and type arguments too: a `List<byte>` is no `List<int>`. Members are only visible outside their class when they say `public`.
- **Checked arithmetic.** A number that does not fit its type is an `OverflowException`; `x$byte` cuts it on purpose.
- **Overriding says so.** `public override` names the access of the member it replaces.
- **New words.** `a ?? b` and `a ??= b`, `ref` parameters in lambda types, extensions for interfaces and arrays, conditions on type parameters.
- **New packages.** `regex`, `i18n` for translated programs, `script`, `units.electrical`.

And the old PCs are back in the test suite: DOS, BIOS and Windows 3.x programs are built and run again in DOSBox-X, QEMU and Wine.

Start with the [first steps](docs/start/first-steps.html), or look things up in the [language reference](docs/language/index.html). To build it yourself, see [Building fire](docs/start/building.html).
