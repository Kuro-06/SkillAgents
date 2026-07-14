Title: C++ Code Template
Tags: #dsa #setup #cpp

Summary
- A reusable C++ template for competitive programming and interview problems. Includes fast I/O, common typedefs, and utility functions.

Key points
- Fast I/O and compact aliases speed up coding during timed practice.
- Keep helper templates (binary search, DFS skeleton) ready to paste.

Detailed explanation

Code template (minimal, ready to paste):

```cpp
#include <bits/stdc++.h>
using namespace std;
using ll = long long;
using vi = vector<int>;
using vll = vector<long long>;

// fast I/O
struct FastIO {
    FastIO() { ios::sync_with_stdio(false); cin.tie(nullptr); }
} fastio;

// common helpers
int dx[4] = {1, -1, 0, 0};
int dy[4] = {0, 0, 1, -1};

// binary search helper (first >= x)
int bs_first_ge(const vector<int> &a, int x){
    int l = 0, r = (int)a.size();
    while(l<r){
        int m=(l+r)/2;
        if(a[m] < x) l = m+1; else r = m;
    }
    return l;
}

// DFS skeleton
void dfs(int u, const vector<vector<int>>& adj, vector<int>& vis){
    vis[u]=1;
    for(int v: adj[u]) if(!vis[v]) dfs(v, adj, vis);
}

int main(){
    // example read
    int n; if(!(cin>>n)) return 0;
    vector<int> a(n);
    for(int i=0;i<n;++i) cin>>a[i];

    // write code here
    return 0;
}
```

Examples
- Use this template as the starting point for every C++ solution. Add problem-specific helpers below main or as separate functions.

Common pitfalls / gotchas
- Avoid endl in performance-critical loops; use '\n'.
- Be careful with recursion depth in deep trees (use iterative or increase stack when needed).

Practice problems
- Practice converting Java/Python snippets into this C++ template.

Flashcards (format: Q | A)
- Q: Why use ios::sync_with_stdio(false)? | A: To decouple C and C++ I/O, making cin/cout faster by disabling synchronization.
- Q: What's the binary search pattern for first element >= x? | A: Use l=0, r=n, while l<r mid=(l+r)/2, check a[mid] < x.

References
- Competitive programming templates and notes.