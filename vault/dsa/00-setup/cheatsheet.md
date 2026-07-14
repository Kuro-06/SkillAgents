Title: Cheatsheet — Patterns & Snippets (C++)
Tags: #dsa #setup #cheatsheet #cpp

Summary
- One-page cheatsheet for quick lookup of common patterns and small code snippets.

Key points
- Two-pointer, sliding window, prefix sums, binary search, DFS/BFS, union-find, priority queue.

Snippets

Two-pointers (sorted array):
- Setup: i=0, j=n-1; move pointers based on sum or condition.

Sliding window (variable window sum):
- Maintain left, right pointers and current sum; expand right then shrink left.

Prefix sum (range sum):
- p[0]=0; p[i+1]=p[i]+a[i]; range i..j => p[j+1]-p[i]

Binary search template (lower_bound):
- l=0, r=n; while(l<r){m=(l+r)/2; if(a[m]<x) l=m+1; else r=m;} result=l

DFS/BFS template:
- DFS: recursion or explicit stack
- BFS: queue with visited array

Union-Find (disjoint set) quick ops:
- find with path compression, union by size/rank

Priority queue (kth/largest):
- priority_queue<int, vector<int>, greater<int>> minHeap;

Common pitfalls
- Off-by-one in prefix sums and binary search bounds.
- Forgetting to clear visited/state between testcases.

Flashcards
- Q: What data structure to find connected components? | A: DFS/BFS or Union-Find.
- Q: When to use sliding window over two-pointers? | A: Sliding window handles variable-length subarray constraints (sum/condition) while two-pointer often for pair-sum and sorted-array patterns.
