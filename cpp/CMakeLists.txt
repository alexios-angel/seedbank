cmake_minimum_required(VERSION 3.25)
project(seed-ling VERSION 0.1.0 LANGUAGES C CXX)

set(CMAKE_C_STANDARD 17)
set(CMAKE_CXX_STANDARD 23)
set(CMAKE_C_STANDARD_REQUIRED ON)
set(CMAKE_CXX_STANDARD_REQUIRED ON)
set(CMAKE_C_EXTENSIONS OFF)
set(CMAKE_CXX_EXTENSIONS OFF)

option(SEED_LING_STRICT "Treat warnings as errors, for work on this project" OFF)
if(MSVC)
  add_compile_options(/W4 $<$<BOOL:${SEED_LING_STRICT}>:/WX>)
else()
  add_compile_options(-Wall -Wextra -Wpedantic -Wconversion $<$<BOOL:${SEED_LING_STRICT}>:-Werror>)
endif()

# A library in C that both languages can use, and a program in C++.
add_library(seed_ling_core src/greet.c)
target_include_directories(seed_ling_core PUBLIC include)

add_executable(seed-ling src/main.cpp)
target_link_libraries(seed-ling PRIVATE seed_ling_core)

include(CTest)
if(BUILD_TESTING)
  add_executable(greet_test tests/greet_test.cpp)
  target_link_libraries(greet_test PRIVATE seed_ling_core)
  add_test(NAME greet COMMAND greet_test)
  add_test(NAME program COMMAND seed-ling Ada)
  set_tests_properties(program PROPERTIES PASS_REGULAR_EXPRESSION "^Hello, Ada!\n$")
endif()
