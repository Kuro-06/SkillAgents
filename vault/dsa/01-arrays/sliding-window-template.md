Title: Sliding Window — Template & Examples (C++)
Tags: #dsa #arrays #sliding-window #cpp

Summary
- Sliding window for variable-length contiguous subarray problems (sum, count, max/min with deque).

Key points
- Maintain window [l, r) with current state (sum, counts). Expand r, then shrink l while condition violated.
- For fixed-size windows, simply move both pointers by one.

Code template (C++):

```cpp
// max sum subarray of size k (fixed-size)
long long maxSumFixed(const vector<int>& a, int k){
    long long sum=0, best=LLONG_MIN;
    for(int i=0;i<(int)a.size();++i){
        sum += a[i];
        if(i>=k) sum -= a[i-k];
        if(i>=k-1) best = max(best, sum);
    }
    return best;
}

// variable-size with positive numbers: smallest-length subarray with sum >= S
int minLenAtLeastS(const vector<int>& a, int S){
    int n=a.size(), l=0; long long cur=0; int best = n+1;
    for(int r=0;r<n;++r){
        cur += a[r];
        while(l<=r && cur>=S){
            best = min(best, r-l+1);
            cur -= a[l++];
        }
    }
    return (best==n+1)?0:best;
}
```

Examples
- Longest substring with at most K distinct characters: maintain counts map in window.
- Maximum/minimum in sliding window: use deque (monotonic queue).

Common pitfalls
- Sliding window for sums requires non-negative numbers for the simple shrink-when-over approach.
- Forgetting to reset counters when solving multiple test cases.

Practice problems
- Minimum Size Subarray Sum
- Longest Substring Without Repeating Characters

Flashcards
- Q: When does sliding window fail for sum constraints? | A: When array contains negative numbers, the monotonicity breaks.
