//! The command line.

use clap::Parser;

/// Greet somebody.
#[derive(Parser)]
#[command(version)]
struct Arguments {
    /// Who to greet
    #[arg(default_value = "world")]
    name: String,
}

fn main() {
    println!("{}", seed_ling::greet(&Arguments::parse().name));
}
