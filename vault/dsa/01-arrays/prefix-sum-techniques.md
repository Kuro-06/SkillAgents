Title: Prefix Sum Techniques (Arrays) (C++)
Tags: #dsa #arrays #prefix-sum #cpp

Summary
- Prefix sums convert range queries to O(1) after O(n) preprocessing. Useful for sums, counts, and difference arrays.

Key points
- Build p where p[0]=0 and p[i+1]=p[i]+a[i]. Range sum i..j => p[j+1]-p[i].
- For frequency ranges, use difference array: d[l]+=val; d[r+1]-=val; then accumulate.

Code template (C++):

```cpp
vector<long long> buildPrefix(const vector<int>& a){
    int n=a.size();
    vector<long long> p(n+1,0);
    for(int i=0;i<n;++i) p[i+1]=p[i]+a[i];
    return p;
}

long long rangeSum(const vector<long long>& p, int l, int r){
    return p[r+1]-p[l];
}

// prefix + hashmap trick: count subarrays with sum == k (negatives allowed)
long long countSubarraysWithSumK(const vector<int>& a, int k){
    unordered_map<long long,int> cnt;
    cnt[0]=1;
    long long pref=0, ans=0;
    for(int x: a){
        pref += x;
        if(cnt.count(pref - k)) ans += cnt[pref - k];
        cnt[pref]++;
    }
    return ans;
}
```

Examples
- Range sum queries, count subarrays with sum K, difference array for range updates.

Common pitfalls
- Off-by-one errors when indexing prefix arrays.

Flashcards
- Q: How to count subarrays with sum K when negatives exist? | A: Use prefix sums with hashmap of counts of previous prefix sums.
