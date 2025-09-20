// let container = new Set();

// let dups = [];
// function returnDuplicates(arr) {
//   for (let i = 0; i < arr.length; i++) {
//     if (container.has(arr[i]) && dups[dups.length - 1] != arr[i]) {
//       dups.push(arr[i]);
//     } else {
//       container.add(arr[i]);
//     }
//   }
//   return dups;
// }

// let duplicatenum = returnDuplicates(arr);
// console.log(duplicatenum);

// let arr = [1, 2, 2, 3, 3, 3, 4, 4, 5];

// function findEle(arr, element) {
//   for (let index = 0; index < arr.length; index++) {
//     if (arr[index] == element) {
//       return index;
//     }
//   }
//   return -1;
// }

// console.log(findEle(arr, 2));

// let arr = [1, 2, -2, 3, 3, -3, 4, 4, 5];
// let negativeNumber = [];
// function returnNegative(array) {
//   let count = 0;
//   for (let index = 0; index < array.length; index++) {
//     const element = array[index];

//     if (element < 0) {
//       negativeNumber.push(element);
//       count++;
//     }
//   }

//   console.log("Total Negative Number are = " + count);
//   return negativeNumber;
// }
// console.log(returnNegative(arr));

// arr = [1, 2, -2, 23, 3, 3, -3, 4, 4, 5, 7];
// let largest = -Infinity;

// function getLargest(array) {
//   for (let index = 0; index < array.length; index++) {
//     const element = array[index];

//     if (element > largest) {
//       largest = element;
//     }
//   }
//   return "largest number in array is " + largest;
// }

// console.log(getLargest(arr));

// arr = [1, 2, 2, 23, 3, 3, 3, 4, 4, 5, 7];
// let smallest = Infinity;
// function findSmallest(array) {
//   for (let i = 0; i < array.length; i++) {
//     let Element = array[i];

//     if (Element < smallest) {
//       smallest = Element;
//     }
//   }
//   return smallest;
// }

// console.log(findSmallest(arr));

// arr = [4, 4, 4, 4];

// let secondLarge;
// let largest = (secondLarge = -Infinity);

// function secondLargest(array) {
//   for (let index = 0; index < array.length; index++) {
//     const element = array[index];

//     if (element > largest) {
//       secondLarge = largest;
//       largest = element;
//     } else if (element > secondLarge && element < largest) {
//       secondLarge = element;
//     }
//   }
//   return "Second Largest Element is " + secondLarge;
// }

// console.log(secondLargest(arr));

// function pattern1(num) {
//   for (let i = 0; i < num; i++) {
//     let row = "";
//     for (let j = 0; j < num; j++) {
//       row = row + "#";
//     }
//     console.log(row);
//   }
// }

// console.log(pattern1(5));

// function pattern1(num) {
//   for (let i = 0; i < num; i++) {
//     let row = "";
//     for (let j = 0; j < i + 1; j++) {
//       row = row + "#";
//     }
//     console.log(row);
//   }
// }

// console.log(pattern1(5));

// function pattern1(num) {
//   for (let i = 0; i < num; i++) {
//     let row = "";
//     for (let j = 1; j <= i + 1; j++) {
//       row = row + j;
//     }
//     console.log(row);
//   }
// }

// console.log(pattern1(5));

// function pattern1(num) {
//   for (let i = 0; i < num; i++) {
//     let row = "";
//     for (let j = 1; j <= i + 1; j++) {
//       row = row + j;
//     }
//     console.log(row);
//   }
// }

// console.log(pattern1(5));
//\\//\\//\\//\\//\\//\\//\\//\\//\\//\\/\\\//\/\/\\
// function pattern1(num) {
//   for (let i = 0; i < num; i++) {
//     let row = "";
//     for (let j = 0; j < num - (i + 1); j++) {
//       row = row + " ";
//     }
//     for (k = 0; k < i + 1; k++) {
//       row = row + "*";
//     }
//     console.log(row);
//   }
// }

// console.log(pattern1(5));
//\\//\\//\\//\\//\\//\\//\\//\\//\\//\\/\\\//\/\/\\

// function pattern1(num) {
//   for (let i = 0; i < num; i++) {
//     let row = "";
//     let key = 1;
//     for (let j = 0; j < i + 1; j++) {
//       row = row + key;
//       if (key == 1) {
//         key = 0;
//       } else {
//         key = 1;
//       }
//     }

//     console.log(row);
//   }
// }

// console.log(pattern1(5));

// function countDigit(num) {
//   if (num == 0) {
//     return 1;
//   }
//   let count = 0;
//   while (num > 0) {
//     count++;
//     num = Math.floor(num / 10);
//   }
//   return count;
// }

// console.log(countDigit(0));

// function isPalendrome(num) {
//   let revers = "";
//   let number = num;

//   if (num < 0) {
//     num = num * -1;
//   }
//   while (num > 0) {
//     let digit = num % 10;
//     revers = revers + digit;
//     console.log(revers);

//     num = Math.floor(num / 10);
//   }
//   if (number < 0) {
//     revers = revers * -1;
//     console.log(revers);
//   }
//   if (number == revers) {
//     return true;
//   } else return false;
// }

// console.log(isPalendrome(-1));

// function isPalendrome(n) {
//   let revers = 0;
//   let orignal = n;
//   n = Math.abs(n);
//   if (n < 0) {
//     return false;
//   }
//   while (n > 0) {
//     let rem = n % 10;

//     revers = revers * 10 + rem;

//     n = Math.floor(n / 10);
//   }

//   if (revers === orignal) {
//     return true;
//   } else return false;
// }
// console.log(isPalendrome(121));

// function reversNumber(n) {
//   let revers = 0;
//   let orignal = n;
//   n = Math.abs(n);

//   while (n > 0) {
//     let rem = n % 10;

//     revers = revers * 10 + rem;

//     n = Math.floor(n / 10);
//   }

//   if (orignal < 0) {
//     return revers * -1;
//   } else return revers;
// }
// console.log(reversNumber(-123));

// -------------------------- array

// function removeDups(nums) {
//   let x = 0;

//   for (let i = 0; i < nums.length; i++) {
//     if (nums[i] > nums[x]) {
//       ++x;

//       nums[x] = nums[i];
//     }
//   }
//   return nums;
// }

// console.log(removeDups(arr));

// let arr = [1, 2, 2, 3, 4, 4, 5, 5, 6, 6, 6, 9];

// function removeElement(array, val) {
//   let x = 0;
//   for (let i = 0; i < array.length; i++) {
//     if (array[i] != val) {
//       array[x] = array[i];
//       x++;
//     }
//   }
//   return array;
// }

// var removeElementt = function (nums, val) {
//   let x = 0;
//   for (let i = 0; i < nums.length; i++) {
//     if (nums[i] != val) {
//       nums[x] = nums[i];
//       x++;
//     }
//   }
//   return x;
// };

// console.log(removeElement(arr, 2));

// arr = ["r", "a", "h", "u", "l"];

// var reverseString = function (arr) {
//   let rstr = [];

//   for (let i = arr.length - 1; i >= 0; i--) {
//     rstr.push(arr[i]);
//   }
//   console.log(rstr);
// };

// reverseString(arr);

// prices = [2, 4, 1];

// var maxProfit = function (prices) {
//   let minP = Infinity;
//   let maxP = -Infinity;

//   for (let i = 0; i < prices.length; i++) {
//     if (prices[i] < minP) {
//       minP = prices[i];
//     }
//   }
//   console.log(minP);

//   for (let j = prices.indexOf(minP); j <= prices.length; j++) {
//     if (prices[j] > maxP) {
//       maxP = prices[j];
//     }
//     console.log(maxP);
//   }

//   let profit = maxP - minP;

//   if (profit <= 0) {
//     return 0;
//   } else return profit;
// };

// console.log(maxProfit(prices));
