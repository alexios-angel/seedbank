//! Runs the program as a person would.

use std::process::Command;

const PROGRAM: &str = env!("CARGO_BIN_EXE_seed-ling");

fn run(words: &[&str]) -> String {
    let output = Command::new(PROGRAM).args(words).output().unwrap();
    assert!(output.status.success());
    String::from_utf8(output.stdout).unwrap()
}

#[test]
fn greets_the_world_or_a_name() {
    assert_eq!(run(&[]), "Hello, world!\n");
    assert_eq!(run(&["Ada"]), "Hello, Ada!\n");
}
