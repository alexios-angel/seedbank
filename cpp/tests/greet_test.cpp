#include "seed_ling/greet.h"

#include <array>
#include <cstdlib>
#include <iostream>
#include <string_view>

// Unlike assert, this also checks in a release build.
static void check(bool holds, std::string_view what) {
  if (holds)
    return;
  std::cerr << "failed: " << what << '\n';
  std::exit(1);
}

int main() {
  std::array<char, 32> out{};
  int length = seed_ling_greet(out.data(), out.size(), "Ada");
  check(length == 11, "length");
  check(std::string_view(out.data()) == "Hello, Ada!", "text");

  length = seed_ling_greet(out.data(), 6, "Ada");
  check(length == 11, "length when cut off");
  check(std::string_view(out.data()) == "Hello", "text when cut off");
}
