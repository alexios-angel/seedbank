//! What Python sees of `seed-ling-core`. Only conversions belong here.

use pyo3::prelude::*;

/// The compiled half of the package.
#[pymodule]
mod _native {
    use super::*;

    /// Return a greeting for this name.
    #[pyfunction]
    fn greet(name: &str) -> String {
        seed_ling_core::greet(name)
    }
}
