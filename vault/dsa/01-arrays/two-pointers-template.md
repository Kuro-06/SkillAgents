Title: Two-pointers — Template & Examples (C++)
Tags: #dsa #arrays #two-pointers #cpp

Summary
- Skeleton and common uses of the two-pointer technique for pairs, partitions, and sorted sequences.

Key points
- Works best on sorted arrays or problems where moving pointers reduces search space.
- Typical invariants: i<j, maintain condition while moving one pointer.

Code template (C++):

```cpp
// two-pointer template for sorted array to find pair with target sum
pair<int,int> twoSumSorted(const vector<int>& a, int target){
    int i=0, j=(int)a.size()-1;
    while(i<j){
        int s = a[i]+a[j];
        if(s==target) return {i,j};
        if(s < target) ++i;
        else --j;
    }
    return {-1,-1};
}

// partition-style two pointers (move i forward until condition fails then adjust j...)
```

Examples
- Triplet sum: fix one element and run two-pointer on remainder (O(n^2)).
- Remove duplicates in-place: maintain write pointer and read pointer.

Common pitfalls
- Off-by-one when using indices vs iterators.
- Remember to sort if the input isn't guaranteed sorted and indices aren't required.

Practice problems
- Two Sum II (sorted)
- 3Sum (triplet sum)

Flashcards
- Q: Typical complexity for two pointers on array of size n? | A: O(n) for single pass; O(n^2) when nested with a fixed element (3Sum).
