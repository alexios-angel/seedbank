//! Say what this crate does in one line.

/// Returns a greeting for this name.
///
/// ```
/// assert_eq!(seed_ling::greet("Ada"), "Hello, Ada!");
/// ```
#[must_use]
pub fn greet(name: &str) -> String {
    format!("Hello, {name}!")
}
