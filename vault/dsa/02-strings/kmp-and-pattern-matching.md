Title: KMP — Pattern Matching (C++)
Tags: #dsa #strings #kmp #cpp

Summary
- Knuth-Morris-Pratt algorithm for pattern matching in linear time using prefix-function (lps array).

Key points
- Build lps array for pattern: lps[i] = length of longest proper prefix which is also suffix for pattern[0..i].
- Then scan text and pattern using lps to avoid rechecking characters.

Code (C++):

```cpp
vector<int> buildLPS(const string &pat){
    int m=pat.size();
    vector<int> lps(m,0);
    for(int i=1,len=0;i<m;){
        if(pat[i]==pat[len]) lps[i++]=++len;
        else if(len) len=lps[len-1];
        else lps[i++]=0;
    }
    return lps;
}

vector<int> kmpSearch(const string &text, const string &pat){
    int n=text.size(), m=pat.size();
    vector<int> lps = buildLPS(pat);
    vector<int> occ;
    for(int i=0,j=0;i<n;){
        if(text[i]==pat[j]){ i++; j++; }
        if(j==m){ occ.push_back(i-j); j=lps[j-1]; }
        else if(i<n && text[i]!=pat[j]){
            if(j) j=lps[j-1]; else i++;
        }
    }
    return occ;
}
```

Examples
- Find all occurrences of a pattern in text (returns starting indices).

Common pitfalls
- Off-by-one in lps construction loops. Test on small examples.

Flashcards
- Q: What does lps[i] represent in KMP? | A: The length of the longest proper prefix of pat[0..i] which is also a suffix.
