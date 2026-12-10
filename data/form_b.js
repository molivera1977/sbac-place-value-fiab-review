/* SBAC Practice: Place Value & Multidigit Whole Numbers — Test B. Written by tools/gen_pv.js; checked by tools/check_pv.js.
   Every question is new (no number or name from the real test); the order and the wording frames are the real FIAB's. */
window.FORM_B = [
 {
  "id": "B01",
  "spot": 1,
  "type": "grid",
  "q": "Select **True** or **False** for each comparison.",
  "cols": [
   "True",
   "False"
  ],
  "rows": [
   {
    "text": "690 = 600 + 9",
    "answer": "False",
    "why": "600 + 9 is 609. 690 is not equal to 609. So this is false."
   },
   {
    "text": "three thousand eight > 3 thousands + 8 ones",
    "answer": "False",
    "why": "Three thousand eight is 3008. 3 thousands + 8 ones is 3008. They are equal. Equal is not greater. So this is false."
   },
   {
    "text": "one thousand nine < one thousand ninety",
    "answer": "True",
    "why": "One thousand nine is 1009. One thousand ninety is 1090. 1009 is less than 1090. So this is true."
   }
  ],
  "explanation": "False: 600 + 9 is 609. 690 is not equal to 609. So this is false. False: Three thousand eight is 3008. 3 thousands + 8 ones is 3008. They are equal. Equal is not greater. So this is false. True: One thousand nine is 1009. One thousand ninety is 1090. 1009 is less than 1090. So this is true."
 },
 {
  "id": "B02",
  "spot": 2,
  "type": "entry",
  "q": "Round 76,451 to the nearest hundred. Enter your answer in the response box.",
  "answer": "76,500",
  "accept": [
   "76500"
  ],
  "slips": {
   "76000": {
    "tag": "Rounded to the wrong place",
    "say": "76,000 is rounded to the nearest thousand. This asks for the nearest hundred: 76,500."
   },
   "76400": {
    "tag": "Kept it the same (it goes up 1)",
    "say": "76,400 is not it. The circled number is 5. That is 5 to 9. So the underlined number goes up 1. 76,451 rounds to 76,500."
   },
   "76450": {
    "tag": "Rounded to the wrong place",
    "say": "76,450 is rounded to the nearest ten. This asks for the nearest hundred: 76,500."
   }
  },
  "explanation": "Underline the hundreds digit: 4. Circle the digit to its right: 5. 5 is 5 to 9. So the underlined number goes up 1. The 4 becomes 5. The digits after it become zeros. 76,451 rounds to 76,500.",
  "explain": {
   "work": [
    "76,400 … 76,451 … 76,500",
    "76,451 → 76,500"
   ]
  }
 },
 {
  "id": "B03",
  "spot": 3,
  "type": "entry",
  "digit": true,
  "q": "What digit can you put in the box to make the comparison true?\n63,□90 > 63,591",
  "answer": "6, 7, 8, or 9",
  "accept": [
   "6",
   "7",
   "8",
   "9"
  ],
  "slips": {
   "0": {
    "tag": "The comparison is not true",
    "say": "0 does not work. 63,090 is less than 63,591."
   },
   "1": {
    "tag": "The comparison is not true",
    "say": "1 does not work. 63,190 is less than 63,591."
   },
   "2": {
    "tag": "The comparison is not true",
    "say": "2 does not work. 63,290 is less than 63,591."
   },
   "3": {
    "tag": "The comparison is not true",
    "say": "3 does not work. 63,390 is less than 63,591."
   },
   "4": {
    "tag": "The comparison is not true",
    "say": "4 does not work. 63,490 is less than 63,591."
   },
   "5": {
    "tag": "Same digit: the next place matters",
    "say": "5 does not work. 63,590 is less than 63,591. With the same digit, check the next place."
   }
  },
  "explanation": "The box is in the hundreds place. The places before it match. 5 in the box makes 63,590, and that does not work. So 6, 7, 8, or 9 can go in the box."
 },
 {
  "id": "B04",
  "spot": 4,
  "type": "entry",
  "symbol": true,
  "q": "Enter the symbol (<, >, or =) that goes in the box that makes this comparison true.\n5208 □ 2 hundreds + 8 tens + 5 thousands",
  "answer": "<",
  "accept": [
   "<"
  ],
  "slips": {
   ">": {
    "tag": "Wrong direction",
    "say": "> is not right. 2 hundreds + 8 tens + 5 thousands is 5280. 5208 is less than 5280. So the symbol is <."
   },
   "=": {
    "tag": "Not equal",
    "say": "= is not right. 2 hundreds + 8 tens + 5 thousands is 5280. 5208 is less than 5280. So the symbol is <."
   }
  },
  "explanation": "2 hundreds + 8 tens + 5 thousands is 5280. 5208 is less than 5280. So the symbol is <."
 },
 {
  "id": "B05",
  "spot": 5,
  "q": "Select the statement that explains how the values of the numbers 830 and 8300 are different.",
  "choices": [
   "8300 is 1 time as large as 830.",
   "8300 is 10 times as large as 830.",
   "8300 is 100 times as large as 830.",
   "8300 is 1000 times as large as 830."
  ],
  "answer": "8300 is 10 times as large as 830.",
  "slips": {
   "8300 is 1 time as large as 830.": {
    "tag": "Too small",
    "say": "1 time as large is the same number. 8300 is not 830."
   },
   "8300 is 100 times as large as 830.": {
    "tag": "Too large",
    "say": "100 times 830 is 83,000, not 8300."
   },
   "8300 is 1000 times as large as 830.": {
    "tag": "Too large",
    "say": "1000 times 830 is 830,000, not 8300."
   }
  },
  "fixedOrder": true,
  "explanation": "Each digit moved one place to the left. Each place is 10 times the place to its right. 830 × 10 = 8300. So 8300 is 10 times as large as 830."
 },
 {
  "id": "B06",
  "spot": 6,
  "type": "grid",
  "q": "When rounding to the nearest thousand, which numbers round to 45,000? Select Yes if the number rounds to 45,000. Select No if the number does **not** round to 45,000.",
  "cols": [
   "Yes",
   "No"
  ],
  "rows": [
   {
    "text": "44,488",
    "answer": "No",
    "why": "In 44,488, underline the thousands digit and circle the hundreds digit: 4. That is 0 to 4. So the underlined number stays the same. 44,488 rounds to 44,000. No, it does not round to 45,000."
   },
   {
    "text": "44,815",
    "answer": "Yes",
    "why": "In 44,815, underline the thousands digit and circle the hundreds digit: 8. That is 5 to 9. So the underlined number goes up 1. 44,815 rounds to 45,000. Yes, it rounds to 45,000."
   },
   {
    "text": "45,390",
    "answer": "Yes",
    "why": "In 45,390, underline the thousands digit and circle the hundreds digit: 3. That is 0 to 4. So the underlined number stays the same. 45,390 rounds to 45,000. Yes, it rounds to 45,000."
   }
  ],
  "explanation": "In 44,488, underline the thousands digit and circle the hundreds digit: 4. That is 0 to 4. So the underlined number stays the same. 44,488 rounds to 44,000. No, it does not round to 45,000. In 44,815, underline the thousands digit and circle the hundreds digit: 8. That is 5 to 9. So the underlined number goes up 1. 44,815 rounds to 45,000. Yes, it rounds to 45,000. In 45,390, underline the thousands digit and circle the hundreds digit: 3. That is 0 to 4. So the underlined number stays the same. 45,390 rounds to 45,000. Yes, it rounds to 45,000."
 },
 {
  "id": "B07",
  "spot": 7,
  "type": "entry",
  "q": "Round 92,309 to the nearest thousand. Enter your answer in the response box.",
  "answer": "92,000",
  "accept": [
   "92000"
  ],
  "slips": {
   "90000": {
    "tag": "Rounded to the wrong place",
    "say": "90,000 is rounded to the nearest ten thousand. This asks for the nearest thousand: 92,000."
   },
   "92300": {
    "tag": "Rounded to the wrong place",
    "say": "92,300 is rounded to the nearest hundred. This asks for the nearest thousand: 92,000."
   },
   "93000": {
    "tag": "Made it go up 1 (it stays the same)",
    "say": "93,000 is not it. The circled number is 3. That is 0 to 4. So the underlined number stays the same: 2. 92,309 rounds to 92,000."
   }
  },
  "explanation": "Underline the thousands digit: 2. Circle the digit to its right: 3. 3 is 0 to 4. So the underlined number stays the same: 2. The digits after it become zeros. 92,309 rounds to 92,000.",
  "explain": {
   "work": [
    "92,000 … 92,309 … 93,000",
    "92,309 → 92,000"
   ]
  }
 },
 {
  "id": "B08",
  "spot": 8,
  "type": "grid",
  "q": "Select True or False for each comparison.",
  "cols": [
   "True",
   "False"
  ],
  "rows": [
   {
    "text": "617 < 7 + 600 + 10",
    "answer": "False",
    "why": "7 + 600 + 10 is 617. They are equal. Equal is not less. So this is false."
   },
   {
    "text": "15 tens + 30 ones = 1 hundred + 8 tens",
    "answer": "True",
    "why": "15 tens + 30 ones is 180. 1 hundred + 8 tens is 180. Both are 180. So this is true."
   },
   {
    "text": "5 + 30 + 800 > 8 hundreds + 5 tens + 3 ones",
    "answer": "False",
    "why": "5 + 30 + 800 is 835. 8 hundreds + 5 tens + 3 ones is 853. 835 is less than 853, not greater. So this is false."
   }
  ],
  "explanation": "False: 7 + 600 + 10 is 617. They are equal. Equal is not less. So this is false. True: 15 tens + 30 ones is 180. 1 hundred + 8 tens is 180. Both are 180. So this is true. False: 5 + 30 + 800 is 835. 8 hundreds + 5 tens + 3 ones is 853. 835 is less than 853, not greater. So this is false."
 },
 {
  "id": "B09",
  "spot": 9,
  "type": "grid",
  "q": "When rounding to the nearest thousand, which numbers round to 61,000? Select Yes if the number rounds to 61,000. Select No if the number does not round to 61,000.",
  "cols": [
   "Yes",
   "No"
  ],
  "rows": [
   {
    "text": "61,172",
    "answer": "Yes",
    "why": "In 61,172, underline the thousands digit and circle the hundreds digit: 1. That is 0 to 4. So the underlined number stays the same. 61,172 rounds to 61,000. Yes, it rounds to 61,000."
   },
   {
    "text": "60,509",
    "answer": "Yes",
    "why": "In 60,509, underline the thousands digit and circle the hundreds digit: 5. That is 5 to 9. So the underlined number goes up 1. 60,509 rounds to 61,000. Yes, it rounds to 61,000."
   },
   {
    "text": "61,620",
    "answer": "No",
    "why": "In 61,620, underline the thousands digit and circle the hundreds digit: 6. That is 5 to 9. So the underlined number goes up 1. 61,620 rounds to 62,000. No, it does not round to 61,000."
   }
  ],
  "explanation": "In 61,172, underline the thousands digit and circle the hundreds digit: 1. That is 0 to 4. So the underlined number stays the same. 61,172 rounds to 61,000. Yes, it rounds to 61,000. In 60,509, underline the thousands digit and circle the hundreds digit: 5. That is 5 to 9. So the underlined number goes up 1. 60,509 rounds to 61,000. Yes, it rounds to 61,000. In 61,620, underline the thousands digit and circle the hundreds digit: 6. That is 5 to 9. So the underlined number goes up 1. 61,620 rounds to 62,000. No, it does not round to 61,000."
 },
 {
  "id": "B10",
  "spot": 10,
  "type": "entry",
  "symbol": true,
  "q": "Enter the symbol (<, >, or =) that makes this comparison true.\n8 + 600 + 4000 + 90 □ 3 thousands + 15 hundreds + 8 ones + 9 tens",
  "answer": ">",
  "accept": [
   ">"
  ],
  "slips": {
   "<": {
    "tag": "Wrong direction",
    "say": "< is not right. 8 + 600 + 4000 + 90 is 4698. 3 thousands + 15 hundreds + 8 ones + 9 tens is 4598. 4698 is greater than 4598. So the symbol is >."
   },
   "=": {
    "tag": "Not equal",
    "say": "= is not right. 8 + 600 + 4000 + 90 is 4698. 3 thousands + 15 hundreds + 8 ones + 9 tens is 4598. 4698 is greater than 4598. So the symbol is >."
   }
  },
  "explanation": "8 + 600 + 4000 + 90 is 4698. 3 thousands + 15 hundreds + 8 ones + 9 tens is 4598. 4698 is greater than 4598. So the symbol is >."
 },
 {
  "id": "B11",
  "spot": 11,
  "q": "Select the statement that explains how the values of the numbers 610 and 6100 are different.",
  "choices": [
   "6100 is 1000 times as large as 610.",
   "6100 is 100 times as large as 610.",
   "6100 is 10 times as large as 610.",
   "6100 is 1 time as large as 610."
  ],
  "answer": "6100 is 10 times as large as 610.",
  "slips": {
   "6100 is 1000 times as large as 610.": {
    "tag": "Too large",
    "say": "1000 times 610 is 610,000, not 6100."
   },
   "6100 is 100 times as large as 610.": {
    "tag": "Too large",
    "say": "100 times 610 is 61,000, not 6100."
   },
   "6100 is 1 time as large as 610.": {
    "tag": "Too small",
    "say": "1 time as large is the same number. 6100 is not 610."
   }
  },
  "fixedOrder": true,
  "explanation": "Each digit moved one place to the left. Each place is 10 times the place to its right. 610 × 10 = 6100. So 6100 is 10 times as large as 610."
 },
 {
  "id": "B12",
  "spot": 12,
  "type": "entry",
  "q": "Round 618,520 to the nearest ten thousand. Enter your answer in the response box.",
  "answer": "620,000",
  "accept": [
   "620000"
  ],
  "slips": {
   "600000": {
    "tag": "Rounded to the wrong place",
    "say": "600,000 is rounded to the nearest hundred thousand. This asks for the nearest ten thousand: 620,000."
   },
   "610000": {
    "tag": "Kept it the same (it goes up 1)",
    "say": "610,000 is not it. The circled number is 8. That is 5 to 9. So the underlined number goes up 1. 618,520 rounds to 620,000."
   },
   "619000": {
    "tag": "Rounded to the wrong place",
    "say": "619,000 is rounded to the nearest thousand. This asks for the nearest ten thousand: 620,000."
   }
  },
  "explanation": "Underline the ten thousands digit: 1. Circle the digit to its right: 8. 8 is 5 to 9. So the underlined number goes up 1. The 1 becomes 2. The digits after it become zeros. 618,520 rounds to 620,000.",
  "explain": {
   "work": [
    "610,000 … 618,520 … 620,000",
    "618,520 → 620,000"
   ]
  }
 },
 {
  "id": "B13",
  "spot": 13,
  "q": "Hana rounded 6215 and got 6000. Luis rounded 6215 and got 6220. Hana and Luis are both correct.\n\nHana claimed, \"Whenever I round to the nearest thousand, my answer is always smaller than my answer for the nearest ten.\"\n\nWhich number, when rounded, can be used to show that Hana's claim is **not** correct?",
  "choices": [
   "1386",
   "2719",
   "5402",
   "8153"
  ],
  "answer": "2719",
  "slips": {
   "1386": {
    "tag": "Agrees with the claim",
    "say": "1386 rounded to the nearest thousand is 1000. Rounded to the nearest ten, it is 1390. 1000 is smaller than 1390, so this number agrees with the claim. It does not show the claim is wrong."
   },
   "5402": {
    "tag": "Agrees with the claim",
    "say": "5402 rounded to the nearest thousand is 5000. Rounded to the nearest ten, it is 5400. 5000 is smaller than 5400, so this number agrees with the claim. It does not show the claim is wrong."
   },
   "8153": {
    "tag": "Agrees with the claim",
    "say": "8153 rounded to the nearest thousand is 8000. Rounded to the nearest ten, it is 8150. 8000 is smaller than 8150, so this number agrees with the claim. It does not show the claim is wrong."
   }
  },
  "fixedOrder": true,
  "explanation": "2719 rounded to the nearest thousand is 3000. Rounded to the nearest ten, it is 2720. 3000 is bigger than 2720, not smaller. So 2719 shows the claim is not always true."
 }
];
