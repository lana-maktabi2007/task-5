// 1. Reverse a String
// Problem: Write a function that takes a string as an argument and returns the string reversed.

// Example:
// Input: "javascript"
// Output: "tpircsavaj"

function reverseString(str){
    let reversed=""
    for(let i=str.length-1;i>=0;i--){
        reversed+=str[i]
    }
    return reversed
}
console.log(reverseString("javascript"))
console.log(reverseString("Hello World"))



// 2. Palindrome Check
// Problem: Write a function that checks if a given string is a palindrome (reads the same forwards and backward). It should return true if it is a palindrome and false if it is not.

// Example:
// Input: "madam"
// Output: true
// Input: "hello"
// Output: false


function palindrome(str){
    for (let i= 0; i < str.length/2; i++) {
        if (str[i] == str[str.length-(1+i)])
            return true
        else 
            return false
    }
}
console.log(palindrome("madam"))
console.log(palindrome("hello"))


// 3. Find the Maximum Number in an Array
// Problem: Write a function that takes an array of numbers and returns the largest number in it.

// Example:
// Input: [1, 5, 3, 9, 2]
// Output: 9

function findMax(arr){
    let max=arr[0]
    for (let i = 0; i < arr.length; i++) {
        if (arr[i]>max) {
            max=arr[i]
        }
    }
    return max
}
console.log(findMax([1,5,3,9,2]))
console.log(findMax([-3,-2,-5]))
console.log(findMax([-3,-2,0,-9]))



// 4. Factorial Calculation
// Problem: Write a function that calculates the factorial of a given number. (The factorial of 5 is 5 * 4 * 3 * 2 * 1).

// Example:
// Input: 5
// Output: 120

function fac(n){
    let result=1
    for(let i=n;i>=1;i--){
        result*=i
    }
    return result
}
let n=prompt("input a number(Factorial Calculation)")
while(n<0){
    n=prompt("input a number bigger than zero")
}
console.log(n +"!=" +fac(n))


// 5. Prime Number Check
// Problem: Write a function that takes an integer num and checks if it is a prime number. A prime number is a natural number greater than 1 that has no positive divisors other than 1 and itself. The function should return true if the number is prime and false otherwise.

// Example:
// Input: 7
// Output: true
// Input: 10
// Output: false (because it's divisible by 2 and 5)

function prime(n){
    if (n<=1) {
        return "enter a number bigger than 1"
    }
    for (let i = 2; i < n; i++) {
        if(n % i === 0){
            return false
        }
    }
    return true
}
// let num=prompt("Enter a number:")
// while (num<=1) {
//         num=prompt("Enter a number greater than 1")
//     }
console.log(prime(7))
console.log(prime(10))


// 6. Remove Duplicates from an Array
// Problem: Write a function that takes an array and returns a new array containing only the unique elements (no duplicates).

// Example:
// Input: [1, 2, 2, 3, 4, 4, 5]
// Output: [1, 2, 3, 4, 5]



function duplicates(arr){
    let newArr=[]
    for (let i = 0; i < arr.length; i++) {
        let found=false
        for (let j= 0; j < newArr.length; j++) {
            if (arr[i]==newArr[j]) {
                found=true
            }
        }
        if (found==false) {
            newArr[newArr.length]=arr[i]
        }
    }
    return newArr
}
console.log(duplicates([1,2,2,3,4,4,5]))


// 7. Find the Missing Number in a Sequence
// Problem: You are given an array containing 99 unique numbers whose values range from 1 to 100. Write a function to find the missing number.

// Example:
// Input: An array containing all numbers from 1 to 100 except for the number 55.
// Output: 55

function missingNum(arr){
    for (let i= 1; i <=100; i++) {
        let found=false
        for (let j = 0; j < arr.length; j++) {
            if (i==arr[j]) {
                found=true
            }
        }
        if (found==false) {
                return i
            }
    }
}
let arr = [
1, 2, 3, 4, 5, 6, 7, 8, 9, 10,
11, 12, 13, 14, 15, 16, 17, 18, 19, 20,
21, 22, 23, 24, 25, 26, 27, 28, 29, 30,
31, 32, 33, 34, 35, 36, 37, 38, 39, 40,
41, 42, 43, 44, 45, 46, 47, 48, 49, 50,
51, 52, 53, 54, 56, 57, 58, 59, 60,
61, 62, 63, 64, 65, 66, 67, 68, 69, 70,
71, 72, 73, 74, 75, 76, 77, 78, 79, 80,
81, 82, 83, 84, 85, 86, 87, 88, 89, 90,
91, 92, 93, 94, 95, 96, 97, 98, 99, 100
]
console.log(missingNum(arr))



// 8. Capitalize the First Letter of Each Word
// Problem: Write a function that takes a sentence and returns a new sentence with the first letter of each word capitalized.

// Example:
// Input: "hello world from javascript"
// Output: "Hello World From Javascript"

function Capitalize (str){
    let result=""
    let newWord=true
    for (let i = 0; i < str.length; i++) {
        if (newWord==true && str[i] != " ") {
            result += str[i].toUpperCase()
            newWord=false
        }
        else{
            result += str[i]
        }
        if (str[i] == " ") {
            newWord=true
        }
    }
    return result
}
console.log(Capitalize("hello world from javascript"))




// 9. Anagram Check
// Problem: Write a function to check if two strings are anagrams of each other (contain the same characters with the same frequency).

// Example:
// Input: "listen", "silent"
// Output: true
// Input: "hello", "world"
// Output: false

function Anagram(str1,str2){
    if (str1.length !== str2.length) {
        return false
    }
    let used=[]
    for (let i = 0; i < str1.length; i++) {
        let found=false
        for (let j = 0; j < str2.length; j++) {
            if (str1[i] === str2[j] && !used[j]) {
                used[j]=true
                found=true
                break
            }
            
        }
        if (found == false) {
            return false
        }
    }
    return true
}
console.log(Anagram("listen","silent"))
console.log(Anagram("hello","world"))






// 10. Chunk an Array
// Problem: Write a function that takes an array and a size number, and splits the array into subarrays of the specified size.

// Example:
// Input: [1, 2, 3, 4, 5, 6, 7], 3
// Output: [[1, 2, 3], [4, 5, 6], [7]]

function chunkArr(arr,size){
    let result=[]
    let chunk=[]
    let j=0
    let k=0
    for (let i = 0; i < arr.length; i++) {
        chunk[j]=arr[i]
        j++
        if (j == size) {
            result[k]=chunk
            k++
            chunk=[]
            j=0
        }
    }
    if (j>0) {
        result[k]=chunk
    }
    return result
}
console.log(chunkArr([1,2,3,4,5,6,7],3))


// 11. Find a Pair of Numbers that Sum to a Target Value
// Problem: Write a function that takes an array of numbers and a target number, and returns the first pair of numbers from the array that sum up to the target.

// Example:
// Input: [10, 5, 2, 7, 8, 3], 10
// Output: [2, 8]

function findPair(arr,target){
    for (let i = 0; i < arr.length; i++) {
        for (let j = i+1; j < arr.length; j++) {
            if (arr[i]+arr[j]==target) {
                return [arr[i],arr[j]]
            }
        }
    }
    return []
}
console.log(findPair([10,5,2,7,8,3],10))





// 12. Rotate an Array to the Left
// Problem: Write a function that takes an array and a number n, and rotates the array elements to the left by n positions.

// Example:
// Input: [1, 2, 3, 4, 5], 2
// Output: [3, 4, 5, 1, 2]


function rotate(arr,n){
    let newArr = []
    for (let i = n; i < arr.length ; i++) {
        newArr[i-n] = arr[i]
    }
    for (let i = 0;  i< n; i++) {
        newArr[arr.length-n+i]=arr[i]
    }
    return newArr
}
console.log(rotate([1,2,3,4,5],2))
console.log(rotate([1,2,3,4,5],3))




// 13. Find the Intersection of Two Arrays
// Problem: Write a function that takes two arrays and returns a new array containing only the elements that are common to both arrays (the intersection).

// Example:
// Input: [1, 2, 3, 4], [3, 4, 5, 6]
// Output: [3, 4]

function intersection(arr1,arr2){
    let newArr=[]
    let k=0
    for (let i = 0; i < arr1.length; i++) {
        for (let j = 0; j < arr2.length; j++) {
            if (arr1[i] == arr2[j]) {
                newArr[k]=arr1[i]
                k++
            }
        }
    }
    return newArr
}
console.log(intersection([1,2,3,4],[3,4,5,6]))



// 14. Count Character Frequency in a String
// Problem: Write a function that takes a string and returns an object representing a frequency map, where each key is a character and its value is the number of times it appears.

// Example:
// Input: "hello"
// Output: { h: 1, e: 1, l: 2, o: 1 }

function countFrequency(str){
    let frequency={}
    for (let i = 0; i < str.length; i++) {
        if (frequency[str[i]]) {
            frequency[str[i]]++
        }
        else{
            frequency[str[i]]=1
        }
        
    }
    return frequency
}
console.log(countFrequency("hello"))
console.log(countFrequency("lanaa"))





// 15. Flatten a Nested Array
// Problem: Write a function that flattens a nested array (an array containing elements that may themselves be arrays) into a single, flat array.

// Example:
// Input: [1, [2, 3], [4, [5, 6]]]
// Output: [1, 2, 3, 4, 5, 6]

function flatten(arr){
    let result=[]
    for (let i = 0; i < arr.length; i++) {
        if (Array.isArray(arr[i])) {
            result= result.concat(flatten(arr[i]))
        }
        else{
            result[result.length]=arr[i]
        }
        
    }
    return result
}
console.log(flatten([1,[2,3],[4,[5,6]]]))



// 16. Find the Longest Word in a Sentence
// Problem: Write a function that takes a sentence and returns the longest word in it. If there are multiple words with the same maximum length, return the first one that appears.

// Example:
// Input: "The quick brown fox jumped over the lazy dog"
// Output: "jumped"

function longestWord(sentence){
    let word=""
    let longest=""
    for (let i = 0; i <= sentence.length; i++) {
        if (sentence[i] != " " && i<sentence.length) {
            word += sentence[i]
        }
        else{
            if (word.length > longest.length) {
                longest = word
            }
            word= ""
        }
    }
    return longest
}
console.log(longestWord("The quick brown fox jumped over the lazy dog"))
console.log(longestWord("lana bahaa aldein maktabi"))

// 17. Find the Most Frequent Element in an Array
// Problem: Write a function that takes an array of numbers or strings and returns the most frequently occurring element.

// Example:
// Input: [1, 2, 3, 2, 2, 4, 5, 2]
// Output: 2
// Input: ['a', 'b', 'c', 'a', 'b', 'a']
// Output: 'a'

function frequentElement(arr){
    let maxCount = 0
    let mostFrequent
    for (let i = 0; i < arr.length; i++) {
        let count =0
        for (let j = 0; j < arr.length; j++) {
            if (arr[i] == arr[j]) {
                count++
            }
            
        }
        if (count > maxCount) {
            maxCount = count
            mostFrequent = arr[i]
        }
    }
    return mostFrequent
}
console.log( frequentElement([1,2,3,2,2,4,5,2]))
console.log( frequentElement(['a', 'b', 'c', 'a', 'b', 'a']))


// 18. Sort an Array of Objects by a Property
// Problem: You have an array of objects, where each object represents a person with a name and age. Write a function to sort the array by age in ascending order (from youngest to oldest) without using Array.prototype.sort.

// Example:
// Input: [{ name: "Alice", age: 30 }, { name: "Bob", age: 25 }, { name: "Charlie", age: 35 }]
// Output: [{ name: "Bob", age: 25 }, { name: "Alice", age: 30 }, { name: "Charlie", age: 35 }]
// Solution: (Using Bubble Sort algorithm)

function sortByAge(people){
    for (let i = 0; i < people.length-1 ; i++) {
        for (let j = 0; j < people.length-1-i ; j++) {
            if (people[j].age > people[j+1].age ) {
                let temp =people[j]
                people[j]=people[j+1]
                people[j+1]=temp
            }
        }
    }
    return people
}
let people = [{ name: "Alice", age: 30 }, { name: "Bob", age: 25 }, { name: "Charlie", age: 35 }]
console.log(sortByAge(people))


// 19. Find the First Non-Repeating Character
// Problem: Write a function that takes a string and finds the first character that does not repeat.

// Example:
// Input: "swiss"
// Output: "w"
// Input: "aabbcc"
// Output: null (or a suitable message)

function nonRepating(str){
    for (let i = 0; i < str.length; i++) {
        let count =0
        for (let j = 0; j < str.length; j++) {
            if (str[i] == str[j]) {
                count++
            }
            
        }
        if (count == 1) {
            return str[i]
        }
    }
    return null
}
console.log(nonRepating("swiss"))
console.log(nonRepating("aabbcc"))



// 20. Symmetric Difference of Two Arrays
// Problem: Write a function that takes two arrays and returns a new array containing the elements that are present in one of the arrays, but not in both.

// Example:
// Input: [1, 2, 3], [3, 4, 5]
// Output: [1, 2, 4, 5]

function SymmetricDifference(arr1,arr2){
    let result=[]
    let k=0
    for (let i = 0; i < arr1.length; i++) {
        let found=false
        for (let j = 0; j < arr2.length; j++) {
            if (arr1[i]==arr2[j]) {
                found=true
                break
            }
        }
        if (found==false) {
            result[k]=arr1[i]
            k++
        }
    }
    for (let i = 0; i < arr2.length; i++) {
        let found=false
        for (let j = 0; j < arr1.length; j++) {
            if (arr2[i]==arr1[j]) {
                found=true
                break
            }
        }
        if (found==false) {
            result[k]=arr2[i]
            k++
        }
    }
    return result
}
console.log(SymmetricDifference([1,2,3],[3,4,5]))