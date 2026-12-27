"""The command line."""

import argparse


def greet(name: str) -> str:
    """Return a greeting for this name."""
    return f"Hello, {name}!"


def main() -> None:
    """Run the command."""
    parser = argparse.ArgumentParser(prog="seed-ling", description="Greet somebody.")
    parser.add_argument("name", nargs="?", default="world")
    print(greet(parser.parse_args().name))
