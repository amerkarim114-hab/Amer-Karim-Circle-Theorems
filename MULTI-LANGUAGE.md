# Amer Karim | Circle Theorems Helper

All input and output angles use degrees. The central-angle operations refer to the same arc, so a reflex central angle is allowed. The quadrilateral panel checks an angle criterion for a convex quadrilateral; it does not infer coordinates or omitted side lengths.

- Browser: `python3 -m http.server 8000 --bind 127.0.0.1`, then visit `http://127.0.0.1:8000/`.
- JavaScript: `node cli.mjs centre 120` (Node 18+).
- Python: `python3 theorems.py centre 120`.
- C++: `g++ -std=c++17 -Wall -Wextra -Wpedantic -O2 theorems.cpp -o theorems`, then `./theorems centre 120`.
- Java: `java Theorems.java centre 120` (JDK 11+).

`centre`, `inscribed`, `cyclic`, `tangentChord` and `sameSegment` take one angle; `semicircle` and `tangentRadius` take none; `triangle` takes two angles. `check A B C D` returns total, A+C, B+D, pass flag (1/0), required C and required D. All successful lines begin with `OK`; invalid cases begin with `ERROR`.

Run `python3 verify.py` to check all 26 fixtures in all four languages.
