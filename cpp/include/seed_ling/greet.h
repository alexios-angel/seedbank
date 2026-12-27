#ifndef SEED_LING_GREET_H
#define SEED_LING_GREET_H

#include <stddef.h>

#ifdef __cplusplus
extern "C" {
#endif

/// Writes a greeting for \p name into \p out, cut off if it does not fit, and
/// returns the length of the whole greeting, as snprintf does.
int seed_ling_greet(char *out, size_t size, const char *name);

#ifdef __cplusplus
}
#endif

#endif
