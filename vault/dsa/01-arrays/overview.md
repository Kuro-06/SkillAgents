Title: Arrays — Overview
Tags: #dsa #arrays #cpp

Summary
- Overview of array patterns and when to pick each approach: brute-force, sorting + two pointers, sliding window, prefix sums.

Key points
- Two-pointers: when array is sorted or you can sort while preserving required properties.
- Sliding window: when you need contiguous subarray with constraints (sum, count, unique elements).
- Prefix sums: range queries and constant-time range sums after O(n) preprocess.

Detailed explanation
- Start by recognizing whether order matters and whether array can/should be sorted.
- Choose O(n) patterns (two-pointer/sliding window/prefix) when n up to 1e5. Use sorting or hash-based methods when needed.

Examples
- Two-sum in sorted array: two pointers.
- Subarray with given sum (positive numbers): sliding window.
- Count subarrays with sum k (negatives allowed): prefix sums + hashmap.

Common pitfalls / gotchas
- When elements can be negative, sliding window for sum fails; use prefix-sum + hashmap.
- If asked to return indices, be careful when sorting (store original indices).

Practice problems
- Two-sum (sorted and unsorted variants)
- Subarray sum equals k
- Longest subarray with at most K distinct elements

Flashcards
- Q: Which technique handles negative numbers for subarray sum queries? | A: Prefix sums + hashmap.
- Q: What's the two-pointer time complexity on sorted array? | A: O(n).

References
- Striver A2Z pattern notes.