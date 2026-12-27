#include "seed_ling/greet.h"

#include <cstddef>
#include <iostream>
#include <string>

int main(int argc, char **argv) {
  const char *name = argc > 1 ? argv[1] : "world";
  const int length = seed_ling_greet(nullptr, 0, name);
  if (length < 0)
    return 1;
  std::string out(static_cast<std::size_t>(length), '\0');
  seed_ling_greet(out.data(), out.size() + 1, name);
  std::cout << out << '\n';
}
