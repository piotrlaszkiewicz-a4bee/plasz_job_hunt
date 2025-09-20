# Java Fundamentals - Practice Problems

## Overview
Curated coding problems that reinforce Java fundamentals concepts including data types, string manipulation, basic algorithms, and object-oriented principles.

---

## Beginner Level (3-4 problems)

### Problem 1: Data Type Ranges
**Difficulty:** ⭐ Easy | **Time:** 15 minutes  
**Concept:** Primitive data types, overflow behavior

**Description:**
Write a program that demonstrates the behavior of different primitive data types when they exceed their maximum values.

**LeetCode Alternative:** Not available - concept-based problem

**HackerRank:** [Java Datatypes](https://www.hackerrank.com/challenges/java-datatypes/problem)

**Solution Approach:**
- Use each primitive type's MAX_VALUE constants
- Demonstrate overflow by adding 1 to maximum values
- Show type casting between different numeric types

```java
// Starter code structure:
public class DataTypeDemo {
    public static void demonstrateOverflow() {
        // Test byte, short, int, long overflow
        // Show automatic promotion in arithmetic operations
    }
}
```

---

### Problem 2: String Pool Investigation
**Difficulty:** ⭐ Easy | **Time:** 20 minutes  
**Concept:** String immutability, string pool, == vs equals()

**LeetCode:** Similar to string comparison concepts in various problems  
**HackerRank:** [Java Strings Introduction](https://www.hackerrank.com/challenges/java-strings-introduction/problem)

**Description:**
Create a program that demonstrates different ways of creating strings and their impact on memory allocation and reference comparison.

**Requirements:**
1. Create strings using literals, new keyword, and StringBuilder
2. Compare using == and equals()
3. Show string pool behavior with intern() method

**Solution Approach:**
- Use System.identityHashCode() to show object identity
- Demonstrate when references are same vs different
- Show performance difference between concatenation methods

---

### Problem 3: Integer Caching Behavior  
**Difficulty:** ⭐⭐ Easy-Medium | **Time:** 25 minutes  
**Concept:** Autoboxing, Integer caching, wrapper classes

**LeetCode:** Concepts appear in problems requiring object comparison  
**CodeWars:** [Boxing/Unboxing Kata](https://www.codewars.com/kata/search/java?q=boxing)

**Description:**
Write a program that explores Integer caching behavior and demonstrates when == works vs when it doesn't for Integer objects.

**Requirements:**
1. Test Integer comparison for values -128 to 127 (cached range)
2. Test Integer comparison for values outside cached range
3. Show difference between Integer.valueOf() and new Integer()
4. Demonstrate autoboxing in different contexts

**Solution Approach:**
- Create test cases for boundary values (-128, 127, 128)
- Use loops to systematically test ranges
- Show performance implications of caching

---

### Problem 4: Variable Scope and Access
**Difficulty:** ⭐ Easy | **Time:** 20 minutes  
**Concept:** Access modifiers, variable scope, static vs instance

**HackerRank:** [Java Static Initializer Block](https://www.hackerrank.com/challenges/java-static-initializer-block/problem)

**Description:**
Design a class hierarchy that demonstrates different access modifiers and variable scopes.

**Requirements:**
1. Create class with all four access modifiers
2. Show inheritance access patterns
3. Demonstrate static vs instance variable behavior
4. Show method overloading with different access levels

---

## Intermediate Level (4-5 problems)

### Problem 5: Custom String Builder Implementation
**Difficulty:** ⭐⭐⭐ Medium | **Time:** 45 minutes  
**Concept:** String manipulation, dynamic arrays, performance optimization

**LeetCode:** [#14 - Longest Common Prefix](https://leetcode.com/problems/longest-common-prefix/)  
**Similar:** Various string manipulation problems

**Description:**
Implement a simplified version of StringBuilder with basic operations: append, insert, delete, and toString.

**Requirements:**
1. Dynamic array backing (resize when needed)
2. Efficient append operation (amortized O(1))
3. Insert at arbitrary position
4. Delete range of characters
5. Convert to String

**Solution Approach:**
- Use char array with capacity management
- Implement doubling strategy for resizing
- Handle edge cases (negative indices, out of bounds)
- Optimize for common use cases

---

### Problem 6: Memory-Efficient Integer Operations
**Difficulty:** ⭐⭐⭐ Medium | **Time:** 40 minutes  
**Concept:** Primitive vs wrapper performance, memory optimization

**LeetCode:** [#1 - Two Sum](https://leetcode.com/problems/two-sum/) (apply optimization concepts)  
**HackerRank:** [Java BigInteger](https://www.hackerrank.com/challenges/java-biginteger/problem)

**Description:**
Solve computational problems while demonstrating the performance difference between primitives and wrapper classes.

**Requirements:**
1. Implement sum of large array using both int and Integer
2. Measure memory usage and execution time
3. Show autoboxing/unboxing overhead in loops
4. Optimize for both speed and memory

**Solution Approach:**
- Use System.nanoTime() for performance measurement
- Runtime.getRuntime() for memory tracking
- Avoid unnecessary boxing in tight loops
- Compare different collection types (ArrayList<Integer> vs int[])

---

### Problem 7: Garbage Collection Observer
**Difficulty:** ⭐⭐⭐ Medium | **Time:** 50 minutes  
**Concept:** Object lifecycle, garbage collection, memory management

**Custom Problem** - No direct LeetCode equivalent  
**Related:** Memory management concepts

**Description:**
Create a program that demonstrates object creation, reference management, and garbage collection behavior.

**Requirements:**
1. Create objects with different lifecycles
2. Show strong vs weak references impact
3. Demonstrate memory leak scenarios
4. Implement proper resource cleanup patterns

**Solution Approach:**
- Override finalize() method (deprecated but educational)
- Use WeakReference class
- Create circular reference scenarios
- Show proper try-with-resources usage

---

### Problem 8: Efficient Data Type Conversion
**Difficulty:** ⭐⭐⭐ Medium | **Time:** 35 minutes  
**Concept:** Type casting, data conversion, precision handling

**LeetCode:** [#7 - Reverse Integer](https://leetcode.com/problems/reverse-integer/)  
**HackerRank:** [Java Currency Formatter](https://www.hackerrank.com/challenges/java-currency-formatter/problem)

**Description:**
Implement robust data type conversion utilities that handle edge cases and precision issues.

**Requirements:**
1. Convert between all numeric primitive types safely
2. Handle overflow/underflow scenarios
3. Preserve precision where possible
4. Provide clear error messages for invalid conversions

**Solution Approach:**
- Use wrapper class MIN_VALUE and MAX_VALUE constants
- Implement range checking before conversion
- Handle floating-point precision issues
- Create utility methods for common conversions

---

### Problem 9: String Performance Benchmark
**Difficulty:** ⭐⭐⭐ Medium | **Time:** 45 minutes  
**Concept:** String vs StringBuilder vs StringBuffer performance

**Performance Analysis Problem** - Related to string manipulation LeetCode problems

**Description:**
Create a comprehensive benchmark comparing different string manipulation approaches.

**Requirements:**
1. Test concatenation performance (String vs StringBuilder vs StringBuffer)
2. Measure memory allocation patterns
3. Test with different data sizes (100, 1K, 10K operations)
4. Show thread safety implications

**Solution Approach:**
- Implement identical algorithms with different string classes
- Use System.nanoTime() for precise measurements
- Test in single-threaded and multi-threaded scenarios
- Visualize results with clear metrics

---

## Advanced Level (3-4 problems)

### Problem 10: JVM Memory Layout Analyzer
**Difficulty:** ⭐⭐⭐⭐ Hard | **Time:** 60 minutes  
**Concept:** Deep JVM internals, memory analysis, object overhead

**Advanced Concept** - No direct coding problem equivalent

**Description:**
Build a utility that analyzes object memory usage and JVM memory layout for different data structures.

**Requirements:**
1. Calculate object overhead for different types
2. Analyze memory fragmentation patterns
3. Compare array vs ArrayList memory efficiency
4. Show memory alignment and padding effects

**Solution Approach:**
- Use Instrumentation API for object sizing
- Implement memory measurement utilities
- Create test objects with different field types
- Show memory layout differences between JVM implementations

---

### Problem 11: Advanced String Interning
**Difficulty:** ⭐⭐⭐⭐ Hard | **Time:** 50 minutes  
**Concept:** String pool management, custom interning, memory optimization

**Advanced String Problem** - Related to string deduplication concepts

**Description:**
Implement a custom string interning mechanism with memory management and performance monitoring.

**Requirements:**
1. Custom string pool with size limits
2. LRU eviction policy for pool management
3. Performance comparison with built-in intern()
4. Thread-safe implementation

**Solution Approach:**
- Use ConcurrentHashMap for thread safety
- Implement LRU using LinkedHashMap
- WeakReference for automatic cleanup
- Benchmark against String.intern()

---

### Problem 12: Multi-Type Generic Container
**Difficulty:** ⭐⭐⭐⭐ Hard | **Time:** 55 minutes  
**Concept:** Generics, type erasure, reflection, advanced OOP

**LeetCode:** [#146 - LRU Cache](https://leetcode.com/problems/lru-cache/) (similar complexity)

**Description:**
Create a type-safe container that can store multiple primitive types efficiently while maintaining type information at runtime.

**Requirements:**
1. Store primitives without boxing overhead where possible
2. Maintain type safety with generics
3. Handle type erasure limitations
4. Provide efficient access patterns

**Solution Approach:**
- Use separate arrays for different primitive types
- Implement type tokens for runtime type information
- Create efficient mapping between logical and physical storage
- Handle edge cases with type coercion

---

## Interview Simulation (2-3 comprehensive problems)

### Simulation Problem 1: Design a Memory-Efficient Text Processor
**Difficulty:** ⭐⭐⭐⭐ Interview | **Time:** 45-60 minutes  
**Comprehensive:** Multiple concepts combined

**Description:**
Design and implement a text processing system that handles large texts efficiently, demonstrating understanding of strings, memory management, and performance optimization.

**Interview Flow:**
1. **Initial Requirements:** "Process a 1GB text file, count word frequencies"
2. **Follow-ups:** 
   - "How would you handle memory constraints?"
   - "What if the text contains special characters?"
   - "How would you make this thread-safe?"
   - "Optimize for both time and space complexity"

**Key Concepts Tested:**
- String vs StringBuilder vs char arrays
- Memory management strategies
- Data structure choices (HashMap optimization)
- Stream processing vs loading entire file
- Character encoding considerations

**Expected Solution Evolution:**
```java
// Level 1: Basic implementation
public Map<String, Integer> countWords(String text) { ... }

// Level 2: Memory-efficient streaming
public Map<String, Integer> countWordsStream(InputStream input) { ... }

// Level 3: Optimized with custom data structures
public class OptimizedWordCounter { ... }
```

---

### Simulation Problem 2: Build a Java Object Inspector
**Difficulty:** ⭐⭐⭐⭐ Interview | **Time:** 50-70 minutes  
**Comprehensive:** OOP, reflection, memory analysis

**Description:**
Create a utility that inspects Java objects and provides detailed information about their structure, memory usage, and relationships.

**Interview Flow:**
1. **Initial:** "Show me all fields and methods of any Java object"
2. **Follow-ups:**
   - "Calculate the memory footprint"
   - "Handle circular references"
   - "Show inheritance hierarchy"
   - "Compare two objects for structural equality"

**Key Concepts Tested:**
- Reflection API usage
- Object graph traversal
- Memory calculation techniques
- Inheritance and polymorphism
- Exception handling for edge cases

---

### Simulation Problem 3: Implement a Custom ClassLoader
**Difficulty:** ⭐⭐⭐⭐⭐ Expert | **Time:** 60-90 minutes  
**Advanced Interview:** Senior developer level

**Description:**
Build a custom ClassLoader that can load Java classes from non-standard sources with security restrictions and performance optimizations.

**Interview Flow:**
1. **Core:** "Load .class files from a custom location"
2. **Security:** "Implement access restrictions"
3. **Performance:** "Add caching and optimization"
4. **Advanced:** "Handle versioning and hot-swapping"

**Key Concepts Tested:**
- Deep JVM internals understanding
- Class loading mechanism
- Security model implementation
- Advanced memory management
- System-level Java programming

---

## Problem-Solving Tips

### For Coding Problems:
1. **Always start with brute force** - then optimize
2. **Consider edge cases** - null, empty, boundary values
3. **Think about memory** - primitive vs wrapper implications
4. **Explain time/space complexity** - Big O notation
5. **Code clean and readable** - proper variable names, comments

### For Conceptual Questions:
1. **Draw diagrams** - memory layout, object relationships
2. **Provide examples** - concrete code snippets
3. **Mention alternatives** - different approaches and trade-offs
4. **Connect to real-world** - practical applications

### Performance Optimization Mindset:
1. **Measure first** - profile before optimizing
2. **Consider scale** - what works for 100 items vs 1M items
3. **Memory vs speed trade-offs** - discuss both dimensions
4. **JVM-specific optimizations** - JIT compiler behavior

---

## Success Metrics

### Beginner Level Target:
- [ ] Complete all 4 problems within time limits
- [ ] Explain concepts clearly with examples
- [ ] Handle basic edge cases

### Intermediate Level Target:
- [ ] Optimize solutions for performance
- [ ] Demonstrate memory efficiency awareness
- [ ] Show understanding of JVM behavior

### Advanced Level Target:
- [ ] Design scalable solutions
- [ ] Handle complex edge cases gracefully
- [ ] Explain JVM internals confidently

**Next:** [Quiz Questions JSON](quiz-questions.json) | **Up:** [Java Fundamentals Reading](java-fundamentals-reading.md)
