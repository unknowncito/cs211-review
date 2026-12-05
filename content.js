// CS 211 Review - concept + code reference for finals, CMU CS Academy-style.
// Scope: Inheritance through Lambda Expressions - the material the professor's own
// midterm study guide confirms was ALREADY covered before the midterm (Inheritance,
// Abstract Classes, Interfaces, Static, Enums), plus everything taught after the
// midterm (Exceptions through Lambda Expressions). Java Basics/Control Flow/Arrays/
// Classes/Methods/References/Packages/Composition are intentionally skipped here -
// see the cs211-quiz site if you want practice questions on those too.
//
// Every lesson's code example is a COMPLETE, self-contained, real Java program -
// editable in the browser and actually compiled + run (via the free Wandbox API)
// when you press Run, not just a canned "output" string.

const COURSE = {
  title: "CS 211 Review: Inheritance Through Lambda Expressions",
  subtitle: "GMU CS 211 · Fall 2026 · Final exam concept guide - starting at Inheritance (already covered by the midterm) through the last post-midterm topic, Lambda Expressions. Each lesson explains one idea in plain English, then shows a short runnable example.",
  lang: "java",
  footer: "Personal study guide built from the CS 211 Fall 2026 Canvas page, the midterm study guide, and Week 8-15 lecture topics. For personal study use only.",
  storageKey: "cs211-review-progress",
  units: [

{
  id: "u-inheritance",
  title: "Inheritance",
  intro: "How one class can reuse and extend another's fields and methods, and exactly which version of a method runs when a parent and child both define it.",
  lessons: [
    {
      id: "extends-basics",
      heading: "What is inheritance?",
      html: `<p>Inheritance lets one class (the <strong>subclass</strong> / child) reuse the fields
      and methods of another (the <strong>superclass</strong> / parent), using the
      <code class="ic">extends</code> keyword. It models an <strong>"is-a"</strong> relationship:
      a <code class="ic">Labrador</code> IS-A <code class="ic">Dog</code>.</p>
      <p>The child automatically gets every non-private field and method its parent has - it
      doesn't need to redeclare them. Java only allows <strong>single inheritance</strong> for
      classes (exactly one direct parent); if you don't write <code class="ic">extends</code> at
      all, your class's implicit parent is <code class="ic">Object</code>.</p>`,
      code: "class Dog {\n    protected String name;\n    public Dog(String name) { this.name = name; }\n    public void makeNoise() { System.out.println(name + \" barks\"); }\n}\n\nclass Labrador extends Dog {\n    public Labrador(String name) { super(name); }\n    // inherits makeNoise() automatically - no need to rewrite it\n}\n\nclass Main {\n    public static void main(String[] args) throws Exception {\n        Labrador rex = new Labrador(\"Rex\");\n        rex.makeNoise();\n    }\n}",
      output: "Rex barks"
    },
    {
      id: "super-constructor",
      heading: "super(): calling the parent's constructor",
      html: `<p><code class="ic">super(args)</code> calls the parent class's constructor so it can
      initialize its own fields. It <strong>must be the first statement</strong> in the child's
      constructor. If you leave it out entirely, Java silently inserts a no-argument
      <code class="ic">super()</code> for you - which fails to compile if the parent has no
      zero-argument constructor available.</p>
      <p><code class="ic">super</code> can also reach a field or method that the child has
      shadowed/overridden, via <code class="ic">super.fieldName</code> or
      <code class="ic">super.methodName()</code>.</p>`,
      code: "class Vehicle {\n    private int id;\n    public Vehicle(int id) { this.id = id; }\n    public int getId() { return id; }\n}\n\nclass Plane extends Vehicle {\n    private String callSign;\n    public Plane(int id, String callSign) {\n        super(id);           // MUST be first - initializes the Vehicle part\n        this.callSign = callSign;\n    }\n    public String describe() {\n        return \"Plane #\" + getId() + \" (\" + callSign + \")\";\n    }\n}\n\nclass Main {\n    public static void main(String[] args) {\n        Plane p = new Plane(7, \"N12345\");\n        System.out.println(p.describe());\n    }\n}",
      output: "Plane #7 (N12345)"
    },
    {
      id: "override-vs-overload",
      heading: "Overriding vs. overloading",
      html: `<p>These two sound similar but mean very different things:</p>
      <ul>
        <li><strong>Overloading</strong> - multiple methods with the <em>same name</em> but
        <em>different parameter lists</em> (different number/types of parameters). Requires no
        inheritance at all; even one class can overload a method with itself.</li>
        <li><strong>Overriding</strong> - a subclass re-implements an <em>inherited</em> method with
        the <strong>exact same signature</strong> (name, parameter types, order, count, and return
        type). This only makes sense with inheritance.</li>
      </ul>
      <p>If a subclass method's parameter list differs even slightly from the parent's version,
      it's a brand-new overload, NOT an override of that method.</p>`,
      code: "class Vehicle {\n    public void setID(int pID) { System.out.println(\"Vehicle.setID(\" + pID + \")\"); }\n    public String getName() { return \"vehicle\"; }\n}\n\nclass Plane extends Vehicle {\n    public void setID(int pID1, int pID2) { System.out.println(\"Plane.setID overload\"); }  // OVERLOAD\n    public void getName(String name) { System.out.println(\"Plane.getName overload\"); }       // OVERLOAD\n    public String getName() { return \"plane\"; }  // OVERRIDE (identical signature to Vehicle's)\n}\n\nclass Main {\n    public static void main(String[] args) {\n        Vehicle v = new Plane();\n        System.out.println(v.getName());   // which version runs?\n    }\n}",
      output: "plane"
    },
    {
      id: "dynamic-dispatch-visibility",
      heading: "Which version actually runs, and inheritance + visibility",
      html: `<p>When an overridden method is called, Java always runs the version matching the
      object's <strong>actual, real constructed type</strong> - never the type of the variable or
      reference you're viewing it through, and this holds even if you force a cast.</p>
      <p>Visibility also interacts with inheritance: <code class="ic">protected</code> members are
      visible within the same package <em>and</em> to subclasses even in a different package -
      stricter than default/package-private (same package only), but looser than
      <code class="ic">private</code> (declaring class only).</p>`,
      code: "class Dog {\n    protected String name;\n    public Dog(String name) { this.name = name; }\n    public void makeNoise() { System.out.println(name + \" barks\"); }\n}\n\nclass Labrador extends Dog {\n    public Labrador(String name) { super(name); }\n    public void makeNoise() { System.out.println(name + \" (Labrador) says Woof!\"); }\n}\n\nclass Main {\n    public static void main(String[] args) {\n        Dog d = new Labrador(\"Rex\"); // reference type is Dog, real type is Labrador\n        d.makeNoise(); // still runs LABRADOR's version, since that's the real object\n\n        // even with an explicit cast back to Dog:\n        ((Dog) d).makeNoise(); // STILL runs Labrador's version\n    }\n}",
      output: "Rex (Labrador) says Woof!\nRex (Labrador) says Woof!"
    }
  ],
  quiz: [
    {
      stem: "Which method below counts as an OVERRIDE of a Vehicle method?",
      code: "public class Vehicle {\n  public void setID(int pID) { ... }\n  public String getName(){ ... }\n}\n\npublic class Plane extends Vehicle {\n  public Plane(){ ... }\n  public void setID(int pID1, int pID2){ ... }   // (A)\n  public void getName(String name){ ... }        // (B)\n  public String getName(){ ... }                  // (C)\n}",
      options: [
        "(A) setID(int pID1, int pID2)",
        "(B) getName(String name)",
        "(C) getName()",
        "The constructor Plane()"
      ],
      correct: 2,
      rationale: "An override must match the parent's signature EXACTLY (name, parameter types/count/order, return type). (C) getName() with zero params matches Vehicle's getName() exactly - that's an override. (A) and (B) have different parameter lists than any Vehicle method, so they are OVERLOADS (new methods), not overrides."
    },
    {
      stem: "What keyword lets a child class call its parent's constructor, and where must that call appear?",
      code: null,
      options: [
        "this(args); - can appear anywhere in the constructor",
        "super(args); - must be the first statement in the child's constructor",
        "parent(args); - must be the last statement",
        "extends(args); - anywhere"
      ],
      correct: 1,
      rationale: "super(args) invokes a parent constructor and MUST be the first statement. If you omit it, Java silently inserts a no-arg super() for you - which fails to compile if the parent has no zero-arg constructor."
    },
    {
      stem: "class Labrador extends Dog { ... } and you write: `Dog d = new Labrador(); d.makeNoise();` where Labrador overrides makeNoise(). Which version runs?",
      code: null,
      options: [
        "Dog's version, because d is declared as type Dog",
        "Labrador's version, because that's the object's ACTUAL run-time type",
        "Neither - this throws an exception",
        "It alternates randomly"
      ],
      correct: 1,
      rationale: "Overridden methods are resolved by the object's actual constructed type, not by the type of the variable/reference you're viewing it through. Since d really IS a Labrador, Labrador's makeNoise() always runs - even through a Dog-typed reference, and even with a cast like ((Dog)d).makeNoise()."
    },
    {
      stem: "How many classes can a single Java class directly extend?",
      code: null,
      options: [
        "As many as you want",
        "Exactly one (single inheritance); Object is the implicit parent if none is specified",
        "Exactly two",
        "Zero, always"
      ],
      correct: 1,
      rationale: "Java only allows single inheritance for classes. If you don't write `extends`, your class's parent is automatically Object. Multiple-inheritance-like behavior must come from implementing multiple interfaces instead."
    },
    {
      stem: "Which visibility level can be seen by a SUBCLASS that lives in a DIFFERENT package than its parent?",
      code: null,
      options: [
        "private",
        "default (package-private)",
        "protected",
        "None of the above"
      ],
      correct: 2,
      rationale: "protected is visible within the same package AND to subclasses outside the package. private is never visible outside its own class; default (no modifier) is only visible within the same package, even to subclasses."
    },
    {
      stem: "Difference between overloading and overriding?",
      code: null,
      options: [
        "They mean the same thing",
        "Overloading needs inheritance; overriding doesn't",
        "Overloading = same name/different parameters, no inheritance required. Overriding = inherited method re-implemented with the IDENTICAL signature.",
        "Overriding can only be done on static methods"
      ],
      correct: 2,
      rationale: "Overloading lets multiple same-named methods coexist peacefully based on differing parameter lists (works even with zero inheritance). Overriding specifically replaces an inherited method's behavior and requires matching the signature exactly."
    }
  ]
},

{
  id: "u-abstract",
  title: "Abstract Classes",
  intro: "A way to define a shared blueprint that's intentionally incomplete - forcing every concrete subclass to fill in the missing pieces itself.",
  lessons: [
    {
      id: "what-is-abstract",
      heading: "What does it mean for a class to be \"abstract\"?",
      html: `<p>A class marked <code class="ic">abstract</code> can <strong>never be instantiated
      directly</strong> - you can never write <code class="ic">new Shape()</code> if
      <code class="ic">Shape</code> is declared abstract. A class that CAN be instantiated is
      called <strong>concrete</strong>.</p>
      <p>Why would you want a class you can't even create? Abstract classes exist purely to be
      <em>extended</em> - they capture shared fields/methods for a family of related subclasses,
      while leaving some behavior undefined on purpose (see the next lesson).</p>`,
      code: "abstract class Shape {\n    protected String color;\n    public Shape(String color) { this.color = color; }\n}\n\nclass Circle extends Shape {\n    public Circle(String color) { super(color); }\n}\n\nclass Main {\n    public static void main(String[] args) {\n        // Shape shape = new Shape(\"red\"); // compile error if uncommented: Shape is abstract\n        Shape circle = new Circle(\"red\");  // fine - Circle is a concrete subclass\n        System.out.println(\"Created a \" + circle.color + \" shape\");\n    }\n}",
      output: "Created a red shape"
    },
    {
      id: "abstract-methods",
      heading: "Abstract methods",
      html: `<p>An <strong>abstract method</strong> declares a method's signature but gives it
      <strong>no body at all</strong> - just a semicolon. It's a promise: "every concrete subclass
      must implement this method, but I'm not saying how."</p>
      <p>Abstract methods can only exist inside an abstract class (it wouldn't make sense for a
      concrete, instantiable class to have an unfinished method).</p>`,
      code: "abstract class Shape {\n    protected String color;\n    public Shape(String color) { this.color = color; }\n\n    public abstract double area();   // no body - just a signature\n}\n\nclass Square extends Shape {\n    private double side;\n    public Square(String color, double side) {\n        super(color);\n        this.side = side;\n    }\n    public double area() { return side * side; } // every subclass MUST supply this\n}\n\nclass Main {\n    public static void main(String[] args) {\n        Shape s = new Square(\"blue\", 4.0);\n        System.out.println(s.area());\n    }\n}",
      output: "16.0"
    },
    {
      id: "becoming-concrete",
      heading: "Becoming concrete: implement everything, or stay abstract",
      html: `<p>For a subclass of an abstract class to be <strong>concrete</strong> (instantiable
      with <code class="ic">new</code>), it must implement <em>every single</em> abstract method it
      inherited. If even one is left unimplemented, the subclass itself must also be declared
      <code class="ic">abstract</code> - passing the obligation further down to the next
      subclass.</p>
      <p>Two related keywords worth knowing: a <code class="ic">final</code> class can never be
      extended at all, and a <code class="ic">final</code> method can never be overridden by any
      subclass.</p>`,
      code: "abstract class Shape {\n    protected String color;\n    public Shape(String color) { this.color = color; }\n    public abstract double area();\n}\n\nclass Circle extends Shape {\n    private double radius;\n    public Circle(String color, double radius) {\n        super(color);\n        this.radius = radius;\n    }\n\n    public double area() {                 // implements the abstract method\n        return Math.PI * radius * radius;\n    }\n}\n\nclass Main {\n    public static void main(String[] args) {\n        Circle c = new Circle(\"red\", 2.0);\n        System.out.println(c.area());\n    }\n}",
      output: "12.566370614359172"
    }
  ],
  quiz: [
    {
      stem: "What does it mean for a class to be 'abstract'?",
      code: null,
      options: [
        "It cannot have any fields",
        "It cannot be instantiated directly - you can't create `new Shape()` if Shape is abstract",
        "It automatically becomes final",
        "All of its methods must be private"
      ],
      correct: 1,
      rationale: "`public abstract class Shape { ... }` means you can never write `new Shape()`. You CAN still create objects of a concrete subclass that implements all its abstract methods."
    },
    {
      stem: "An abstract method is written as:",
      code: null,
      options: [
        "public abstract void draw() { }",
        "public abstract void draw();   // no body, just a semicolon",
        "public final void draw();",
        "private void draw() { return; }"
      ],
      correct: 1,
      rationale: "Abstract methods declare a signature with NO body - just a semicolon. Subclasses are responsible for providing the implementation."
    },
    {
      stem: "For a subclass of an abstract class to be CONCRETE (instantiable), it must:",
      code: null,
      options: [
        "Override at least one abstract method",
        "Implement every abstract method it inherited, or else it must also be declared abstract",
        "Declare no new fields",
        "Be declared final"
      ],
      correct: 1,
      rationale: "If even one inherited abstract method is left unimplemented, the subclass must itself be marked abstract (passing the obligation further down the hierarchy)."
    }
  ]
},

{
  id: "u-interfaces",
  title: "Interfaces",
  intro: "Java's controlled answer to multiple inheritance: a pure contract of behavior that any class, anywhere in the hierarchy, can agree to implement.",
  lessons: [
    {
      id: "what-is-interface",
      heading: "What is an interface?",
      html: `<p>An interface defines a <strong>contract</strong>: a group of abstract method
      signatures that any implementing class must provide real bodies for. Unlike a class, an
      interface never has instance fields with values, and never has constructors - it's pure
      "what you must be able to do," not "how," and not any stored state.</p>
      <p>A class <strong>"signs the contract"</strong> with the <code class="ic">implements</code>
      keyword.</p>`,
      code: "interface Sellable {\n    double getPrice();\n    String getDescription();\n}\n\nclass Car implements Sellable {\n    private double price;\n    public Car(double price) { this.price = price; }\n    public double getPrice() { return price; }\n    public String getDescription() { return \"A car\"; }\n}\n\nclass Main {\n    public static void main(String[] args) {\n        Sellable item = new Car(18500.0);\n        System.out.println(item.getDescription() + \": $\" + item.getPrice());\n    }\n}",
      output: "A car: $18500.0"
    },
    {
      id: "fulfilling-contract",
      heading: "Fulfilling the contract",
      html: `<p>A class only truly <strong>"fulfills"</strong> an interface if it implements
      <em>every single</em> method the interface declares. If a class leaves one out, it has two
      choices: provide the missing method(s), or declare itself <code class="ic">abstract</code> so
      a further subclass can finish the job later. Leaving a method unimplemented in a
      non-abstract class is a compile error.</p>`,
      code: "interface Sellable {\n    double getPrice();\n    String getDescription();\n}\n\nclass Bike implements Sellable {\n    public double getPrice() { return 199.99; }\n}\n\nclass Main {\n    public static void main(String[] args) {\n        Sellable b = new Bike();\n        System.out.println(b.getPrice());\n    }\n}",
      output: "Compile error - Bike must either add getDescription(), or be declared `abstract class Bike`"
    },
    {
      id: "standard-interfaces",
      heading: "Standard interfaces, and interfaces extending interfaces",
      html: `<p>Java ships several common interfaces you'll see constantly:</p>
      <ul>
        <li><code class="ic">Comparable&lt;T&gt;</code> - provides <code class="ic">compareTo(T o)</code>,
        letting objects define a natural sort order (used by <code class="ic">Collections.sort</code>).</li>
        <li><code class="ic">Iterator</code> - <code class="ic">hasNext()/next()/remove()</code>.</li>
        <li><code class="ic">Serializable</code> - a "marker" interface with no methods at all,
        just a flag.</li>
      </ul>
      <p>Interfaces can also <code class="ic">extend</code> other interfaces (even more than one at
      once), building up a richer combined set of required methods.</p>`,
      code: "import java.util.*;\n\nclass Employee implements Comparable<Employee> {\n    private String name;\n    private double salary;\n    public Employee(String name, double salary) { this.name = name; this.salary = salary; }\n\n    public int compareTo(Employee other) {\n        return Double.compare(this.salary, other.salary);\n    }\n    public String toString() { return name + \"($\" + salary + \")\"; }\n}\n\nclass Main {\n    public static void main(String[] args) {\n        List<Employee> staff = new ArrayList<>(List.of(\n            new Employee(\"Mo\", 72000),\n            new Employee(\"Ana\", 58000),\n            new Employee(\"Lee\", 91000)\n        ));\n        Collections.sort(staff);   // uses Employee's compareTo automatically\n        System.out.println(staff);\n    }\n}",
      output: "[Ana($58000.0), Mo($72000.0), Lee($91000.0)]"
    }
  ],
  quiz: [
    {
      stem: "Which of these can an interface contain?",
      code: null,
      options: [
        "Instance fields with values",
        "A group of abstract method signatures that implementing classes must provide",
        "Constructors",
        "Only static methods"
      ],
      correct: 1,
      rationale: "An interface defines a contract of abstract methods (no fields, no constructors in the classic sense) - any class that implements it must provide real bodies for all of them."
    },
    {
      stem: "`public class Car implements Sellable { ... }` but Car does NOT implement every method declared in Sellable. What happens?",
      code: null,
      options: [
        "It compiles fine and the missing methods just do nothing",
        "Either Car provides all the missing methods, or Car itself must be declared abstract - otherwise it's a compile error",
        "Java automatically generates the missing methods",
        "Sellable is removed from Car at runtime"
      ],
      correct: 1,
      rationale: "A class only 'fulfills the contract' of an interface if it implements every single method. Leaving one out forces Car to be abstract (so a further subclass can finish the job) or it fails to compile."
    },
    {
      stem: "Which standard Java interface provides just the compareTo(Object o) method, useful for sorting?",
      code: null,
      options: [
        "Iterator",
        "Serializable",
        "Comparable",
        "Runnable"
      ],
      correct: 2,
      rationale: "Comparable<T> defines compareTo(T o), letting objects define a natural ordering so they can be sorted (e.g. with Collections.sort or Arrays.sort)."
    },
    {
      stem: "Can an interface extend another interface?",
      code: null,
      options: [
        "No, never",
        "Yes - interfaces can extend other interfaces",
        "Only if both have zero methods",
        "Only abstract classes can do that"
      ],
      correct: 1,
      rationale: "Interfaces can extend (even multiple) other interfaces, building up richer sets of required methods."
    }
  ]
},

{
  id: "u-static",
  title: "Static (Bonus)",
  intro: "Your professor noted this wasn't tested on the midterm, but it may well show up on a cumulative final - the static keyword means \"one shared copy for the whole class,\" not \"unchanging.\"",
  lessons: [
    {
      id: "static-fields",
      heading: "What static actually means for a field",
      html: `<p><code class="ic">static</code> means there is exactly <strong>ONE shared copy</strong>
      of that field for the entire class, no matter how many objects (instances) exist - as opposed
      to a regular (instance) field, where every object gets its own private copy.</p>
      <p>A common mix-up: <code class="ic">static</code> does NOT mean "the value can never change" -
      that's what <code class="ic">final</code> is for. A static field is accessed as
      <code class="ic">ClassName.fieldName</code> from outside the class (or just
      <code class="ic">fieldName</code> from inside it).</p>`,
      code: "class Counter {\n    static int totalCreated = 0;   // ONE copy, shared by every Counter\n    public Counter() { totalCreated++; }\n}\n\nclass Main {\n    public static void main(String[] args) throws Exception {\n        new Counter();\n        new Counter();\n        new Counter();\n        System.out.println(Counter.totalCreated);\n    }\n}",
      output: "3"
    },
    {
      id: "static-methods",
      heading: "Static methods",
      html: `<p>A <strong>static method</strong> can be called without ever creating an object:
      <code class="ic">ClassName.method()</code>. Because of that, a static method
      <strong>cannot directly use any instance (non-static) variable</strong> - there's no specific
      object's copy for it to refer to, since the method might run with zero objects in existence
      at all.</p>`,
      code: "class MathHelper {\n    public static int square(int n) {\n        return n * n;\n    }\n}\n\nclass Main {\n    public static void main(String[] args) throws Exception {\n        int result = MathHelper.square(5);\n        System.out.println(result);\n    }\n}",
      output: "25"
    },
    {
      id: "why-main-is-static",
      heading: "Why main() is always static",
      html: `<p>This is a great way to tie the idea together: <code class="ic">main</code> is always
      declared <code class="ic">public static void main(String[] args)</code> because the JVM
      hasn't created any object of your class yet when the program first starts up. Since
      <code class="ic">main</code> must be callable before any object exists, it (and any "helper"
      method it calls directly without an object) has to be static too.</p>`,
      code: "class Program {\n    public static void main(String[] args) {\n        // the JVM calls THIS before any Program object has ever been created\n        System.out.println(\"Starting...\");\n    }\n}",
      output: "Starting..."
    }
  ],
  quiz: [
    {
      stem: "What does the `static` keyword actually mean for a field?",
      code: null,
      options: [
        "The value can never change (that's what static means)",
        "There is exactly ONE shared copy of that field for the whole class, regardless of how many objects exist",
        "The field is automatically private",
        "The field must be final"
      ],
      correct: 1,
      rationale: "static means 'one definition total' (a class variable), NOT 'unchanging' - that's what `final` is for. Access it as ClassName.fieldName (or just fieldName from inside the class)."
    },
    {
      stem: "Why can a static method NOT directly use an instance (non-static) variable?",
      code: null,
      options: [
        "It's just a style rule, not a real restriction",
        "A static method can be called without ever creating an object, so there's no specific object's instance variable to refer to",
        "Static methods run before the JVM starts",
        "Instance variables are always private"
      ],
      correct: 1,
      rationale: "Static methods are callable as ClassName.method() with no object at all. Since instance variables only exist per-object, a static method has no 'this' object to pull them from."
    },
    {
      stem: "Why is `main` always declared `public static void main(String[] args)`?",
      code: null,
      options: [
        "Because the JVM hasn't created any object of your class yet when it starts the program, so main must be callable without one",
        "Because main must always return void by law",
        "It's arbitrary and could be changed",
        "Because args must be static"
      ],
      correct: 0,
      rationale: "The JVM needs to invoke main before any object of your class exists, so main (and any 'helper' methods it calls directly) must be static."
    }
  ]
},

{
  id: "u-enums",
  title: "Enums (Bonus)",
  intro: "Another topic flagged as not-on-the-midterm but worth knowing cold for a cumulative final: a clean way to represent a fixed, finite set of named values as its own type.",
  lessons: [
    {
      id: "what-is-enum",
      heading: "What is an enum?",
      html: `<p>An <code class="ic">enum</code> defines a brand-new type consisting of a
      <strong>finite, named set of values</strong> - nothing else can ever be an instance of that
      type. A useful mental model: an enum behaves like a class with private constructors and a
      fixed list of pre-built, static-field-like values declared right up front.</p>`,
      code: "enum TrafficLight {\n    RED, AMBER, GREEN\n}\n\nclass Main {\n    public static void main(String[] args) throws Exception {\n        TrafficLight light = TrafficLight.RED;\n        System.out.println(light);\n    }\n}",
      output: "RED"
    },
    {
      id: "enums-with-fields",
      heading: "Enums with fields and constructors",
      html: `<p>Enum values can carry their own data. Give the enum a field, a constructor, and
      pass a "constructor call" for each value in the list - exactly like calling a regular
      constructor, just without <code class="ic">new</code>. That constructor must be
      <code class="ic">private</code> or package-default: no outside code is ever allowed to create
      additional values beyond the fixed list.</p>`,
      code: "enum Price {\n    SMALL(10), MEDIUM(15), LARGE(20);\n\n    private int amount;\n    Price(int amount) { this.amount = amount; }\n    public int getAmount() { return amount; }\n}\n\nclass Main {\n    public static void main(String[] args) throws Exception {\n        Price p = Price.MEDIUM;\n        System.out.println(p.getAmount());\n    }\n}",
      output: "15"
    },
    {
      id: "iterating-enums",
      heading: "Iterating over every value, and using enums in a switch",
      html: `<p>Every enum automatically gets a static <code class="ic">values()</code> method that
      returns an array of all its constants, in declaration order - perfect for a for-each loop.
      Inside a <code class="ic">switch</code>, you write just the bare value name (not
      <code class="ic">EnumName.VALUE</code>).</p>`,
      code: "enum Grade { A, B, C, D, F }\n\nclass Main {\n    public static void main(String[] args) throws Exception {\n        for (Grade g : Grade.values()) {\n            System.out.println(g);\n        }\n    }\n}",
      output: "A\nB\nC\nD\nF"
    }
  ],
  quiz: [
    {
      stem: "`enum TrafficLight { RED, AMBER, GREEN }` - what kind of type is TrafficLight?",
      code: null,
      options: [
        "A primitive type",
        "A finite, named set of values grouped into a brand-new type",
        "Just three separate int constants with no real type",
        "A kind of array"
      ],
      correct: 1,
      rationale: "An enum defines a new reference type consisting of exactly the listed set of values - nothing else can ever be a TrafficLight."
    },
    {
      stem: "Given `enum Price { SMALL(10), MEDIUM(15), LARGE(20); private int amount; Price(int amount){ this.amount = amount; } public int getAmount(){ return amount; } }` what must be true of the Price constructor's visibility?",
      code: null,
      options: [
        "It must be public",
        "It must be private or package-default - enum constructors can never be called from outside the enum's fixed value list",
        "It must be protected",
        "Enums cannot have constructors"
      ],
      correct: 1,
      rationale: "Enum constructors are implicitly restricted so no code outside the enum can create extra values - only the fixed list declared at the top (SMALL(10), MEDIUM(15), LARGE(20)) ever gets constructed."
    },
    {
      stem: "How do you loop over every value of an enum named Grade?",
      code: null,
      options: [
        "for (Grade g = 0; g < Grade.length; g++)",
        "for (Grade g : Grade.values()) { ... }",
        "Grade.forEach(g -> ...)   only",
        "You cannot iterate over an enum"
      ],
      correct: 1,
      rationale: "Every enum automatically gets a static values() method returning an array of all its constants, perfect for a for-each loop."
    }
  ]
},

{
  id: "u-exceptions",
  title: "Exceptions and Error Handling",
  intro: "The first genuinely new post-midterm topic: a structured way to detect, report, and recover from things going wrong at run time, instead of letting the program crash.",
  lessons: [
    {
      id: "exception-hierarchy",
      heading: "The exception hierarchy, and checked vs. unchecked",
      html: `<p>Every problem Java can throw is an object descending from <code class="ic">Throwable</code>,
      which splits into two branches: <code class="ic">Error</code> (serious JVM-level problems you
      don't normally try to handle) and <code class="ic">Exception</code> (problems your code is
      expected to deal with). <code class="ic">RuntimeException</code> is a special subclass of
      <code class="ic">Exception</code>.</p>
      <p>This split matters because the compiler treats the two groups differently:</p>
      <ul>
        <li><strong>Checked exceptions</strong> (anything under Exception, EXCEPT RuntimeException -
        e.g. <code class="ic">IOException</code>) - the compiler <strong>forces</strong> you to
        either catch them or declare them with <code class="ic">throws</code>.</li>
        <li><strong>Unchecked exceptions</strong> (RuntimeException and its subclasses, like
        <code class="ic">NullPointerException</code>) - never compiler-enforced; you may catch them,
        but nothing requires it.</li>
      </ul>`
    },
    {
      id: "try-catch-matching",
      heading: "try / catch: matching the right block",
      html: `<p>Code in a <code class="ic">try</code> block runs normally until something throws.
      Execution then jumps to the <strong>first</strong> <code class="ic">catch</code> block whose
      type matches (or is a supertype of) the thrown exception - catch blocks are checked
      top-to-bottom. That means a broader catch (like plain <code class="ic">Exception</code>)
      placed <em>before</em> a more specific one makes that later, more specific catch
      <strong>unreachable</strong> - a compile error.</p>`,
      code: "class Main {\n    public static void main(String[] args) throws Exception {\n        try {\n            int[] arr = {1, 2, 3};\n            System.out.println(arr[5]);\n        } catch (NullPointerException e) {\n            System.out.println(\"NPE\");\n        } catch (ArrayIndexOutOfBoundsException e) {\n            System.out.println(\"AIOOBE\");\n        }\n    }\n}",
      output: "AIOOBE"
    },
    {
      id: "finally-always-runs",
      heading: "finally always runs - even after a return",
      html: `<p>A <code class="ic">finally</code> block runs <strong>unconditionally</strong> after
      the try/catch, whether or not an exception was thrown, and whether or not a
      <code class="ic">return</code> already executed inside the try. This makes it the right place
      for cleanup code (closing a file, releasing a resource) that must always happen.</p>
      <p>Specifically: if a <code class="ic">try</code> block hits <code class="ic">return 1;</code>,
      Java still runs <code class="ic">finally</code> BEFORE the method actually hands back that
      value to the caller.</p>`,
      code: "class Main {\n    public static int test() {\n        try {\n            return 1;\n        } finally {\n            System.out.println(\"finally ran\");\n        }\n    }\n\n    public static void main(String[] args) throws Exception {\n        System.out.println(test());\n    }\n}",
      output: "finally ran\n1"
    },
    {
      id: "throw-vs-throws",
      heading: "throw vs. throws",
      html: `<p>These two keywords look alike but do opposite jobs:</p>
      <ul>
        <li><code class="ic">throw</code> - a statement that actually <strong>raises</strong> one
        specific exception object right now: <code class="ic">throw new SomeException("message");</code></li>
        <li><code class="ic">throws</code> - part of a method's <em>signature</em>, declaring that
        this method <strong>might propagate</strong> a checked exception up to its caller, e.g.
        <code class="ic">void readFile() throws IOException { ... }</code></li>
      </ul>`,
      code: "class InsufficientFundsException extends Exception {\n    public InsufficientFundsException(String message) { super(message); }\n}\n\nclass Main {\n    static double balance = 100.0;\n\n    public static void withdraw(double amount) throws InsufficientFundsException {\n        if (amount > balance) {\n            throw new InsufficientFundsException(\"Not enough funds\");\n        }\n        balance -= amount;\n    }\n\n    public static void main(String[] args) {\n        try {\n            withdraw(250.0);\n        } catch (InsufficientFundsException e) {\n            System.out.println(\"Caught: \" + e.getMessage());\n        }\n    }\n}",
      output: "Caught: Not enough funds"
    },
    {
      id: "custom-exceptions",
      heading: "Writing your own exception",
      html: `<p>You can define a custom exception simply by extending
      <code class="ic">Exception</code> (checked) or <code class="ic">RuntimeException</code>
      (unchecked), typically just to accept and forward a message to the parent constructor via
      <code class="ic">super(message)</code>. This lets your error messages be specific and
      meaningful to your own program's domain, instead of relying only on Java's built-in
      exception types.</p>`,
      code: "class InsufficientFundsException extends Exception {\n    public InsufficientFundsException(String message) {\n        super(message);\n    }\n}\n\nclass Main {\n    static double balance = 50.0;\n    static void withdraw(double amount) throws InsufficientFundsException {\n        if (amount > balance) {\n            throw new InsufficientFundsException(\"Not enough funds\");\n        }\n        balance -= amount;\n    }\n\n    public static void main(String[] args) {\n        try {\n            withdraw(200.0);\n        } catch (InsufficientFundsException e) {\n            System.out.println(\"Caught: \" + e.getMessage());\n        }\n    }\n}",
      output: "Caught: Not enough funds"
    }
  ],
  quiz: [
    {
      stem: "What is the output of the code below?",
      code: "try {\n    int[] arr = {1, 2, 3};\n    System.out.println(arr[5]);\n} catch (NullPointerException e) {\n    System.out.println(\"NPE\");\n} catch (ArrayIndexOutOfBoundsException e) {\n    System.out.println(\"AIOOBE\");\n}",
      options: [
        "NPE",
        "AIOOBE",
        "Compile error: catch blocks in the wrong order",
        "5",
        "Nothing is printed"
      ],
      correct: 1,
      rationale: "arr[5] throws ArrayIndexOutOfBoundsException, which matches the second catch block; NullPointerException and ArrayIndexOutOfBoundsException are unrelated sibling types, so order here is fine."
    },
    {
      stem: "Which best describes a *checked* exception in Java?",
      code: null,
      options: [
        "A RuntimeException subclass, checked automatically by the JVM.",
        "An exception the compiler forces you to either catch or declare with `throws`.",
        "An exception that can only occur inside a try block.",
        "Any exception whose name ends in \"Exception\".",
        "An exception the compiler checks for, but then ignores."
      ],
      correct: 1,
      rationale: "Checked exceptions (like IOException) are enforced at compile time - you must handle or declare them."
    },
    {
      stem: "What is printed, and in what order, when `test()` is called as `System.out.println(test());`?",
      code: "public static int test() {\n    try {\n        return 1;\n    } finally {\n        System.out.println(\"finally ran\");\n    }\n}",
      options: [
        "Nothing is printed; it returns 1.",
        "\"finally ran\" is printed, then 1 is printed.",
        "1 is printed, then \"finally ran\" is printed.",
        "Compile error: cannot have finally after return.",
        "\"finally ran\" is printed, and the method never actually returns."
      ],
      correct: 1,
      rationale: "`finally` always runs before the method truly returns its value - even though `return 1;` already executed - so the message prints first, then `println` prints the returned 1."
    },
    {
      stem: "Which exception type must a method either catch or declare with `throws` in its signature?",
      code: null,
      options: [
        "RuntimeException and its subclasses.",
        "Error and its subclasses.",
        "Checked exceptions (e.g. IOException).",
        "NullPointerException specifically.",
        "None - Java never requires this."
      ],
      correct: 2,
      rationale: "Only checked exceptions are enforced by the compiler this way; unchecked (RuntimeException) and Error are not."
    },
    {
      stem: "To actually signal this error from a `withdraw` method, which line would you add inside it?",
      code: "public class InsufficientFundsException extends Exception {\n    public InsufficientFundsException(String message) {\n        super(message);\n    }\n}",
      options: [
        "catch (InsufficientFundsException e) { }",
        "throw new InsufficientFundsException(\"Not enough funds\");",
        "throws InsufficientFundsException;",
        "new InsufficientFundsException();",
        "InsufficientFundsException();"
      ],
      correct: 1,
      rationale: "`throw` (not `throws`) actually raises the exception, and you must construct an instance of it with `new`."
    },
    {
      stem: "A method that can raise a checked exception but does not catch it must include which clause in its signature?",
      code: null,
      options: [
        "catches IOException",
        "throw IOException",
        "throws IOException",
        "@throws IOException",
        "exception IOException"
      ],
      correct: 2,
      rationale: "`throws IOException` in the method signature tells callers this method might propagate that checked exception."
    },
    {
      stem: "What is wrong with the code below?",
      code: "try {\n    ...\n} catch (Exception e) {\n    System.out.println(\"general\");\n} catch (ArithmeticException e) {\n    System.out.println(\"arithmetic\");\n}",
      options: [
        "Nothing; it compiles and runs fine.",
        "Compile error: the ArithmeticException catch is unreachable, since Exception already catches everything.",
        "Runtime error: both catch blocks always run.",
        "Compile error: Exception cannot be caught.",
        "It will always print \"arithmetic\" first."
      ],
      correct: 1,
      rationale: "catch blocks are checked top-to-bottom; once the broader `Exception` is listed first, the more specific `ArithmeticException` below it can never be reached - a compile error."
    },
    {
      stem: "What is the output of the code below?",
      code: "try {\n    System.out.println(\"A\");\n    throw new RuntimeException(\"boom\");\n} catch (RuntimeException e) {\n    System.out.println(\"B: \" + e.getMessage());\n} finally {\n    System.out.println(\"C\");\n}",
      options: [
        "A",
        "A B: boom",
        "A, then \"B: boom\", then C (one per line)",
        "A, then C (finally skips because an exception was thrown)",
        "Nothing - an uncaught exception crashes before any printing"
      ],
      correct: 2,
      rationale: "The try block prints A, then throws; the catch block handles it and prints B: boom; finally *always* runs afterward and prints C."
    }
  ]
},

{
  id: "u-generics",
  title: "Generics",
  intro: "How to write one class or method that works with ANY type, safely, without giving up compile-time type checking or resorting to casts everywhere.",
  lessons: [
    {
      id: "generic-classes",
      heading: "Generic classes: a placeholder type parameter",
      html: `<p>A generic class declares a <strong>type parameter</strong> - a placeholder name
      (conventionally a single capital letter like <code class="ic">T</code>) in angle brackets
      right after the class name. Wherever <code class="ic">T</code> appears in the class body, it
      stands in for whatever real type is supplied when the class is actually used.</p>`,
      code: "class Box<T> {\n    private T item;\n    public void set(T item) { this.item = item; }\n    public T get() { return item; }\n}\n\nclass Main {\n    public static void main(String[] args) throws Exception {\n        Box<String> b = new Box<>();\n        b.set(\"hello\");\n        String s = b.get(); // no cast needed - the compiler already knows it's a String\n    }\n}",
      output: "(b.get() has compile-time type String - no cast needed, and passing an Integer would be a compile error)"
    },
    {
      id: "generic-methods",
      heading: "Generic methods",
      html: `<p>A single method (even in a non-generic class) can declare its own type parameter,
      written in angle brackets <strong>immediately before the return type</strong>.</p>`,
      code: "class Main {\n    public static <T> void printArray(T[] arr) {\n        for (T item : arr) {\n            System.out.println(item);\n        }\n    }\n\n    public static void main(String[] args) throws Exception {\n        Integer[] nums = {1, 2, 3};\n        printArray(nums);\n    }\n}",
      output: "1\n2\n3"
    },
    {
      id: "bounded-types",
      heading: "Bounded type parameters",
      html: `<p>Sometimes <code class="ic">T</code> needs to support specific operations (like
      arithmetic, or <code class="ic">compareTo</code>). A <strong>bound</strong> restricts
      <code class="ic">T</code> to only types that extend a given class or interface, written with
      <code class="ic">extends</code> - even when bounding to an interface, Java always uses the
      keyword <code class="ic">extends</code>, never <code class="ic">implements</code>.</p>`,
      code: "class NumberBox<T extends Number> {\n    private T value;\n    public NumberBox(T value) { this.value = value; }\n    public double doubleValue() { return value.doubleValue(); }\n}\n\nclass Main {\n    public static void main(String[] args) throws Exception {\n        NumberBox<Integer> nb = new NumberBox<>(5); // OK - Integer extends Number\n        // NumberBox<String> bad = new NumberBox<>(\"5\"); // ❌ compile error - String is not a Number\n    }\n}",
      output: "(only Number subclasses like Integer, Double, etc. are allowed as T here)"
    },
    {
      id: "wildcards",
      heading: "Wildcards: accepting any type, read-only",
      html: `<p><code class="ic">List&lt;?&gt;</code> means "a list of SOME unknown type" and can
      accept a list of literally any element type - handy for a method that only needs to
      <em>read</em> from the list (e.g. print its size) without caring what it contains.</p>`,
      code: "import java.util.*;\n\nclass Main {\n    public static void printSize(List<?> list) {\n        System.out.println(list.size());\n    }\n\n    public static void main(String[] args) throws Exception {\n        printSize(List.of(\"a\", \"b\"));\n        printSize(List.of(1, 2, 3));\n    }\n}",
      output: "2\n3"
    },
    {
      id: "type-erasure",
      heading: "Type erasure",
      html: `<p>Generic type information only exists at <strong>compile time</strong> - the JVM
      "erases" it at run time, so a running program doesn't actually know what <code class="ic">T</code>
      was. Two direct consequences show up constantly in real code:</p>
      <ul>
        <li>You cannot write <code class="ic">new T[10]</code> inside a generic class - the JVM
        has no idea what T is at that point, so creating an array of it directly is disallowed.</li>
        <li>You cannot write <code class="ic">instanceof List&lt;String&gt;</code> - only
        <code class="ic">instanceof List&lt;?&gt;</code> or plain <code class="ic">instanceof List</code>
        are legal, since the JVM can only confirm "this is some kind of List," not what it holds.</li>
      </ul>`
    }
  ],
  quiz: [
    {
      stem: "Which generic class declaration is syntactically correct for a simple container holding one item of any type?",
      code: null,
      options: [
        "public class Box<T> { private T item; }",
        "public class Box<type> { private type item; }",
        "public class Box(T) { private T item; }",
        "public class Box<T extends> { private T item; }",
        "public class Box { private <T> item; }"
      ],
      correct: 0,
      rationale: "A type parameter is declared in angle brackets right after the class name: `class Box<T>`."
    },
    {
      stem: "Given `Box<String> b = new Box<>();`, what is the compile-time type of `b.getItem()` if `getItem()` returns `T`?",
      code: null,
      options: [
        "Object",
        "String",
        "T",
        "Box",
        "Compile error"
      ],
      correct: 1,
      rationale: "For this specific instance, T is bound to String, so the compiler treats getItem()'s return type as String."
    },
    {
      stem: "Which declaration restricts `T` to only types that implement `Comparable<T>` (so you can call `compareTo`)?",
      code: null,
      options: [
        "<T implements Comparable<T>>",
        "<T extends Comparable<T>>",
        "<T: Comparable<T>>",
        "<Comparable<T> T>",
        "<T super Comparable<T>>"
      ],
      correct: 1,
      rationale: "Java always uses the keyword `extends` to bound a type parameter, even when bounding to an interface."
    },
    {
      stem: "Where does a generic method declare its own type parameter?",
      code: "public static <T> void printArray(T[] arr) {\n    for (T item : arr) {\n        System.out.println(item);\n    }\n}",
      options: [
        "After the method name, in parentheses.",
        "Right before the return type, in angle brackets.",
        "It can't - only classes can be generic.",
        "In the throws clause.",
        "As the first parameter."
      ],
      correct: 1,
      rationale: "A generic method's own `<T>` appears immediately before its return type: `static <T> void printArray(...)`."
    },
    {
      stem: "What happens if you try to write `new T[10]` inside a generic class `Box<T>`?",
      code: null,
      options: [
        "It works exactly like `new Object[10]`.",
        "Compile error - you cannot instantiate a generic array type directly.",
        "It creates an array of Integers by default.",
        "It only works if T extends Number.",
        "It throws a runtime ClassCastException."
      ],
      correct: 1,
      rationale: "Due to type erasure, the JVM doesn't know what T is at runtime, so `new T[...]` is disallowed by the compiler."
    },
    {
      stem: "Which parameter type accepts a List of ANY type (List<String>, List<Integer>, etc.) when you only need to read from it?",
      code: null,
      options: [
        "List<T>",
        "List<Object>",
        "List<?>",
        "List<Any>",
        "List<*>"
      ],
      correct: 2,
      rationale: "The wildcard `List<?>` means \"a list of some unknown type\" and can accept a list of any element type."
    },
    {
      stem: "Why can't you write `if (obj instanceof List<String>)` in Java?",
      code: null,
      options: [
        "Syntax error - instanceof only works on classes, not interfaces.",
        "Due to type erasure, generic type info isn't available at runtime, so you can only check `instanceof List<?>` or `instanceof List`.",
        "List<String> is a primitive type.",
        "You actually can - this is valid Java.",
        "instanceof never works with any collection."
      ],
      correct: 1,
      rationale: "Generic type parameters are erased at compile time, so at runtime the JVM only knows \"this is a List,\" not what it holds."
    },
    {
      stem: "Given the generic class below, which call is valid?",
      code: "public class NumberBox<T extends Number> {\n    private T value;\n    public NumberBox(T value) { this.value = value; }\n    public double doubleValue() { return value.doubleValue(); }\n}",
      options: [
        "new NumberBox<String>(\"5\")",
        "new NumberBox<Integer>(5)",
        "new NumberBox<Object>(new Object())",
        "new NumberBox<Boolean>(true)",
        "new NumberBox<>(\"hello\")"
      ],
      correct: 1,
      rationale: "T is bounded to `extends Number`; Integer is a subclass of Number, but String/Object/Boolean are not."
    }
  ]
},

{
  id: "u-collections",
  title: "Collections Framework",
  intro: "Java's built-in, ready-to-use data structures - when to reach for each one, and the one mistake (modifying a list mid-loop) that trips up almost everyone at least once.",
  lessons: [
    {
      id: "list-arraylist-linkedlist",
      heading: "The List interface: ArrayList vs. LinkedList",
      html: `<p>Both <code class="ic">ArrayList</code> and <code class="ic">LinkedList</code> are
      concrete implementations of the <code class="ic">List</code> interface - ordered, allowing
      duplicates. The practical difference is how they store data, which affects performance:</p>
      <ul>
        <li><strong>ArrayList</strong> - backed by a contiguous array, so
        <code class="ic">get(i)</code> is O(1) (direct indexing).</li>
        <li><strong>LinkedList</strong> - backed by a chain of nodes, so <code class="ic">get(i)</code>
        is O(n) (must walk the chain node by node from one end).</li>
      </ul>
      <p>An ArrayList also grows automatically: once its internal array fills up,
      <code class="ic">add()</code> allocates a bigger backing array behind the scenes and copies
      everything over - you never have to manage this yourself.</p>`,
      code: "import java.util.*;\n\nclass Main {\n    public static void main(String[] args) throws Exception {\n        List<String> names = new ArrayList<>();\n        names.add(\"Ann\");\n        names.add(\"Bo\");\n        System.out.println(names.get(0));  // O(1) direct index\n        System.out.println(names.size());\n    }\n}",
      output: "Ann\n2"
    },
    {
      id: "queue-interface",
      heading: "The Queue interface: FIFO access",
      html: `<p>A <code class="ic">Queue</code> models first-in-first-out (FIFO) access, using three
      key methods: <code class="ic">offer(x)</code> adds to the back,
      <code class="ic">poll()</code> removes and returns the front item, and
      <code class="ic">peek()</code> returns the front item WITHOUT removing it.</p>`,
      code: "import java.util.*;\n\nclass Main {\n    public static void main(String[] args) throws Exception {\n        Queue<Integer> q = new LinkedList<>();\n        q.offer(1);\n        q.offer(2);\n        q.offer(3);\n        System.out.println(q.poll());  // removes and returns the front\n        System.out.println(q.peek());  // just looks at the new front\n    }\n}",
      output: "1\n2"
    },
    {
      id: "safe-iteration",
      heading: "Iterator: the SAFE way to remove while looping",
      html: `<p>An <code class="ic">Iterator</code> gives you <code class="ic">hasNext()</code>,
      <code class="ic">next()</code>, and - crucially - its own
      <code class="ic">remove()</code>, which is the only safe way to delete an element while
      you're in the middle of looping over a collection.</p>`,
      code: "import java.util.*;\n\nclass Main {\n    public static void main(String[] args) throws Exception {\n        List<String> names = new ArrayList<>(List.of(\"Ann\", \"Bo\", \"Cy\"));\n        Iterator<String> it = names.iterator();\n        while (it.hasNext()) {\n            String n = it.next();\n            if (n.equals(\"Bo\")) {\n                it.remove(); // safe removal\n            }\n        }\n        System.out.println(names);\n    }\n}",
      output: "[Ann, Cy]"
    },
    {
      id: "concurrent-modification",
      heading: "ConcurrentModificationException",
      html: `<p>If you instead call the collection's OWN <code class="ic">remove()</code> (not the
      iterator's) during a for-each loop, Java detects that the list was structurally changed out
      from under the loop and throws <code class="ic">ConcurrentModificationException</code> -
      rather than silently producing wrong results. This is exactly why
      <code class="ic">Iterator.remove()</code> exists.</p>`,
      code: "import java.util.*;\n\nclass Main {\n    public static void main(String[] args) throws Exception {\n        List<String> names = new ArrayList<>(List.of(\"Ann\", \"Bo\", \"Cy\"));\n        for (String n : names) {\n            if (n.equals(\"Bo\")) {\n                names.remove(n); // ❌ unsafe during a for-each\n            }\n        }\n    }\n}",
      output: "Exception: ConcurrentModificationException"
    },
    {
      id: "common-methods-sets",
      heading: "Common Collection methods, and List vs. Set",
      html: `<p>Across almost every collection type you'll use
      <code class="ic">size()</code> (element count - NOT <code class="ic">.length</code>, which is
      for arrays), <code class="ic">add()</code>, <code class="ic">remove()</code>,
      <code class="ic">get()</code>, and <code class="ic">contains()</code>.</p>
      <p>The key behavioral difference between <code class="ic">List</code> and
      <code class="ic">Set</code>: a List preserves insertion order and allows duplicates; a Set
      enforces uniqueness (no duplicates) and isn't guaranteed to preserve order, depending on the
      specific implementation.</p>`
    }
  ],
  quiz: [
    {
      stem: "Which interface do both ArrayList and LinkedList implement?",
      code: null,
      options: [
        "Set",
        "List",
        "Map",
        "Queue only",
        "Iterable only, not List"
      ],
      correct: 1,
      rationale: "Both are concrete implementations of the List interface (LinkedList also implements Deque/Queue, but List is the shared one here)."
    },
    {
      stem: "What is the main practical difference between ArrayList and LinkedList for *random access* (get(i))?",
      code: null,
      options: [
        "ArrayList is O(1) (direct index); LinkedList is O(n) (must walk the chain).",
        "They're both O(1).",
        "They're both O(n).",
        "ArrayList is O(n); LinkedList is O(1).",
        "Random access isn't supported by either."
      ],
      correct: 0,
      rationale: "ArrayList stores elements in a contiguous array (direct indexing); LinkedList must traverse node by node."
    },
    {
      stem: "What does `names` contain after this code runs?",
      code: "List<String> names = new ArrayList<>(List.of(\"Ann\", \"Bo\", \"Cy\"));\nIterator<String> it = names.iterator();\nwhile (it.hasNext()) {\n    String n = it.next();\n    if (n.equals(\"Bo\")) {\n        it.remove();\n    }\n}",
      options: [
        "[Ann, Bo, Cy] (unchanged)",
        "[Ann, Cy]",
        "[Ann]",
        "Throws ConcurrentModificationException",
        "[Bo]"
      ],
      correct: 1,
      rationale: "Iterator.remove() is the safe way to remove an element mid-iteration, leaving [Ann, Cy]."
    },
    {
      stem: "What happens when the code below runs?",
      code: "for (String n : names) {\n    if (n.equals(\"Bo\")) {\n        names.remove(n);\n    }\n}",
      options: [
        "Nothing - this is the correct way to remove while iterating.",
        "Throws ConcurrentModificationException because the list is structurally modified during a for-each loop.",
        "This only works for LinkedList, not ArrayList.",
        "It silently skips the removal.",
        "It removes every element instead of just \"Bo\"."
      ],
      correct: 1,
      rationale: "Calling the collection's own remove() during a for-each (instead of the iterator's remove()) throws ConcurrentModificationException."
    },
    {
      stem: "What is printed by the code below?",
      code: "Queue<Integer> q = new LinkedList<>();\nq.offer(1);\nq.offer(2);\nq.offer(3);\nSystem.out.println(q.poll());\nSystem.out.println(q.peek());",
      options: [
        "1 then 1",
        "1 then 2",
        "3 then 2",
        "1 then 3",
        "3 then 1"
      ],
      correct: 1,
      rationale: "poll() removes and returns the front (1); peek() then returns the new front (2) without removing it."
    },
    {
      stem: "Which Collection method returns the number of elements currently stored?",
      code: null,
      options: [
        "length()",
        "length (a field)",
        "size()",
        "count()",
        "getSize()"
      ],
      correct: 2,
      rationale: "Java Collections use `size()`; arrays use `.length`, but Collections use the `size()` method."
    },
    {
      stem: "What's the key behavioral difference between a List and a Set?",
      code: null,
      options: [
        "A List allows duplicates and preserves insertion order; a Set does not allow duplicates.",
        "A Set allows duplicates; a List does not.",
        "They are identical interfaces.",
        "A List can only hold numbers.",
        "A Set is always sorted; a List never is."
      ],
      correct: 0,
      rationale: "Lists are ordered and allow duplicate elements; Sets enforce uniqueness (and are not guaranteed ordered, depending on implementation)."
    },
    {
      stem: "An ArrayList's internal array becomes full. What happens when you call `add()` one more time?",
      code: null,
      options: [
        "A compile error occurs.",
        "It throws an exception immediately.",
        "It automatically allocates a larger internal array and copies the existing elements over.",
        "It silently discards the new element.",
        "It converts itself into a LinkedList."
      ],
      correct: 2,
      rationale: "ArrayList grows dynamically: when full, it allocates a bigger backing array (often double the size) and copies everything over."
    }
  ]
},

{
  id: "u-recursion",
  title: "Recursion",
  intro: "Solving a problem by having a method call itself on a smaller version of the same problem, until it's simple enough to answer directly.",
  lessons: [
    {
      id: "base-case-recursive-case",
      heading: "Base case and recursive case",
      html: `<p>Every correct recursive method needs exactly two parts: a <strong>base case</strong>
      (a condition simple enough to answer directly, with no further recursive calls - this is what
      stops the recursion) and a <strong>recursive case</strong> (where the method calls itself on
      a smaller/simpler version of the problem, moving it closer to the base case).</p>`,
      code: "class Main {\n    public static int fact(int n) {\n        if (n <= 1) {        // base case\n            return 1;\n        }\n        return n * fact(n - 1); // recursive case\n    }\n\n    public static void main(String[] args) throws Exception {\n        System.out.println(fact(4));\n    }\n}",
      output: "24"
    },
    {
      id: "tracing-the-stack",
      heading: "Tracing recursion: each call gets its own stack frame",
      html: `<p>Every call to a method - recursive or not - gets its own private "stack frame"
      holding its own parameters and local variables. For <code class="ic">fact(4)</code>, at the
      deepest point (right as <code class="ic">fact(1)</code> hits the base case), ALL of
      <code class="ic">fact(4)</code>, <code class="ic">fact(3)</code>, <code class="ic">fact(2)</code>,
      and <code class="ic">fact(1)</code> are simultaneously sitting on the call stack, each waiting
      for the next one to finish and return.</p>`,
      code: "class Main {\n    public static int fact(int n) {\n        System.out.println(\"fact(\" + n + \") called\");\n        if (n <= 1) return 1;\n        int result = n * fact(n - 1);\n        System.out.println(\"fact(\" + n + \") returns \" + result);\n        return result;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(\"Answer: \" + fact(4));\n    }\n}",
      output: "fact(4) called\nfact(3) called\nfact(2) called\nfact(1) called\nfact(2) returns 2\nfact(3) returns 6\nfact(4) returns 24\nAnswer: 24"
    },
    {
      id: "classic-examples",
      heading: "Classic examples: Fibonacci and summing an array",
      html: `<p>Two more patterns worth knowing cold. Fibonacci has TWO recursive calls per step
      (not one), and array-summing recursion typically carries an index parameter to track
      progress through the array - its base case is reaching the end of the array.</p>`,
      code: "class Main {\n    public static int fib(int n) {\n        if (n <= 1) return n;                 // base case\n        return fib(n - 1) + fib(n - 2);        // two recursive calls\n    }\n\n    public static int sum(int[] arr, int i) {\n        if (i == arr.length) return 0;         // base case: ran off the end\n        return arr[i] + sum(arr, i + 1);       // recursive case\n    }\n\n    public static void main(String[] args) throws Exception {\n        System.out.println(fib(5));\n        System.out.println(sum(new int[]{2, 4, 6}, 0));\n    }\n}",
      output: "5\n12"
    },
    {
      id: "missing-base-case",
      heading: "Missing base case: infinite recursion and StackOverflowError",
      html: `<p>If a recursive method's base case is missing, unreachable, or simply never gets hit
      due to a logic bug, the method keeps calling itself forever. Since every call needs its own
      stack frame and the stack has a fixed, finite size, this eventually exhausts all available
      stack memory and crashes with a <code class="ic">StackOverflowError</code> - it doesn't loop
      forever "for free"; it runs out of memory.</p>`,
      code: "class Main {\n    public static int mystery(int n) {\n        return n * mystery(n - 1); // no base case at all!\n    }\n\n    public static void main(String[] args) throws Exception {\n        mystery(5); // keeps calling itself - n keeps decreasing forever\n    }\n}",
      output: "Exception: StackOverflowError (eventually, once the call stack is exhausted)"
    },
    {
      id: "recursion-vs-iteration",
      heading: "Recursion and iteration are equally powerful",
      html: `<p>Any algorithm written recursively can also be rewritten using a loop instead (and
      vice versa) - the two approaches are equally powerful, just different ways of expressing
      repetition. Recursion is not automatically faster, and it still fundamentally relies on the
      call stack, same as any other method call.</p>`
    }
  ],
  quiz: [
    {
      stem: "Every correct recursive method must have at least one:",
      code: null,
      options: [
        "Loop",
        "Base case that stops the recursion",
        "Static variable",
        "Return type of void",
        "Private constructor"
      ],
      correct: 1,
      rationale: "Without a base case, the method would call itself forever."
    },
    {
      stem: "What does `fact(4)` return?",
      code: "public static int fact(int n) {\n    if (n <= 1) {\n        return 1;\n    }\n    return n * fact(n - 1);\n}",
      options: [
        "4",
        "10",
        "24",
        "120",
        "Infinite recursion"
      ],
      correct: 2,
      rationale: "fact(4) = 4 × fact(3) = 4×3×fact(2) = 4×3×2×fact(1) = 4×3×2×1 = 24."
    },
    {
      stem: "For `fact(4)` above, how many total stack frames (calls to fact) exist at the deepest point, just before any return?",
      code: null,
      options: [
        "1",
        "2",
        "3",
        "4",
        "5"
      ],
      correct: 3,
      rationale: "fact(4), fact(3), fact(2), and fact(1) are all on the stack at once, right when fact(1) hits the base case - 4 frames."
    },
    {
      stem: "What happens when you call `mystery(5)` below?",
      code: "public static int mystery(int n) {\n    return n * mystery(n - 1);\n}",
      options: [
        "Returns 120",
        "Returns 0",
        "Compile error: missing base case",
        "Runs until a StackOverflowError, since there is no base case to stop it.",
        "Returns 5"
      ],
      correct: 3,
      rationale: "There is no condition that stops the recursion, so it keeps calling itself (n keeps decreasing forever) until the stack overflows."
    },
    {
      stem: "What is `fib(5)`?",
      code: "public static int fib(int n) {\n    if (n <= 1) return n;\n    return fib(n - 1) + fib(n - 2);\n}",
      options: [
        "3",
        "5",
        "8",
        "13",
        "4"
      ],
      correct: 1,
      rationale: "The Fibonacci sequence starting at fib(0) is 0, 1, 1, 2, 3, 5, ... so fib(5) = 5."
    },
    {
      stem: "Which statement about recursion is TRUE?",
      code: null,
      options: [
        "Recursion is always faster than an equivalent loop.",
        "Every recursive method can be rewritten using iteration (a loop) instead.",
        "Recursive methods never use the call stack.",
        "Java does not support recursion.",
        "A recursive method can never return a value."
      ],
      correct: 1,
      rationale: "Recursion and iteration are equally powerful - anything written recursively can also be written with a loop (and vice versa)."
    },
    {
      stem: "What does `sum(new int[]{2, 4, 6}, 0)` return?",
      code: "public static int sum(int[] arr, int i) {\n    if (i == arr.length) {\n        return 0;\n    }\n    return arr[i] + sum(arr, i + 1);\n}",
      options: [
        "0",
        "2",
        "6",
        "12",
        "Compile error"
      ],
      correct: 3,
      rationale: "sum adds arr[0] + arr[1] + arr[2] recursively = 2 + 4 + 6 = 12."
    },
    {
      stem: "What is the most likely result of calling a recursive method whose base case is never actually reached (a logic bug)?",
      code: null,
      options: [
        "The JVM automatically detects and fixes it.",
        "It returns null.",
        "A StackOverflowError is eventually thrown once the call stack is exhausted.",
        "It becomes an infinite loop that never uses any memory.",
        "A compile-time error is reported."
      ],
      correct: 2,
      rationale: "Each unfinished recursive call keeps its own stack frame; with no base case, frames pile up until memory runs out."
    }
  ]
},

{
  id: "u-sorting-searching",
  title: "Sorting and Searching",
  intro: "Three classic, simple sorting algorithms you trace by hand, plus the crucial difference in speed between searching a sorted vs. unsorted array.",
  lessons: [
    {
      id: "bubble-sort",
      heading: "Bubble sort",
      html: `<p>Bubble sort repeatedly steps through the array, swapping any <strong>adjacent</strong>
      pair of elements that's out of order. Each full pass "bubbles" the largest remaining value
      all the way to the end.</p>`,
      code: "import java.util.Arrays;\n\nclass Main {\n    public static void main(String[] args) {\n        int[] arr = {5, 2, 4, 1};\n        // one single pass of bubble sort: compare + swap each adjacent pair\n        for (int i = 0; i < arr.length - 1; i++) {\n            if (arr[i] > arr[i + 1]) {\n                int temp = arr[i];\n                arr[i] = arr[i + 1];\n                arr[i + 1] = temp;\n            }\n            System.out.println(Arrays.toString(arr));\n        }\n    }\n}",
      output: "[2, 5, 4, 1]\n[2, 4, 5, 1]\n[2, 4, 1, 5]"
    },
    {
      id: "selection-sort",
      heading: "Selection sort",
      html: `<p>Selection sort repeatedly scans the <strong>unsorted remainder</strong> of the array
      to find its minimum (or maximum) value, then swaps that value into its correct position at
      the front of the unsorted section. One value gets locked into its final place per pass.</p>`
    },
    {
      id: "insertion-sort",
      heading: "Insertion sort",
      html: `<p>Insertion sort grows a sorted section one element at a time: it takes the next
      element and inserts it into its correct position among the already-sorted elements before it,
      shifting larger values over to make room.</p>`
    },
    {
      id: "linear-search",
      heading: "Linear search",
      html: `<p>Linear search checks every element in order until it finds a match (or reaches the
      end). It works on ANY array, sorted or not, but takes <code class="ic">O(n)</code> time in
      the worst case - up to n comparisons for n elements.</p>`
    },
    {
      id: "binary-search",
      heading: "Binary search",
      html: `<p>Binary search is dramatically faster, but requires the array to be
      <strong>sorted</strong> first. Each comparison looks at the middle of the current range and
      eliminates HALF of the remaining possibilities, giving <code class="ic">O(log n)</code> time -
      for a sorted array of 1,000,000 elements, that's roughly only 20 comparisons in the worst
      case, versus up to 1,000,000 for linear search.</p>`,
      code: "class Main {\n    public static void main(String[] args) {\n        int[] arr = {2, 5, 8, 12, 16, 23, 38, 56, 72, 91};\n        int target = 23;\n        int lo = 0, hi = arr.length - 1;\n\n        while (lo <= hi) {\n            int mid = (lo + hi) / 2;\n            System.out.println(\"Checking index \" + mid + \" (value \" + arr[mid] + \")\");\n            if (arr[mid] == target) {\n                System.out.println(\"Found \" + target + \" at index \" + mid);\n                break;\n            } else if (arr[mid] < target) {\n                lo = mid + 1;\n            } else {\n                hi = mid - 1;\n            }\n        }\n    }\n}",
      output: "Checking index 4 (value 16)\nChecking index 7 (value 56)\nChecking index 5 (value 23)\nFound 23 at index 5"
    }
  ],
  quiz: [
    {
      stem: "Bubble sort works by:",
      code: null,
      options: [
        "Repeatedly selecting the minimum remaining element and moving it to the front.",
        "Repeatedly swapping adjacent elements that are out of order, letting large values \"bubble\" to the end.",
        "Dividing the array in half, sorting each half, then merging.",
        "Picking a pivot and partitioning around it.",
        "Inserting each new element into its correct position among the already-sorted elements before it."
      ],
      correct: 1,
      rationale: "Bubble sort's defining move is swapping adjacent out-of-order pairs, pass after pass."
    },
    {
      stem: "Selection sort works by:",
      code: null,
      options: [
        "Swapping adjacent out-of-order elements repeatedly.",
        "Repeatedly finding the minimum (or maximum) of the unsorted remainder and swapping it into place.",
        "Recursively dividing the array and merging sorted halves.",
        "Inserting each element into its correct position among the elements before it.",
        "Randomly shuffling until sorted."
      ],
      correct: 1,
      rationale: "Each pass of selection sort scans the unsorted remainder for the smallest value and swaps it into position."
    },
    {
      stem: "Insertion sort works by:",
      code: null,
      options: [
        "Finding the global minimum first, always.",
        "Dividing and conquering recursively.",
        "Taking each element in turn and inserting it into its correct position among the already-sorted elements before it.",
        "Comparing only the first and last elements.",
        "Bubbling the largest element to the front."
      ],
      correct: 2,
      rationale: "Insertion sort grows a sorted prefix one element at a time, shifting larger elements over to make room."
    },
    {
      stem: "What does the array look like after just the FIRST full pass of bubble sort (adjacent swaps, left to right)?",
      code: "Array: [5, 2, 4, 1]",
      options: [
        "[1, 2, 4, 5]",
        "[2, 4, 1, 5]",
        "[2, 5, 4, 1]",
        "[5, 2, 4, 1]",
        "[1, 5, 2, 4]"
      ],
      correct: 1,
      rationale: "(5,2)→swap→[2,5,4,1]; (5,4)→swap→[2,4,5,1]; (5,1)→swap→[2,4,1,5] - the largest value (5) \"bubbles\" all the way to the end."
    },
    {
      stem: "Binary search requires the array to be:",
      code: null,
      options: [
        "Of even length",
        "Sorted",
        "All positive numbers",
        "Smaller than 100 elements",
        "A LinkedList, not an array"
      ],
      correct: 1,
      rationale: "Binary search relies on being able to rule out half the remaining range each step - that only works on sorted data."
    },
    {
      stem: "What is the time complexity of binary search on an array of n elements?",
      code: null,
      options: [
        "O(1)",
        "O(n)",
        "O(log n)",
        "O(n log n)",
        "O(n^2)"
      ],
      correct: 2,
      rationale: "Each comparison eliminates half of the remaining search space, giving logarithmic time."
    },
    {
      stem: "Using binary search on the sorted array below, which index does the FIRST comparison check (0-indexed)?",
      code: "Array (sorted, length 10): [2, 5, 8, 12, 16, 23, 38, 56, 72, 91]\nTarget: 23",
      options: [
        "Index 0",
        "Index 9",
        "Index 4 or 5 (the middle)",
        "Index 23",
        "It checks every index in order"
      ],
      correct: 2,
      rationale: "Binary search always starts at the middle of the current range; for indices 0-9, that's index 4 (using integer division of (0+9)/2)."
    },
    {
      stem: "Which is the worst-case time complexity shared by bubble sort, selection sort, AND insertion sort?",
      code: null,
      options: [
        "O(log n)",
        "O(n)",
        "O(n log n)",
        "O(n^2)",
        "O(1)"
      ],
      correct: 3,
      rationale: "All three simple sorting algorithms degrade to roughly n² comparisons/swaps in the worst case."
    }
  ]
},

{
  id: "u-big-o",
  title: "Complexity and Big-O",
  intro: "A way to talk about how an algorithm's running time grows as its input gets larger - independent of any one computer's raw speed.",
  lessons: [
    {
      id: "what-big-o-means",
      heading: "What Big-O actually describes",
      html: `<p>Big-O describes <strong>how an algorithm's running time grows as the input size n
      grows very large</strong> - it is NOT a measurement of exact seconds on any particular
      computer. Two algorithms with the same Big-O can still have very different real-world speeds,
      but one with a "better" Big-O will always eventually win for a large enough input.</p>
      <p>From best (slowest-growing) to worst (fastest-growing), the common classes are:
      <code class="ic">O(1)</code> &lt; <code class="ic">O(log n)</code> &lt;
      <code class="ic">O(n)</code> &lt; <code class="ic">O(n log n)</code> &lt;
      <code class="ic">O(n²)</code> &lt; <code class="ic">O(2ⁿ)</code>.</p>`
    },
    {
      id: "loops-and-complexity",
      heading: "Reading complexity directly from loops",
      html: `<p>A single loop that runs n times is <code class="ic">O(n)</code>. Nested loops, each
      running n times, multiply together: an outer loop of n iterations containing an inner loop of
      n iterations is n × n = <code class="ic">O(n²)</code>.</p>`,
      code: "class Main {\n    public static void main(String[] args) {\n        int n = 5;\n\n        // O(n): one loop\n        for (int i = 0; i < n; i++) {\n            System.out.println(i);\n        }\n\n        // O(n^2): nested loops\n        for (int i = 0; i < n; i++) {\n            for (int j = 0; j < n; j++) {\n                System.out.print(i + \"\" + j + \" \");\n            }\n        }\n    }\n}",
      output: "0\n1\n2\n3\n4\n00 01 02 03 04 10 11 12 13 14 20 21 22 23 24 30 31 32 33 34 40 41 42 43 44 "
    },
    {
      id: "merge-sort-n-log-n",
      heading: "Merge sort: O(n log n) beats O(n²) at scale",
      html: `<p>Merge sort repeatedly splits the array in half (that's the "log n" part - only about
      log₂(n) levels of splitting) and merges all elements back together at each level (that's
      the "n" part). The combined <code class="ic">O(n log n)</code> grows MUCH more slowly than
      <code class="ic">O(n²)</code> as n gets large, which is exactly why merge sort is
      preferred over bubble/selection/insertion sort for big datasets - not because it uses less
      memory or skips recursion, but purely because of how much more slowly its operation count
      grows.</p>`
    },
    {
      id: "why-it-matters",
      heading: "Why this matters in practice",
      html: `<p>Concretely: binary search on a sorted array of 1,000,000 elements needs roughly
      log₂(1,000,000) ≈ 20 comparisons in the worst case - versus up to 1,000,000 for a
      linear scan. That gap is the entire reason Big-O is worth learning: it predicts which
      algorithm will still feel instant, and which will visibly slow down, as your data grows.</p>`
    }
  ],
  quiz: [
    {
      stem: "Which of these growth rates is SLOWEST growing (best) as n gets large?",
      code: null,
      options: [
        "O(n^2)",
        "O(n log n)",
        "O(log n)",
        "O(n)",
        "O(2^n)"
      ],
      correct: 2,
      rationale: "Among these options, O(log n) grows the most slowly as n increases."
    },
    {
      stem: "What is the time complexity of the loop below?",
      code: "for (int i = 0; i < n; i++) {\n    System.out.println(i);\n}",
      options: [
        "O(1)",
        "O(log n)",
        "O(n)",
        "O(n^2)",
        "O(n!)"
      ],
      correct: 2,
      rationale: "A single loop that runs n times is O(n)."
    },
    {
      stem: "What is the time complexity of the nested loop below?",
      code: "for (int i = 0; i < n; i++) {\n    for (int j = 0; j < n; j++) {\n        System.out.println(i + j);\n    }\n}",
      options: [
        "O(n)",
        "O(2n)",
        "O(n^2)",
        "O(n log n)",
        "O(log n)"
      ],
      correct: 2,
      rationale: "The inner loop runs n times for each of the outer loop's n iterations: n × n = O(n²)."
    },
    {
      stem: "What is merge sort's time complexity?",
      code: null,
      options: [
        "O(n)",
        "O(n^2)",
        "O(n log n)",
        "O(log n)",
        "O(1)"
      ],
      correct: 2,
      rationale: "Merge sort splits the array in half repeatedly (log n levels) and merges all elements at each level (O(n) per level)."
    },
    {
      stem: "Why is merge sort generally preferred over bubble/selection/insertion sort for LARGE datasets?",
      code: null,
      options: [
        "It uses less memory.",
        "O(n log n) grows much more slowly than O(n^2) as n gets large.",
        "It doesn't require recursion.",
        "It only works on already-sorted data.",
        "It's the only stable sort."
      ],
      correct: 1,
      rationale: "For large n, O(n log n) completes dramatically fewer operations than O(n²)."
    },
    {
      stem: "Which ordering correctly lists these from slowest-growing (best) to fastest-growing (worst)?",
      code: null,
      options: [
        "O(1) < O(log n) < O(n) < O(n^2)",
        "O(n^2) < O(n) < O(log n) < O(1)",
        "O(1) < O(n^2) < O(n) < O(log n)",
        "They all grow at the same rate.",
        "O(log n) < O(1) < O(n) < O(n^2)"
      ],
      correct: 0,
      rationale: "From best to worst: constant, logarithmic, linear, quadratic - O(1) < O(log n) < O(n) < O(n²)."
    },
    {
      stem: "In Big-O analysis, what do we usually care about most?",
      code: null,
      options: [
        "The exact runtime in seconds on a specific computer.",
        "How the runtime grows as the input size n grows very large.",
        "The amount of code written.",
        "The programmer's typing speed.",
        "The number of variables declared."
      ],
      correct: 1,
      rationale: "Big-O is about asymptotic growth rate, independent of any particular machine's raw speed."
    },
    {
      stem: "For a sorted array of 1,000,000 elements, roughly how many comparisons does binary search need in the worst case?",
      code: null,
      options: [
        "About 1,000,000 as well",
        "About 500,000",
        "About 20",
        "About 1",
        "About 1,000"
      ],
      correct: 2,
      rationale: "log₂(1,000,000) ≈ 20 - a dramatic improvement over linear search's up-to-1,000,000 comparisons."
    }
  ]
},

{
  id: "u-strings-io-lambda",
  title: "Strings, I/O and Lambda Expressions",
  intro: "The last stretch before finals: String immutability and StringBuilder, reading keyboard input, and a first, practical taste of functional-style Java with lambdas.",
  lessons: [
    {
      id: "string-immutability",
      heading: "Strings are immutable",
      html: `<p>A <code class="ic">String</code> object can <strong>never be changed</strong> once
      created. Methods like <code class="ic">concat()</code> or <code class="ic">substring()</code>
      don't modify the original - they always return a brand-new String. If you don't capture that
      return value (by reassigning the variable), the "change" is simply lost.</p>
      <p>Also remember: <code class="ic">==</code> compares <strong>references</strong> (are these
      the literal same object in memory?), while <code class="ic">.equals()</code> compares
      <strong>content</strong>. Always use <code class="ic">.equals()</code> for Strings.</p>`,
      code: "class Main {\n    public static void main(String[] args) throws Exception {\n        String s = \"Hello\";\n        s.concat(\" World\");      // return value is thrown away!\n        System.out.println(s);   // s itself was never reassigned\n\n        String a = new String(\"hi\");\n        String b = new String(\"hi\");\n        System.out.println(a == b);       // reference comparison\n        System.out.println(a.equals(b));  // content comparison\n    }\n}",
      output: "Hello\nfalse\ntrue"
    },
    {
      id: "stringbuilder",
      heading: "StringBuilder: mutating one buffer in place",
      html: `<p>Because Strings are immutable, repeated concatenation with <code class="ic">+=</code>
      inside a loop is wasteful - EVERY <code class="ic">+=</code> silently creates an entirely new
      String object. <code class="ic">StringBuilder</code> instead mutates one internal buffer in
      place, which is dramatically cheaper when building up text across many steps.</p>`,
      code: "class Main {\n    public static void main(String[] args) throws Exception {\n        StringBuilder sb = new StringBuilder();\n        for (int i = 0; i < 3; i++) {\n            sb.append(i).append(\",\");\n        }\n        System.out.println(sb.toString());\n    }\n}",
      output: "0,1,2,"
    },
    {
      id: "scanner-input",
      heading: "Scanner: reading keyboard input",
      html: `<p><code class="ic">Scanner</code> (from <code class="ic">new Scanner(System.in)</code>)
      is the standard, go-to class for reading user input from the keyboard, with methods like
      <code class="ic">nextInt()</code>, <code class="ic">nextDouble()</code>, and
      <code class="ic">nextLine()</code> for different input types.</p>`,
      code: "import java.util.*;\n\nclass Main {\n    public static void main(String[] args) throws Exception {\n        Scanner scnr = new Scanner(System.in);\n        System.out.print(\"Enter your age: \");\n        int age = scnr.nextInt();\n        System.out.println(\"You are \" + age + \" years old.\");\n    }\n}",
      output: "Enter your age: (waits for keyboard input, then echoes it back)"
    },
    {
      id: "lambda-expressions",
      heading: "Lambda expressions and functional interfaces",
      html: `<p>A <strong>functional interface</strong> is any interface with EXACTLY ONE abstract
      method (like <code class="ic">Runnable</code>'s <code class="ic">run()</code>). A
      <strong>lambda expression</strong> is a compact, inline way to supply the body for that one
      method, without writing a whole separate class.</p>
      <p>Common functional interfaces you'll see constantly: <code class="ic">Runnable</code>
      (no args, no return), and <code class="ic">Comparator&lt;T&gt;</code> (compares two values,
      often passed straight to <code class="ic">list.sort(...)</code>).</p>`,
      code: "import java.util.*;\n\nclass Main {\n    public static void main(String[] args) throws Exception {\n        Runnable r = () -> System.out.println(\"Running!\");\n        r.run();\n\n        List<String> names = new ArrayList<>(List.of(\"Charlie\", \"Al\", \"Bob\"));\n        names.sort((a, b) -> a.length() - b.length()); // lambda as a Comparator\n        System.out.println(names);\n    }\n}",
      output: "Running!\n[Al, Bob, Charlie]"
    },
    {
      id: "foreach-lambda",
      heading: "Collection.forEach(lambda)",
      html: `<p>Collections have a built-in <code class="ic">forEach(lambda)</code> method that
      applies your lambda to every element in turn - a quick, compact alternative to writing a full
      for-each loop when the action is simple.</p>`,
      code: "import java.util.*;\n\nclass Main {\n    public static void main(String[] args) throws Exception {\n        List<Integer> nums = List.of(1, 2, 3);\n        nums.forEach(n -> System.out.print(n * 2 + \" \"));\n    }\n}",
      output: "2 4 6 "
    }
  ],
  quiz: [
    {
      stem: "What is printed by the code below?",
      code: "String s = \"Hello\";\ns.concat(\" World\");\nSystem.out.println(s);",
      options: [
        "Hello World",
        "Hello",
        "World",
        "Compile error",
        "Hello  World (extra space)"
      ],
      correct: 1,
      rationale: "Strings are immutable - concat() returns a brand-new String, but s itself was never reassigned, so it's still \"Hello\"."
    },
    {
      stem: "Why is StringBuilder generally preferred over repeated String concatenation (+=) inside a loop?",
      code: null,
      options: [
        "StringBuilder is immutable, just like String.",
        "Each String += creates a brand new String object, which is wasteful in a loop; StringBuilder mutates one buffer in place.",
        "StringBuilder can only hold numbers.",
        "There's no real difference.",
        "String += is actually faster."
      ],
      correct: 1,
      rationale: "Repeated String += allocates a new String every single time; StringBuilder grows one internal buffer instead."
    },
    {
      stem: "What is printed by the code below?",
      code: "Runnable r = () -> System.out.println(\"Running!\");\nr.run();",
      options: [
        "Nothing - the lambda is never executed.",
        "Running!",
        "Compile error: Runnable cannot be a lambda.",
        "r.run (literally)",
        "() -> System.out.println(\"Running!\")"
      ],
      correct: 1,
      rationale: "Runnable is a functional interface (one abstract method, run()); the lambda supplies its body, and calling r.run() executes it."
    },
    {
      stem: "What does the code below print?",
      code: "List<String> names = new ArrayList<>(List.of(\"Charlie\", \"Al\", \"Bob\"));\nnames.sort((a, b) -> a.length() - b.length());\nSystem.out.println(names);",
      options: [
        "[Al, Bob, Charlie]",
        "[Charlie, Al, Bob] (unchanged)",
        "[Bob, Al, Charlie]",
        "[Charlie, Bob, Al]",
        "Compile error"
      ],
      correct: 0,
      rationale: "The lambda compares by string length (Al=2, Bob=3, Charlie=7), sorting shortest to longest."
    },
    {
      stem: "Which kind of interface must a lambda expression implement in order to be assignable to a variable?",
      code: null,
      options: [
        "Any interface with any number of abstract methods.",
        "A functional interface - one with exactly one abstract method.",
        "Comparable only.",
        "Runnable only.",
        "Lambdas can't implement interfaces."
      ],
      correct: 1,
      rationale: "A lambda's body supplies the implementation for exactly one abstract method, so its target type must be a functional interface."
    },
    {
      stem: "What is printed by the code below?",
      code: "List<Integer> nums = List.of(1, 2, 3);\nnums.forEach(n -> System.out.print(n * 2 + \" \"));",
      options: [
        "1 2 3 ",
        "2 4 6 ",
        "1 4 9 ",
        "3 6 9 ",
        "Compile error"
      ],
      correct: 1,
      rationale: "forEach applies the lambda to each element, printing double each value: 2, 4, 6."
    },
    {
      stem: "What is printed by the code below?",
      code: "String a = new String(\"hi\");\nString b = new String(\"hi\");\nSystem.out.println(a == b);\nSystem.out.println(a.equals(b));",
      options: [
        "true, true",
        "false, false",
        "true, false",
        "false, true",
        "Compile error"
      ],
      correct: 3,
      rationale: "`new String(...)` forces two distinct objects, so == (reference comparison) is false; .equals() compares content, which matches - true."
    },
    {
      stem: "Which class is most commonly used to read user input from the keyboard in Java?",
      code: null,
      options: [
        "FileReader",
        "Scanner",
        "StringBuilder",
        "BufferedImage",
        "Comparator"
      ],
      correct: 1,
      rationale: "`new Scanner(System.in)` is the standard way to read keyboard input in Java."
    }
  ]
},

{
  id: "u-challenges",
  title: "Challenges: From the Real Course",
  intro: "Eight problems pulled straight from this semester's actual GMU CS 211 labs (Lab05, Lab07, Lab08, Lab09, Lab10, Lab11, Lab12, and Lab13) - verified against my own real Gradescope submissions, trimmed to one short, self-contained, single-concept file each. Most of each file is already given and working; only one or two methods are left as a TODO, so you can focus on exactly the concept the lab was teaching. Edit it, press Run, and compare your output to the example before checking how close you are.",
  lessons: [
    {
      id: "animal-kingdom",
      heading: "Challenge: The Animal Kingdom",
      html: `<p><strong>Inspired by:</strong> CS 211 Lab05 - Inheritance and Polymorphism.</p>
      <p><code class="ic">Animal</code> is the base class, fully working below. <code class="ic">Owl</code> and <code class="ic">Monkey</code> both extend it: each one <strong>overrides</strong> some of Animal's methods to behave differently, but anything it <em>doesn't</em> override - like <code class="ic">printInfo()</code> and <code class="ic">printSleepInfo()</code> - still works automatically, inherited as-is from the parent. <code class="ic">Monkey</code> also adds a brand-new method, <code class="ic">printClimb()</code>, that <code class="ic">Animal</code> never had at all.</p>
      <p>Fill in the four TODO method bodies so each one prints exactly the message described in its comment. Notice that <code class="ic">Monkey</code> never overrides <code class="ic">printRoam()</code> - so "Harambe walks around" should come straight from the inherited <code class="ic">Animal</code> version, with no code of your own.</p>
      <pre class="challenge-expected">Buddy is a(n) Animal.
Animals sleep during night
Buddy walks around
Chomp Chomp
Hedwig is a(n) Owl.
Owls sleep during day
This owl flies around.
You give this owl some mice.
Harambe is a(n) Monkey.
Monkeys sleep during night
Harambe walks around
You give this monkey some bananas
This monkey climbs a tree!</pre>`,
      code: "class Animal {\n    private boolean nocturnal;\n    private String type;\n    private String name;\n\n    public Animal(boolean nocturnal, String type, String name) {\n        this.nocturnal = nocturnal;\n        this.type = type;\n        this.name = name;\n    }\n\n    public void printFeed() {\n        System.out.println(\"Chomp Chomp\");\n    }\n\n    public void printSleepInfo() {\n        if (nocturnal) {\n            System.out.println(type + \"s sleep during day\");\n        } else {\n            System.out.println(type + \"s sleep during night\");\n        }\n    }\n\n    public void printInfo() {\n        System.out.println(name + \" is a(n) \" + type + \".\");\n    }\n\n    public void printRoam() {\n        System.out.println(name + \" walks around\");\n    }\n}\n\nclass Monkey extends Animal {\n    public Monkey(boolean nocturnal, String type, String name) {\n        super(nocturnal, type, name);\n    }\n\n    // TODO: override printFeed() to print exactly: You give this monkey some bananas\n    @Override\n    public void printFeed() {\n    }\n\n    // TODO: add a NEW method (not an override - Animal has no printClimb) that\n    // prints exactly: This monkey climbs a tree!\n    public void printClimb() {\n    }\n}\n\nclass Owl extends Animal {\n    public Owl(boolean nocturnal, String type, String name) {\n        super(nocturnal, type, name);\n    }\n\n    // TODO: override printRoam() to print exactly: This owl flies around.\n    @Override\n    public void printRoam() {\n    }\n\n    // TODO: override printFeed() to print exactly: You give this owl some mice.\n    @Override\n    public void printFeed() {\n    }\n}\n\nclass Main {\n    public static void main(String[] args) {\n        Animal animal = new Animal(false, \"Animal\", \"Buddy\");\n        animal.printInfo();\n        animal.printSleepInfo();\n        animal.printRoam();\n        animal.printFeed();\n\n        Owl owl = new Owl(true, \"Owl\", \"Hedwig\");\n        owl.printInfo();\n        owl.printSleepInfo();\n        owl.printRoam();\n        owl.printFeed();\n\n        Monkey monkey = new Monkey(false, \"Monkey\", \"Harambe\");\n        monkey.printInfo();\n        monkey.printSleepInfo();\n        monkey.printRoam();\n        monkey.printFeed();\n        monkey.printClimb();\n    }\n}",
      output: "Buddy is a(n) Animal.\nAnimals sleep during night\nBuddy walks around\nChomp Chomp\nHedwig is a(n) Owl.\nOwls sleep during day\nThis owl flies around.\nYou give this owl some mice.\nHarambe is a(n) Monkey.\nMonkeys sleep during night\nHarambe walks around\nYou give this monkey some bananas\nThis monkey climbs a tree!"
    },
    {
      id: "vehicle-fleet",
      heading: "Challenge: The Vehicle Fleet",
      html: `<p><strong>Inspired by:</strong> CS 211 Lab07 - Enums and Abstract Classes.</p>
      <p><code class="ic">Vehicle</code> is <strong>abstract</strong>: it declares <code class="ic">startEngine()</code> and <code class="ic">stopEngine()</code> but gives them no body at all, which forces every concrete subclass to supply its own. <code class="ic">Car</code> also implements the <code class="ic">Rentable</code> interface on top of extending <code class="ic">Vehicle</code> - showing that a class can inherit from one abstract class while also fulfilling an interface contract.</p>
      <p>Fill in <code class="ic">Motorcycle</code>'s two engine methods (its entire reason for existing, concept-wise), and <code class="ic">Car</code>'s <code class="ic">startRental()</code>.</p>
      <pre class="challenge-expected">Car engine started
Car engine turned off
98.0
Car has been returned
Motorcycle engine started
Motorcycle engine turned off</pre>`,
      code: "interface Rentable {\n    double startRental(int days, float dailyRate);\n    void finishRental();\n}\n\nenum PowerSource { COMBUSTION, ELECTRIC, HYDROGEN, MANUAL }\n\nabstract class Vehicle {\n    private String name;\n    private int year;\n    private PowerSource power;\n\n    public Vehicle(String name, int year, PowerSource power) {\n        this.name = name;\n        this.year = year;\n        this.power = power;\n    }\n\n    public abstract void startEngine();\n    public abstract void stopEngine();\n}\n\nclass Motorcycle extends Vehicle {\n    public Motorcycle(String name, int year, PowerSource power) {\n        super(name, year, power);\n    }\n\n    // TODO: print exactly \"Motorcycle engine started\"\n    @Override\n    public void startEngine() {\n    }\n\n    // TODO: print exactly \"Motorcycle engine turned off\"\n    @Override\n    public void stopEngine() {\n    }\n}\n\nclass Car extends Vehicle implements Rentable {\n    public Car(String name, int year, PowerSource power) {\n        super(name, year, power);\n    }\n\n    @Override\n    public void startEngine() {\n        System.out.println(\"Car engine started\");\n    }\n\n    @Override\n    public void stopEngine() {\n        System.out.println(\"Car engine turned off\");\n    }\n\n    // TODO: return the total rental cost: days * dailyRate\n    @Override\n    public double startRental(int days, float dailyRate) {\n        return 0;\n    }\n\n    @Override\n    public void finishRental() {\n        System.out.println(\"Car has been returned\");\n    }\n}\n\nclass Main {\n    public static void main(String[] args) {\n        Car car = new Car(\"Sentra\", 2021, PowerSource.COMBUSTION);\n        car.startEngine();\n        car.stopEngine();\n        System.out.println(car.startRental(7, 14.0f));\n        car.finishRental();\n\n        Motorcycle m = new Motorcycle(\"Civic\", 1998, PowerSource.HYDROGEN);\n        m.startEngine();\n        m.stopEngine();\n    }\n}",
      output: "Car engine started\nCar engine turned off\n98.0\nCar has been returned\nMotorcycle engine started\nMotorcycle engine turned off"
    },
    {
      id: "holocron-reader",
      heading: "Challenge: The Holocron Reader",
      html: `<p><strong>Inspired by:</strong> CS 211 Lab08 - Exception Handling (reading Star-Wars-themed data files and reacting to what's inside them). In the real lab this reads an actual <code class="ic">.txt</code> file; here, the file's lines are simulated as a plain array so the whole thing can run in your browser without a real filesystem.</p>
      <p>A holocron file can go wrong two ways: it can be completely <strong>empty</strong> (throw <code class="ic">EmptyFileException</code>), or it can contain a <strong>forbidden word</strong> - "Skywalker" or "Jedi" (throw <code class="ic">ForbiddenWordException</code>). Otherwise, reading succeeds and prints a success message.</p>
      <p><strong>Example:</strong> three files are checked in a row: one empty, one perfectly fine, and one that mentions "the Jedi."</p>
      <pre class="challenge-expected">Error: holocron_empty.txt file is empty. No knowledge found in the holocron.
holocron_good.txt file reading completed successfully. The Force is strong with this one.
Error: Forbidden term detected in file: holocron_forbidden.txt</pre>`,
      code: "class EmptyFileException extends Exception {\n    public EmptyFileException(String message) { super(message); }\n}\n\nclass ForbiddenWordException extends Exception {\n    public ForbiddenWordException(String message) { super(message); }\n}\n\nclass HolocronReader {\n    private String fileName;\n    private String[] lines;\n\n    public HolocronReader(String fileName, String[] lines) {\n        this.fileName = fileName;\n        this.lines = lines;\n    }\n\n    // TODO: implement readContents():\n    //  - if there are no lines at all, throw EmptyFileException with message:\n    //      fileName + \" file is empty. No knowledge found in the holocron.\"\n    //  - if ANY line contains \"Skywalker\" or \"Jedi\", throw ForbiddenWordException with message:\n    //      \"Forbidden term detected in file: \" + fileName\n    //  - otherwise, print: fileName + \" file reading completed successfully. The Force is strong with this one.\"\n    public void readContents() throws EmptyFileException, ForbiddenWordException {\n    }\n}\n\nclass Main {\n    public static void main(String[] args) {\n        String[][] files = {\n            {},\n            { \"The archive holds ancient lore.\" },\n            { \"Beware the fall of the Jedi.\" }\n        };\n        String[] names = { \"holocron_empty.txt\", \"holocron_good.txt\", \"holocron_forbidden.txt\" };\n\n        for (int i = 0; i < files.length; i++) {\n            HolocronReader reader = new HolocronReader(names[i], files[i]);\n            try {\n                reader.readContents();\n            } catch (EmptyFileException e) {\n                System.out.println(\"Error: \" + e.getMessage());\n            } catch (ForbiddenWordException e) {\n                System.out.println(\"Error: \" + e.getMessage());\n            }\n        }\n    }\n}",
      output: "Error: holocron_empty.txt file is empty. No knowledge found in the holocron.\nholocron_good.txt file reading completed successfully. The Force is strong with this one.\nError: Forbidden term detected in file: holocron_forbidden.txt"
    },
    {
      id: "generic-calculator",
      heading: "Challenge: The Generic Calculator",
      html: `<p><strong>Inspired by:</strong> CS 211 Lab09 - Generic Type and Generic Calculator.</p>
      <p><code class="ic">GenericCalculator&lt;T extends Number&gt;</code> works on any numeric type - <code class="ic">Integer</code>, <code class="ic">Double</code>, whatever you give it - by calling <code class="ic">.doubleValue()</code> on each operand instead of hard-coding a type. <code class="ic">sum()</code> is already written for you as a model; <code class="ic">maximum()</code> and <code class="ic">minimum()</code> follow the exact same shape.</p>
      <p>It also implements <code class="ic">Comparable</code>, ordering two calculators by their total sum first - and, if the sums tie, by comparing operands one at a time until it finds a difference.</p>
      <pre class="challenge-expected">Operands: [4, -9, 15] sum=10.0 max=15.0 min=-9.0
b vs c: 1</pre>`,
      code: "class GenericCalculator<T extends Number> implements Comparable<GenericCalculator<T>> {\n    private T[] operands;\n\n    public GenericCalculator(T[] operands) {\n        this.operands = operands;\n    }\n\n    public double sum() {\n        return operands[0].doubleValue() + operands[1].doubleValue() + operands[2].doubleValue();\n    }\n\n    // TODO: return the largest of the three operand values (as a double).\n    // Don't use a built-in max/min routine - compare them yourself.\n    public double maximum() {\n        return 0;\n    }\n\n    // TODO: return the smallest of the three operand values (as a double).\n    public double minimum() {\n        return 0;\n    }\n\n    // TODO: order by the SUM of operands first (smaller sum = \"less than\").\n    // If the sums are tied, compare operands one at a time (first difference wins).\n    @Override\n    public int compareTo(GenericCalculator<T> other) {\n        return 0;\n    }\n\n    @Override\n    public String toString() {\n        return \"Operands: [\" + operands[0] + \", \" + operands[1] + \", \" + operands[2] + \"] \"\n             + \"sum=\" + sum() + \" max=\" + maximum() + \" min=\" + minimum();\n    }\n}\n\nclass Main {\n    public static void main(String[] args) {\n        GenericCalculator<Integer> a = new GenericCalculator<>(new Integer[]{4, -9, 15});\n        System.out.println(a);\n\n        GenericCalculator<Double> b = new GenericCalculator<>(new Double[]{1.5, 1.5, 1.5});\n        GenericCalculator<Double> c = new GenericCalculator<>(new Double[]{0.5, 1.5, 2.5});\n        System.out.println(\"b vs c: \" + Integer.signum(b.compareTo(c)));\n    }\n}",
      output: "Operands: [4, -9, 15] sum=10.0 max=15.0 min=-9.0\nb vs c: 1"
    },
    {
      id: "ice-cream-shop",
      heading: "Challenge: Sorting the Ice Cream Line",
      html: `<p><strong>Inspired by:</strong> CS 211 Lab10 - Collections and JUnit (the <code class="ic">IceCreamShop</code> ordering system).</p>
      <p>A <code class="ic">Comparator&lt;T&gt;</code> is a small, separate object whose only job is to say which of two things comes first - letting you sort the same list many different ways without changing the class being sorted. Here, orders with <strong>fewer toppings</strong> should be served first; when two orders tie on topping count, break the tie <strong>alphabetically by flavor</strong>.</p>
      <pre class="challenge-expected">Chocolate (1 toppings)
Mint (1 toppings)
Strawberry (2 toppings)
Vanilla (3 toppings)</pre>`,
      code: "import java.util.ArrayList;\nimport java.util.Comparator;\n\nclass IceCream {\n    private String flavor;\n    private int toppingCount;\n\n    public IceCream(String flavor, int toppingCount) {\n        this.flavor = flavor;\n        this.toppingCount = toppingCount;\n    }\n\n    public String getFlavor() { return flavor; }\n    public int getToppingCount() { return toppingCount; }\n\n    public String toString() {\n        return flavor + \" (\" + toppingCount + \" toppings)\";\n    }\n}\n\nclass SortByToppings implements Comparator<IceCream> {\n    // TODO: fewer toppings should sort FIRST. If two orders have the same\n    // number of toppings, break the tie by comparing flavor names alphabetically.\n    @Override\n    public int compare(IceCream a, IceCream b) {\n        return 0;\n    }\n}\n\nclass Main {\n    public static void main(String[] args) {\n        ArrayList<IceCream> orders = new ArrayList<>();\n        orders.add(new IceCream(\"Vanilla\", 3));\n        orders.add(new IceCream(\"Mint\", 1));\n        orders.add(new IceCream(\"Chocolate\", 1));\n        orders.add(new IceCream(\"Strawberry\", 2));\n\n        orders.sort(new SortByToppings());\n        for (IceCream order : orders) {\n            System.out.println(order);\n        }\n    }\n}",
      output: "Chocolate (1 toppings)\nMint (1 toppings)\nStrawberry (2 toppings)\nVanilla (3 toppings)"
    },
    {
      id: "gremlin-recursion",
      heading: "Challenge: Gremlin Snack Counting",
      html: `<p><strong>Inspired by:</strong> CS 211 Lab11 - Recursion and Testing.</p>
      <p>Every method here solves a problem by handling one element and then <strong>recursing</strong> on the rest - no loops allowed. <code class="ic">countSnacks()</code> and <code class="ic">countShiny()</code> are given as worked examples; <code class="ic">findBiggestSnack()</code> and <code class="ic">countEmptyCrates()</code> follow the exact same recursive shape as the example right above each one (one works through a flat list, the other works through a 2D grid row by row).</p>
      <pre class="challenge-expected">Total Snacks in Pile: 41
Biggest Snack Value: 15
Total SHINY Snacks in Warehouse: 5
Number of Empty Crates: 5</pre>`,
      code: "import java.util.ArrayList;\nimport java.util.Arrays;\n\nclass GremlinManagement {\n    // Given as a worked example: sums all values in the list from index onward.\n    public static int countSnacks(ArrayList<Integer> list, int index) {\n        if (index >= list.size()) {\n            return 0;\n        }\n        return list.get(index) + countSnacks(list, index + 1);\n    }\n\n    // TODO: using the SAME recursive pattern as countSnacks above, find the\n    // largest value in the list from index onward (no loops allowed).\n    public static int findBiggestSnack(ArrayList<Integer> list, int index) {\n        return 0;\n    }\n\n    // Given as a worked example: counts true values in the 2D array, starting at (row, col).\n    public static int countShiny(boolean[][] grid, int row, int col) {\n        if (row >= grid.length) {\n            return 0;\n        }\n        if (col >= grid[row].length) {\n            return countShiny(grid, row + 1, 0);\n        }\n        int current = grid[row][col] ? 1 : 0;\n        return current + countShiny(grid, row, col + 1);\n    }\n\n    // TODO: using the SAME recursive pattern as countShiny above, count the\n    // zero-valued cells in the 2D array, starting at (row, col) (no loops allowed).\n    public static int countEmptyCrates(int[][] grid, int row, int col) {\n        return 0;\n    }\n\n    public static void main(String[] args) {\n        ArrayList<Integer> snackPile = new ArrayList<>(Arrays.asList(3, 1, 7, 2, 9, 15, 4));\n        System.out.println(\"Total Snacks in Pile: \" + countSnacks(snackPile, 0));\n        System.out.println(\"Biggest Snack Value: \" + findBiggestSnack(snackPile, 0));\n\n        boolean[][] shinyWarehouse = {\n                {true, false, true},\n                {false, false, true},\n                {true, true, false}\n        };\n        System.out.println(\"Total SHINY Snacks in Warehouse: \" + countShiny(shinyWarehouse, 0, 0));\n\n        int[][] crateWarehouse = {\n                {3, 0, 1},\n                {0, 0, 2},\n                {4, 0, 0}\n        };\n        System.out.println(\"Number of Empty Crates: \" + countEmptyCrates(crateWarehouse, 0, 0));\n    }\n}",
      output: "Total Snacks in Pile: 41\nBiggest Snack Value: 15\nTotal SHINY Snacks in Warehouse: 5\nNumber of Empty Crates: 5"
    },
    {
      id: "library-search",
      heading: "Challenge: Library Search Toolkit",
      html: `<p><strong>Inspired by:</strong> CS 211 Lab12 - Searching and Testing.</p>
      <p><code class="ic">linearSearchByTitle()</code> (given) checks every book one at a time - it works on any order of list, but can be slow for a big one. <code class="ic">binarySearchByYear()</code> is your TODO: since the list is already sorted by year, you can repeatedly cut the search range in half instead of scanning everything, which is much faster. <code class="ic">partialSearchByAuthor()</code> (given) is a simple substring scan; <code class="ic">findNewestBook()</code> is your other TODO - just track the biggest year seen so far as you go.</p>
      <pre class="challenge-expected">The Hobbit by J.R.R. Tolkien (1937)
The Lord of the Rings by J.R.R. Tolkien (1954)
The Kite Runner by Khaled Hosseini (2003)
The Hobbit by J.R.R. Tolkien (1937)
The Lord of the Rings by J.R.R. Tolkien (1954)</pre>`,
      code: "import java.util.ArrayList;\n\nclass Book {\n    private String title;\n    private String author;\n    private int yearPublished;\n\n    public Book(String title, String author, int yearPublished) {\n        this.title = title;\n        this.author = author;\n        this.yearPublished = yearPublished;\n    }\n\n    public String getTitle() { return title; }\n    public String getAuthor() { return author; }\n    public int getYearPublished() { return yearPublished; }\n\n    public String toString() {\n        return title + \" by \" + author + \" (\" + yearPublished + \")\";\n    }\n}\n\nclass Main {\n    public static Book linearSearchByTitle(ArrayList<Book> list, String title) {\n        for (int i = 0; i < list.size(); i++) {\n            if (list.get(i).getTitle().equalsIgnoreCase(title)) {\n                return list.get(i);\n            }\n        }\n        return null;\n    }\n\n    // TODO: binary search. The list is already sorted by year (oldest to newest).\n    // Narrow the search range in half each time instead of scanning everything.\n    public static Book binarySearchByYear(ArrayList<Book> list, int year) {\n        return null;\n    }\n\n    public static ArrayList<Book> partialSearchByAuthor(ArrayList<Book> list, String partial) {\n        ArrayList<Book> results = new ArrayList<>();\n        for (Book b : list) {\n            if (b.getAuthor().toLowerCase().contains(partial.toLowerCase())) {\n                results.add(b);\n            }\n        }\n        return results;\n    }\n\n    // TODO: find the book with the highest yearPublished (newest).\n    public static Book findNewestBook(ArrayList<Book> list) {\n        return null;\n    }\n\n    public static void main(String[] args) {\n        ArrayList<Book> books = new ArrayList<>();\n        books.add(new Book(\"The Hobbit\", \"J.R.R. Tolkien\", 1937));\n        books.add(new Book(\"1984\", \"George Orwell\", 1949));\n        books.add(new Book(\"The Lord of the Rings\", \"J.R.R. Tolkien\", 1954));\n        books.add(new Book(\"The Alchemist\", \"Paulo Coelho\", 1988));\n        books.add(new Book(\"The Kite Runner\", \"Khaled Hosseini\", 2003));\n\n        System.out.println(linearSearchByTitle(books, \"The Hobbit\"));\n        System.out.println(binarySearchByYear(books, 1954));\n        System.out.println(findNewestBook(books));\n        for (Book b : partialSearchByAuthor(books, \"tolkien\")) {\n            System.out.println(b);\n        }\n    }\n}",
      output: "The Hobbit by J.R.R. Tolkien (1937)\nThe Lord of the Rings by J.R.R. Tolkien (1954)\nThe Kite Runner by Khaled Hosseini (2003)\nThe Hobbit by J.R.R. Tolkien (1937)\nThe Lord of the Rings by J.R.R. Tolkien (1954)"
    },
    {
      id: "anomaly-classifier",
      heading: "Challenge: Classifying Anomalies with Lambdas",
      html: `<p><strong>Inspired by:</strong> CS 211 Lab13 - Nested Classes and Lambda Expressions.</p>
      <p>A <strong>lambda expression</strong> is a compact, inline way to write a small piece of behavior - like "how do I compare two anomalies?" or "which anomalies do I want to keep?" - without declaring a whole separate named class for it. <code class="ic">Anomaly</code> and <code class="ic">filter()</code> are fully given below; the lambdas are the only two pieces left to write.</p>
      <p><strong>TODO 1:</strong> sort <code class="ic">anomalies</code> by <code class="ic">threatLevel</code>, lowest to highest, by passing a comparator lambda to <code class="ic">.sort(...)</code>. <strong>TODO 2:</strong> call <code class="ic">filter()</code> with a lambda that keeps only anomalies whose <code class="ic">creatureType</code> is exactly <code class="ic">"Demogorgon"</code>.</p>
      <pre class="challenge-expected">Anomaly{location='Forest Edge', threatLevel=3, creatureType='Rift Activity'}
Anomaly{location='Hawkins Middle School', threatLevel=6, creatureType='Demogorgon'}
Anomaly{location='Byers' Shed', threatLevel=7, creatureType='Demodog'}
Anomaly{location='Starcourt Mall', threatLevel=9, creatureType='Mind Flayer'}
Anomaly{location='Creel House', threatLevel=10, creatureType='Vecna Signal'}
Filtering by Creature: Demogorgon
Anomaly{location='Hawkins Middle School', threatLevel=6, creatureType='Demogorgon'}</pre>`,
      code: "import java.util.ArrayList;\nimport java.util.function.Predicate;\n\nclass Anomaly {\n    private String location;\n    private int threatLevel;\n    private String creatureType;\n\n    public Anomaly(String location, int threatLevel, String creatureType) {\n        this.location = location;\n        this.threatLevel = threatLevel;\n        this.creatureType = creatureType;\n    }\n\n    public int getThreatLevel() { return threatLevel; }\n    public String getCreatureType() { return creatureType; }\n\n    @Override\n    public String toString() {\n        return \"Anomaly{location='\" + location + \"', threatLevel=\" + threatLevel + \", creatureType='\" + creatureType + \"'}\";\n    }\n}\n\nclass Main {\n    public static ArrayList<Anomaly> filter(ArrayList<Anomaly> list, Predicate<Anomaly> test) {\n        ArrayList<Anomaly> result = new ArrayList<>();\n        for (Anomaly a : list) {\n            if (test.test(a)) {\n                result.add(a);\n            }\n        }\n        return result;\n    }\n\n    public static void main(String[] args) {\n        ArrayList<Anomaly> anomalies = new ArrayList<>();\n        anomalies.add(new Anomaly(\"Forest Edge\", 3, \"Rift Activity\"));\n        anomalies.add(new Anomaly(\"Starcourt Mall\", 9, \"Mind Flayer\"));\n        anomalies.add(new Anomaly(\"Byers' Shed\", 7, \"Demodog\"));\n        anomalies.add(new Anomaly(\"Hawkins Middle School\", 6, \"Demogorgon\"));\n        anomalies.add(new Anomaly(\"Creel House\", 10, \"Vecna Signal\"));\n\n        // TODO 1: sort `anomalies` by threatLevel, LOWEST to HIGHEST, using a\n        // lambda as the Comparator (no separate named class). Hint: anomalies.sort(...);\n\n        for (Anomaly a : anomalies) {\n            System.out.println(a);\n        }\n\n        // TODO 2: use filter() above with a lambda that keeps only anomalies\n        // whose creatureType is \"Demogorgon\".\n        ArrayList<Anomaly> demogorgons = new ArrayList<>();\n        System.out.println(\"Filtering by Creature: Demogorgon\");\n        for (Anomaly a : demogorgons) {\n            System.out.println(a);\n        }\n    }\n}",
      output: "Anomaly{location='Forest Edge', threatLevel=3, creatureType='Rift Activity'}\nAnomaly{location='Hawkins Middle School', threatLevel=6, creatureType='Demogorgon'}\nAnomaly{location='Byers' Shed', threatLevel=7, creatureType='Demodog'}\nAnomaly{location='Starcourt Mall', threatLevel=9, creatureType='Mind Flayer'}\nAnomaly{location='Creel House', threatLevel=10, creatureType='Vecna Signal'}\nFiltering by Creature: Demogorgon\nAnomaly{location='Hawkins Middle School', threatLevel=6, creatureType='Demogorgon'}"
    }
  ]
}

  ]
};
