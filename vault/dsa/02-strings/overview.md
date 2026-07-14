Title: Strings — Overview
Tags: #dsa #strings #cpp

Summary
- Overview of string techniques: hashing, KMP, sliding window for substring problems, two-pointer for palindrome/window problems.

Key points
- Rolling hash for fast substring equality checks and finding duplicates.
- KMP for exact pattern matching in O(n+m) time without hashing.
- Sliding window for longest substring problems (unique chars, at most K distinct).

Detailed explanation
- Choose KMP when you need guaranteed linear-time matching without collision risk. Use rolling hash when you need fast substring comparison and accept low collision probability (or use double-hash).

Examples
- Longest palindromic substring: expand around center or Manacher's algorithm.
- Find all occurrences of pattern: KMP or Z-algorithm.

Common pitfalls / gotchas
- Hash collisions: use two bases/mods or KMP when correctness is critical.
- Off-by-one when building prefix hashes.

Practice problems
- Implement KMP and rolling-hash substring search.

Flashcards
- Q: When prefer KMP over rolling hash? | A: When you need deterministic guarantees without collision risk.
