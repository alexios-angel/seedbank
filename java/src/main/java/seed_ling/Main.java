package seed_ling;

/** The command line. */
public final class Main {
    private Main() {}

    /** Returns a greeting for this name. */
    static String greet(String name) {
        return "Hello, " + name + "!";
    }

    /** Greets the first argument, or the world. */
    public static void main(String[] args) {
        System.out.println(greet(args.length > 0 ? args[0] : "world"));
    }
}
