Title: String Hashing & Rolling Hash (C++)
Tags: #dsa #strings #hashing #cpp

Summary
- Polynomial rolling hash for substrings (single and double hash variants to reduce collisions).

Key points
- Precompute powers and prefix hashes. Hash(l,r) = (h[r+1]-h[l]*p[r-l+1]) mod M.
- Use two different moduli or a 64-bit randomized base to reduce collision probability.

Code (C++):

```cpp
// single-mod rolling hash (64-bit natural overflow variant is also common)
struct RollingHash{
    using ull = unsigned long long;
    ull base;
    vector<ull> p, h; // p[i]=base^i, h pref
    RollingHash(const string &s, ull base=1315423911ULL): base(base){
        int n=s.size(); p.assign(n+1,1); h.assign(n+1,0);
        for(int i=0;i<n;i++){
            p[i+1]=p[i]*base;
            h[i+1]=h[i]*base + (unsigned char)s[i] + 1;
        }
    }
    // get hash of s[l..r]
    ull get(int l, int r){
        return h[r+1] - h[l]*p[r-l+1];
    }
};

// Example: check if two substrings equal
bool substrEqual(const RollingHash &rh, int a, int b, int len){
    return rh.get(a, a+len-1) == rh.get(b, b+len-1);
}
```

Examples
- Find duplicate substrings with binary search on length + hashing.

Common pitfalls
- Do not rely on single small mod; prefer 64-bit randomized base or double-hash with two moduli.

Flashcards
- Q: How compute hash(l,r) with prefix hashes? | A: h[r+1] - h[l]*p[r-l+1].
