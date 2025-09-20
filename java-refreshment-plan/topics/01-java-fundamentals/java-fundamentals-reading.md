# Java Fundamentals - Study Notes

## Quick Summary
Core Java concepts including JVM architecture, memory management, and fundamental language features that form the foundation for all Java interviews. These concepts are tested in 90%+ of Java interviews in Poland.

## Core Concepts

### JVM Architecture & Memory Management
**Interview Importance:** ⭐⭐⭐⭐⭐

**Key Components:**
- **JVM (Java Virtual Machine):** Platform-specific runtime that executes bytecode
- **JRE (Java Runtime Environment):** JVM + core libraries needed to run Java programs  
- **JDK (Java Development Kit):** JRE + development tools (javac, javadoc, etc.)

**Memory Areas:**
```java
// Heap Memory Example
public class MemoryDemo {
    private static int staticVar = 100;        // Method Area
    private int instanceVar = 200;            // Heap (with object)
    
    public void demonstrateMemory() {
        int localVar = 300;                   // Stack
        String str = "Hello";                 // String Pool (Heap)
        String dynamicStr = new String("World"); // Heap
        
        System.out.println("Local: " + localVar);
    }
}
```

**Common Interview Trap:** Difference between stack and heap allocation
- **Stack:** Method calls, local variables, partial results (LIFO)
- **Heap:** Objects, instance variables, shared among threads

### Garbage Collection Basics
**Interview Importance:** ⭐⭐⭐⭐⭐

**Major GC Algorithms:**
1. **Serial GC:** Single-threaded, suitable for small applications
2. **Parallel GC:** Multi-threaded, default for server applications  
3. **G1 GC:** Low-latency collector for large heaps
4. **ZGC/Shenandoah:** Ultra-low latency collectors (Java 11+)

```java
// Demonstrating object lifecycle
public class GCDemo {
    public static void main(String[] args) {
        // Creating objects - allocated in heap
        StringBuilder sb = new StringBuilder();
        for(int i = 0; i < 1000; i++) {
            sb.append("data").append(i);
        }
        // sb goes out of scope - eligible for GC
        
        // Suggesting GC (not guaranteed)
        System.gc(); // Usually not recommended in production
        
        // Memory usage information
        Runtime runtime = Runtime.getRuntime();
        System.out.println("Used memory: " + 
            (runtime.totalMemory() - runtime.freeMemory()) / 1024 / 1024 + " MB");
    }
}
```

**Interview Question:** "When does an object become eligible for garbage collection?"
**Answer:** When there are no more reachable references to the object from any live thread.

### Platform Independence
**Interview Importance:** ⭐⭐⭐⭐

**"Write Once, Run Anywhere" (WORA):**
```bash
# Java compilation process
Source Code (.java) → Compiler (javac) → Bytecode (.class) → JVM → Machine Code
```

```java
// This code runs identically on Windows, Linux, macOS
public class PlatformDemo {
    public static void main(String[] args) {
        System.out.println("OS: " + System.getProperty("os.name"));
        System.out.println("Java Version: " + System.getProperty("java.version"));
        System.out.println("File separator: " + System.getProperty("file.separator"));
    }
}
```

**Common Interview Trap:** "Is Java completely platform independent?"
**Answer:** No, JVM is platform-dependent, but Java bytecode is platform-independent.

### Data Types & Variables  
**Interview Importance:** ⭐⭐⭐⭐

**Primitive Data Types:**
```java
public class DataTypesDemo {
    // Primitive types (stored in stack)
    byte byteVar = 127;           // 8 bits, -128 to 127
    short shortVar = 32767;       // 16 bits, -32,768 to 32,767
    int intVar = 2147483647;      // 32 bits, ~-2.1B to 2.1B
    long longVar = 9223372036854775807L; // 64 bits
    
    float floatVar = 3.14f;       // 32 bits, single precision
    double doubleVar = 3.14159;   // 64 bits, double precision
    
    char charVar = 'A';           // 16 bits, Unicode character
    boolean boolVar = true;       // 1 bit (JVM dependent)
    
    // Reference types (stored in heap)
    String stringVar = "Hello World";
    Integer integerWrapper = 42;
    
    public void demonstrateAutoboxing() {
        // Autoboxing: primitive to wrapper
        Integer autoboxed = 100;    // int → Integer
        
        // Unboxing: wrapper to primitive  
        int unboxed = autoboxed;    // Integer → int
        
        // Watch out for null pointer exceptions!
        Integer nullInteger = null;
        // int dangerous = nullInteger; // Throws NullPointerException!
    }
}
```
**Interview Trap:** Integer caching (-128 to 127)
```java
public class IntegerCachingDemo {
    public static void main(String[] args) {
        Integer a = 100;
        Integer b = 100;
        System.out.println(a == b);        // true (cached)
        
        Integer c = 200; 
        Integer d = 200;
        System.out.println(c == d);        // false (not cached)
        System.out.println(c.equals(d));   // true (value comparison)
    }
}
```

### String Handling Fundamentals
**Interview Importance:** ⭐⭐⭐⭐⭐

**String Pool & Immutability:**
```java
public class StringDemo {
    public void demonstrateStringBehavior() {
        // String literals go to string pool
        String s1 = "Hello";
        String s2 = "Hello"; 
        System.out.println(s1 == s2);           // true (same reference)
        
        // new keyword creates new object in heap
        String s3 = new String("Hello");
        System.out.println(s1 == s3);           // false (different references)
        System.out.println(s1.equals(s3));      // true (same content)
        
        // String concatenation creates new objects
        String result = s1 + " World";          // Creates new String object
    }
    
    public void stringBuilderExample() {
        // For multiple concatenations, use StringBuilder
        StringBuilder sb = new StringBuilder();
        for(int i = 0; i < 1000; i++) {
            sb.append("item").append(i).append(" ");
        }
        String result = sb.toString();
        
        // StringBuffer is thread-safe (synchronized)
        // StringBuilder is faster but not thread-safe
    }
}
```

**Performance Comparison:**
- **String:** Immutable, use for few concatenations
- **StringBuilder:** Mutable, not thread-safe, best performance
- **StringBuffer:** Mutable, thread-safe, slightly slower than StringBuilder

### Access Modifiers & Scope
**Interview Importance:** ⭐⭐⭐⭐

```java
public class AccessModifierDemo {
    public int publicVar = 1;        // Accessible everywhere
    protected int protectedVar = 2;   // Same package + subclasses  
    int packageVar = 3;              // Same package only (default)
    private int privateVar = 4;       // Same class only
    
    public void demonstrateAccess() {
        // All accessible within same class
        System.out.println(publicVar + protectedVar + packageVar + privateVar);
    }
}

class SamePackageClass {
    public void accessTest() {
        AccessModifierDemo demo = new AccessModifierDemo();
        // demo.publicVar;     ✓ Accessible
        // demo.protectedVar;  ✓ Accessible (same package)
        // demo.packageVar;    ✓ Accessible (same package)
        // demo.privateVar;    ✗ Not accessible
    }
}
```

## Common Interview Traps

### 1. Final Keyword Confusion
```java
public class FinalDemo {
    final int CONSTANT = 100;                    // Cannot reassign
    final List<String> finalList = new ArrayList<>(); // Reference final, not content
    
    public void demonstrateFinal() {
        // CONSTANT = 200;                      // Compilation error
        finalList.add("item");                  // ✓ Allowed - modifying content
        // finalList = new ArrayList<>();       // ✗ Not allowed - reassigning reference
    }
}
```

### 2. Static Initialization Order
```java
public class StaticOrderDemo {
    static int staticVar = initializeStatic();
    static { 
        System.out.println("Static block executed");
    }
    
    static int initializeStatic() {
        System.out.println("Static variable initialized");
        return 42;
    }
    
    // Output order: 
    // 1. Static variable initialized
    // 2. Static block executed
}
```
## AI/LLM Integration Tips

### How to Leverage AI for Java Fundamentals

**1. Code Review and Optimization:**
```java
// Ask AI: "How can I optimize this code for memory usage?"
public class BeforeOptimization {
    public String processData(List<String> items) {
        String result = "";
        for (String item : items) {
            result = result + item + ",";  // Inefficient string concatenation
        }
        return result;
    }
}

// AI-suggested improvement:
public class AfterOptimization {
    public String processData(List<String> items) {
        return String.join(",", items);  // Much more efficient
    }
}
```

**2. Understanding JVM Internals:**
- Use AI to explain complex GC logs
- Ask for visualization of memory allocation patterns
- Get explanations of bytecode for specific Java constructs

**3. Interview Preparation:**
```java
// Ask AI: "Generate variations of this interview question"
// Original: "Explain the difference between String and StringBuilder"
// AI can create: Multiple angles, code examples, follow-up questions
```

**4. Debugging Complex Scenarios:**
```java
// Present this to AI: "Why does this code behave differently?"
Integer a = 128;
Integer b = 128;
System.out.println(a == b); // false - AI can explain Integer caching
```

## Curated External Resources

### Essential Reading (Priority Order):

1. **[Oracle Java Documentation - Language Basics](https://docs.oracle.com/javase/tutorial/java/nutsandbolts/)**
   - **Why:** Authoritative source for Java fundamentals
   - **Focus:** Data types, operators, control flow
   - **Time:** 2-3 hours

2. **[Baeldung - Java Memory Management](https://www.baeldung.com/java-memory-management)**
   - **Why:** Excellent practical examples of heap/stack
   - **Focus:** Memory allocation, GC concepts
   - **Time:** 1-2 hours

3. **[GeeksforGeeks - Java Fundamentals Quiz](https://www.geeksforgeeks.org/java-gq/)**
   - **Why:** Interview-focused questions with explanations
   - **Focus:** Quick knowledge testing
   - **Time:** 30 minutes

4. **[Java Code Geeks - JVM Internals](https://www.javacodegeeks.com/2012/04/jvm-run-time-data-areas.html)**
   - **Why:** Deep dive into JVM architecture
   - **Focus:** Runtime data areas, class loading
   - **Time:** 1 hour

5. **[DZone - Java Performance Optimization](https://dzone.com/articles/java-performance-optimization-how-to-make-your-ja)**
   - **Why:** Practical performance tips for interviews
   - **Focus:** Memory optimization, best practices
   - **Time:** 45 minutes

### Video Resources:
- **[Java Memory Model - YouTube](https://www.youtube.com/results?search_query=java+memory+model+explained)** (Search for recent videos)
- **[Garbage Collection Explained - YouTube](https://www.youtube.com/results?search_query=java+garbage+collection+tutorial)**

## Related LeetCode Problems

### String Manipulation (Fundamental Concepts):
- **[#14 - Longest Common Prefix](https://leetcode.com/problems/longest-common-prefix/)** (Easy) DONE
- **[#125 - Valid Palindrome](https://leetcode.com/problems/valid-palindrome/)** (Easy) DONE
- **[#344 - Reverse String](https://leetcode.com/problems/reverse-string/)** (Easy)
- **[#387 - First Unique Character](https://leetcode.com/problems/first-unique-character-in-a-string/)** (Easy)

### Memory & Data Types:
- **[#1 - Two Sum](https://leetcode.com/problems/two-sum/)** (Easy) - HashMap usage
- **[#217 - Contains Duplicate](https://leetcode.com/problems/contains-duplicate/)** (Easy) - Set operations
- **[#242 - Valid Anagram](https://leetcode.com/problems/valid-anagram/)** (Easy) - Character arrays

### Object-Oriented Concepts:
- **[#146 - LRU Cache](https://leetcode.com/problems/lru-cache/)** (Medium) - OOP design
- **[#155 - Min Stack](https://leetcode.com/problems/min-stack/)** (Easy) - Class design
- **[#348 - Design Tic-Tac-Toe](https://leetcode.com/problems/design-tic-tac-toe/)** (Medium) - OOP principles

### Algorithm Fundamentals:
- **[#26 - Remove Duplicates](https://leetcode.com/problems/remove-duplicates-from-sorted-array/)** (Easy)
- **[#27 - Remove Element](https://leetcode.com/problems/remove-element/)** (Easy)
- **[#35 - Search Insert Position](https://leetcode.com/problems/search-insert-position/)** (Easy)

### HackerRank Alternatives:
- **[Java Introduction Track](https://www.hackerrank.com/domains/java/java-introduction)**
- **[Java Strings](https://www.hackerrank.com/domains/java/java-strings)**
- **[Java Data Structures](https://www.hackerrank.com/domains/java/java-data-structure)**

## Interview Success Checklist

### Before the Interview:
- [ ] Can explain JVM, JRE, JDK differences clearly
- [ ] Understand heap vs stack memory allocation  
- [ ] Know all 8 primitive data types and their ranges
- [ ] Can write and explain autoboxing/unboxing examples
- [ ] Understand string immutability and string pool
- [ ] Know access modifier rules and scope
- [ ] Can explain garbage collection basics

### During the Interview:
- [ ] Draw memory diagrams when explaining concepts
- [ ] Provide code examples for abstract concepts
- [ ] Mention performance implications of different approaches
- [ ] Connect fundamentals to real-world development scenarios
- [ ] Show awareness of modern Java features (17+) when relevant

### Red Flags to Avoid:
- ❌ Saying "Java is 100% object-oriented" (primitives exist)
- ❌ Confusing stack/heap allocation
- ❌ Not knowing Integer caching behavior
- ❌ Using == for string comparison in examples
- ❌ Mixing up method overloading and overriding

---

## Summary

Java fundamentals form the foundation of all advanced concepts. Master these basics thoroughly as they appear in 90%+ of Java interviews. Focus on:

1. **Memory management** - heap/stack allocation, GC basics
2. **Data types** - primitives vs objects, autoboxing, caching
3. **String handling** - immutability, string pool, StringBuilder
4. **Object-oriented basics** - access modifiers, method overloading
5. **JVM architecture** - compilation process, platform independence

Remember: Interviewers often ask fundamental questions to senior developers to test depth of understanding, not just surface knowledge.

**Next Topic:** [OOP Concepts](../02-oop-concepts/oop-concepts-reading.md)
