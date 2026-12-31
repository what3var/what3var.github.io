// Everything content-related lives here, so the structure of the site
// can be changed without touching the templates.

export const site = {
  name: "fire",
  tagline: "A scripting and programming language with its very own character.",
  repo: "what3var/fire",
  repoUrl: "https://github.com/what3var/fire",
  url: "", // set to the final domain once known, e.g. "https://fire-lang.dev"
  author: "David Müller",
  license: "MIT",
  bugUrl: "https://github.com/what3var/fire/issues/new",
};

export const nav = [
  { label: "Explore", href: "explore.html" },
  { label: "News", href: "news.html" },
  { label: "Docs", href: "docs/index.html" },
  { label: "Download", href: "download.html" },
];

// how many news entries the home page shows (all of them are on news.html)
export const newsOnHome = 3;

// The four parts of the toolchain, shown on the explore page.
export const toolchain = [
  { name: "fire", role: "the language", text: "C#-like syntax with its own ideas: units, ownership, actors, probes. The VM that runs it is a small C program." },
  { name: "forge", role: "the compiler", text: "Bytecode for the VM, or C for native binaries. It drives gcc, clang, MSVC, Open Watcom and ESP-IDF, so you don't have to." },
  { name: "spark", role: "the IDE", text: "A small VS-style editor with debugger and designers, written in fire and built by forge. Install, open, F5." },
  { name: "ember", role: "the package manager", text: "Source-only packages, built all at once. No precompiled blobs. The online source isn't up yet; local ones work." },
];

// The pitch on the explore page: what stands between you and your idea, and what fire does about it.
export const pitch = {
  eyebrow: "Why fire",
  title: "Your ideas deserve better than {setup}.",
  text: "Who feels creative after spending most of the day getting around walls we built ourselves? A few of them, and what fire does about them:",
};

export const whyFire = [
  {
    icon: "native",
    problem: "“Cross-platform”, they said.",
    title: "One language, all the way down",
    text: "Elsewhere the UI is a second framework, the IDE is bring-your-own, and a 200 MHz board with 64 MB of RAM is a blog post you read. fire brings its own UI and its own IDE, and the same code runs on Windows 11 and in DOS.",
  },
  {
    icon: "chip",
    problem: "The fifth toolchain.",
    title: "One compiler driver for every chip",
    text: "A new architecture, a new compiler, a new slightly crooked C99. forge translates fire to plain C and drives gcc, clang, MSVC, Open Watcom or ESP-IDF for you.",
  },
  {
    icon: "spark",
    problem: "Maker heaven, setup hell.",
    title: "An IDE that is ready when you are",
    text: "Great libraries for every sensor out there — once your editor is set up, because the bundled one can't even keep up with Notepad. spark comes with debugger, designer and device panel. Install, open, F5.",
  },
  {
    icon: "own",
    problem: "Waiting for the collector.",
    title: "No GC, no surprises",
    text: "Every object has an owner instead of a garbage collector: small, fast and deterministic, from a 486 to an ESP32.",
  },
];

// the platforms strip on the home page; `star` refers to the footnote below it
export const platforms = [
  { name: "Windows 3.x – 11" },
  { name: "Linux" },
  { name: "macOS", star: true },
  { name: "DOS" },
  { name: "Browser" },
  { name: "ESP32", star: true },
];
export const platformFootnote = "* Not tested in the wild yet.";

export const honest = {
  title: "Let's be honest.",
  text: "fire is a few months old and half-baked in places. What works is tested: every case of the test suite runs in the VM and natively, and both must print the same. Security hasn't been the focus yet, and the language still changes. If something breaks, tell us.",
};

// "Build what you want" on the explore page: what a program can be, and the imports that get you there
export const buildWhat = [
  { icon: "desktop", title: "Desktop", text: "Windows and dialogs in code or in .fxml markup, designed visually in spark, with an installer from a template.", imports: ["ui", "dialogs", "ui.docking"] },
  { icon: "terminal", title: "Console", text: "Tools and scripts that start in an instant, with colours, cursor and single keys in the terminal.", imports: ["io", "process", "console"] },
  { icon: "globe", title: "Web", text: "An HTTP server with a Blazor-inspired page framework: your FXML views as web pages, their events over a WebSocket.", imports: ["http", "http.pages", "data"] },
  { icon: "devices", title: "Devices", text: "GPIO, I²C, SPI, USB and serial ports — simulated on your desk, or on an ESP32* on Wi-Fi.", imports: ["gpio", "i2c", "wifi"] },
  { icon: "cube", title: "Games & 3D", text: "Scenes, terrain, effects and physics — from the GPU down to a 16-bit software renderer.", imports: ["scene3d", "scene3d.physics"] },
  { icon: "brain", title: "AI, on your machine", text: "A small language model on the CPU, agents with tools, MCP client and server — nothing leaves the computer.", imports: ["ai", "ai.agent", "mcp"] },
  { icon: "wave", title: "Circuits & sound", text: "Simulate circuits and hear them, play tracker modules, record and output audio.", imports: ["circuits", "audio", "tracker"] },
  { icon: "embed", title: "Scripts inside your app", text: "Compiler and VM are C libraries: let your program run fire scripts, or give a package natives in C or C++.", imports: ["script"], chips: ["libforge", "libfirevm"] },
  { icon: "floppy", title: "Retro", text: "DOS and Windows 3.x, for retro fans who like beautiful code.", imports: ["dos", "machine", "windows"] },
];

// "One codebase, many targets" on the explore page; `how` says where it was seen running
export const targets = [
  { name: "Windows 10 / 11", how: "native and VM", tested: "real machines" },
  { name: "Windows 3.x", how: "native (Open Watcom)", tested: "Wine" },
  { name: "Linux", how: "native and VM", tested: "real machines" },
  { name: "macOS", how: "native and VM", tested: "*" },
  { name: "DOS (8086 and 386)", how: "native (Open Watcom, DOS/32A)", tested: "DOSBox-X" },
  { name: "Bare metal (BIOS)", how: "native, boots from a floppy image", tested: "QEMU" },
  { name: "Browser", how: "native (Emscripten)", tested: "Node and a browser" },
  { name: "ESP32, ESP8266", how: "native (ESP-IDF, ESP8266_RTOS_SDK)", tested: "emulator; no real board yet*" },
  { name: "FreeRTOS", how: "C files for your own board's project", tested: "*" },
];

// ---------------------------------------------------------------- home page
// {word} in a title gets the flame gradient. `code` names a program in src/snippets: the
// page shows <name>.fire and what it prints (<name>.out, written by `npm run snippets`).

// For the birthday of Office 97 the campfire (src/campfire.mjs) comes before the home page, up to and including this day (UTC);
// the nightly build then takes it away. HOMAGE=0 or HOMAGE=1 decides it for a local build.
export const homage = { until: "2027-01-31" };

export const hero = {
  title: "Making things {cross}.",
  text: "fire is a programming language with its own compiler, IDE and package manager. The same source runs in a VM, as a native program, in the browser and on a DOS PC.",
  code: "hero",
};

// The features of the language, one after the other. `nav` is the name in the list beside them.
export const chapters = [
  {
    id: "units", nav: "Units", code: "units", docs: "docs/language/05-units.html",
    title: "Numbers that know what they {are}.",
    text: "A unit is part of the value. fire converts it, checks it, prints it and carries it through a calculation. Metres plus kilograms is an error, and where the compiler knows both units you hear about it before the program runs.",
  },
  {
    id: "ownership", nav: "Ownership", code: "ownership", docs: "docs/language/13-ownership.html",
    title: "Defining {owners}.",
    text: "There is no garbage collector. Every object belongs to a scope or to another object, and when the owner goes, so does everything it owns, right then. Ownership can move on: take hands an object over.",
  },
  {
    id: "types", nav: "Types", code: "types", docs: "docs/language/02-types.html",
    title: "Undefined is a {choice}.",
    text: "Types are inferred and then stay put. Write defined, and a value is never undefined. Widths are checked: a number that does not fit is an exception, not a surprise three functions later.",
  },
  {
    id: "records", nav: "Records", code: "records", docs: "docs/language/08-classes.html#records",
    title: "Values that {stay} values.",
    text: "A record does not change after it is made and is equal by content, so it can be the key of a dictionary. with makes a changed copy and leaves the original alone.",
  },
  {
    id: "threads", nav: "Threads", code: "threads", docs: "docs/language/15-threads-and-actors.html",
    title: "The language is called fire. Guess how you start a {thread}.",
    text: "A thread gets a copy of what it takes, and sync writes it back. await runs several calls at once and collects their results, and until puts a time limit on them. In a native program thousands of waiting threads share a few system threads.",
  },
  {
    id: "channels", nav: "Channels", code: "channels", docs: "docs/language/15-threads-and-actors.html#channels",
    title: "Pass it on, don't {share} it.",
    text: "Channels are queues between threads. What you send belongs to the receiver from then on, so two threads never work on the same object. Actors do the same with method calls: each one is a message.",
  },
  {
    id: "lambdas", nav: "Lambdas", code: "trees", docs: "docs/language/12-lambdas.html#expression-trees-lambda-expressiont",
    title: "Lambdas you can {read}.",
    text: "A lambda is a value like any other. Ask for a lambda expression and you get its tree as well: what it reads, compares and calls. That is how a query in fire becomes SQL.",
  },
  {
    id: "probes", nav: "Probes", code: "probes", docs: "docs/language/16-probes-and-reflection.html",
    title: "Watch any {member}.",
    text: "A probe runs when a member of an object is written, from anywhere, and it can refuse the write. The class does not have to know. The data bindings of the UI library are built on it.",
  },
];

// what else is in the language, as a short list below the chapters
export const alsoInside = [
  { name: "Extensions", text: "new methods for any class, also for int and string", docs: "docs/language/11-extensions.html" },
  { name: "Generics", text: "with conditions, interfaces and typed collections", docs: "docs/language/09-interfaces-and-generics.html" },
  { name: "resume", text: "go on after an error, right where it happened", docs: "docs/language/14-exceptions.html" },
  { name: "Reflection", text: "ask a class about itself at run time", docs: "docs/language/16-probes-and-reflection.html" },
  { name: "Native code", text: "extern functions, pointers, natives in C and C++", docs: "docs/language/18-native-code.html" },
  { name: "Tests", text: "written next to the code, run with forge test", docs: "docs/tools/testing.html" },
];

export const crossSection = {
  title: "Ideas are yours. The {toolchain} is ours.",
  text: "forge runs a program in the VM right away, or translates it to C and drives the compiler for you. Hello world is about 60 kB as a native Linux program.",
  file: "terminal",
  code: `forge run   hello.fire                  # the VM, right away
forge build hello.fire                  # one file, VM included
forge build hello.fire --engine native  # native, for this machine
forge build -t wasm  hello.fire         # a page for the browser
forge build -t win16 hello.fire         # Windows 3.x
forge build -t dos16 hello.fire         # DOS, real mode
forge build -t esp32 hello.fire         # an ESP-IDF component`,
};

// spark on the home page: the first picture is large, the others stand below it
export const sparkSection = {
  title: "An IDE {written in fire}.",
  text: "spark is a fire program itself, built natively by forge. Code editor, debugger, UI designer, circuit, model and pixel editors come with it. Install, open, F5.",
  shots: ["screenshots/6.png", "screenshots/3.png", "screenshots/8.png"],
};

export const simulationSection = {
  title: "No board? Press {F5} anyway.",
  text: "The simulation in spark wires your program to a circuit on the screen. Its pins light the lamps, the button and the knob steer the program, and the oscilloscope shows what the PWM really does. GPIO, I²C and SPI, in the VM and in a native debug build.",
  docs: "docs/tools/spark.html#the-simulation",
  shot: "docs/images/spark-simulation-debug-dark.png",
  alt: "spark: the sample TrafficLight under the debugger, with lamps, a digit, an oscilloscope, a button and a knob",
};

export const circuitSection = {
  title: "Blurring {boundaries}.",
  text: "Draw a circuit, watch it run, then use it from your code: the drawing is compiled into a class. This one is a fuzz pedal, and the melody goes through it sample by sample. Your FIR filter is cool? So is my RC network. 🙂",
  docs: "docs/circuits/index.html",
  biscuit: "samples/Circuits/AudioFuzz/Fuzz.biscuit",
  // from the sample samples/Circuits/AudioFuzz (main.fire), shortened
  file: "main.fire",
  code: `var fuzz = new Fuzz()        // Fuzz.biscuit is a class

var tone = Audio.Sound.Tone(196, 250, Audio.Wave.Sine, 90, rate)
var samples = fuzz.ProcessAudio(tone, fuzz.Input, fuzz.Out,
                                undefined, 0.7V)
out.Play(new Audio.Sound(rate, 1, samples))

fuzz.C1.Capacitance = 100nF  // darker, please`,
};

export const screenshots = [
  { file: "screenshots/6.png", title: "Debugger", text: "Stopped at a breakpoint, with the variables, the call stack and the program's memory." },
  { file: "docs/images/spark-simulation-debug-dark.png", title: "Simulation", text: "A program under the debugger drives lamps and reads a button, no board needed." },
  { file: "screenshots/1.png", title: "Welcome", text: "spark greets you with recent solutions and a quick start." },
  { file: "screenshots/2.png", title: "Samples", text: "Runnable samples for the language and the libraries." },
  { file: "screenshots/3.png", title: "FXML designer", text: "Design windows and dialogs in .fxml markup, with the result next to it." },
  { file: "screenshots/7.png", title: "Circuit editor", text: "Draw a schematic, simulate it live and use it from fire as a class." },
  { file: "screenshots/8.png", title: "Model editor", text: "Build and animate meshes for scene3d." },
  { file: "screenshots/4.png", title: "Markdown editor", text: "Write and preview documentation right next to the code." },
  { file: "screenshots/5.png", title: "Pixel editor", text: "Edit bitmaps and sprites without leaving the IDE." },
];

// Documentation sections. Files are paths inside the fire repository;
// "glob" takes every .md in a folder (sorted by name).
// One section per folder of fire's docs/, in the order of docs/README.md.
// The README of a folder becomes its index.html ("Overview"). docs/spec (the
// internals), docs/spark (the API of its extensions) and docs/images stay off the site.
const folder = (id, title, blurb) => ({ id, title, blurb, glob: `docs/${id}`, slugs: { README: "index" }, titles: { README: "Overview" } });

export const docSections = [
  {
    id: "start",
    title: "Getting started",
    blurb: "A tour of spark and the language, and how to build fire yourself.",
    files: ["docs/tools/first-steps.md", "docs/BUILDING.md"],
  },
  folder("language", "Language reference", "One page per topic, with examples that run as they are and a few exercises."),
  folder("ui", "User interfaces", "Windows, controls, layout, styles, docking and .fxml markup."),
  folder("graphics", "Graphics", "Framebuffers and renderers, fonts, 3D scenes, models, terrains, effects and physics."),
  folder("audio", "Audio", "Sound output and input, tracker modules."),
  folder("data", "Data", "Databases and the data designer."),
  folder("circuits", "Circuits", "Simulation, schematics and the circuit editor."),
  folder("devices", "Devices", "The device framework: GPIO, I2C, SPI and USB."),
  folder("networking", "Networking", "TCP and UDP, HTTP, TLS, MCP and WiFi."),
  folder("ai", "AI", "A small language model on the CPU, agents with tools, the assistant of spark."),
  folder("stdlib", "Standard library", "Files, streams, console, JSON, hashes, compression, processes and more."),
  folder("i18n", "Translations", "Programs in the language of their user."),
  folder("packages", "Packages", "Using and building packages with ember, packages with C/C++ natives."),
  folder("libraries", "Libraries", "Libraries and plugins, with or without natives."),
  folder("targets", "Targets", "Native builds for Windows, Linux, macOS, the browser, ESP32, FreeRTOS and old PCs."),
  { ...folder("tools", "Tools", "spark, forge on the command line, projects, testing and error codes."), exclude: ["first-steps.md"] },
];
