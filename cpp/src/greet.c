#include "seed_ling/greet.h"

#include <stdio.h>

int seed_ling_greet(char *out, size_t size, const char *name) {
  return snprintf(out, size, "Hello, %s!", name);
}
