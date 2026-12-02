# LeetCode 0001 - Two Sum

## Problem
Given an array of integers `nums` and an integer `target`, return the indices of the two numbers such that they add up to `target`.

You may assume that each input would have exactly one solution, and you may not use the same element twice.

## Approach
Hash map (dictionary) one-pass:
- Iterate through the array once.
- For each number, compute the complement (`target - num`).
- If the complement exists in the hash map, return both indices.
- Otherwise, store the current number and its index in the hash map.

Time complexity: **O(n)** — single pass.
Space complexity: **O(n)** — hash map storage.

## Solution
```python
class Solution:
    def twoSum(self, nums, target):
        seen = {}
        for i, num in enumerate(nums):
            complement = target - num
            if complement in seen:
                return [seen[complement], i]
            seen[num] = i
```

## Status
- ✅ Solution written and saved
- ⏳ Pending: submit to LeetCode and add test results
