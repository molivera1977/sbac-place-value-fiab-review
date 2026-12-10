/* SBAC Practice: Place Value & Multidigit Whole Numbers — Warm Up (take 1, take 2). Written by tools/gen_pv.js; checked by tools/check_pv.js.
   Every question is new (no number or name from the real test); the order and the wording frames are the real FIAB's. */
window.FORM_W_V = [
 [
  {
   "id": "V01",
   "kind": "watch",
   "title": "True or false? Change each side first",
   "text": "638 = 600 + 30 + 8\nChange each side to a number: 600 + 30 + 8 is 638.\n638 = 638. So it is true.\nEqual is not less.\nEqual is not greater.",
   "pic": {
    "work": [
     "Equal is not greater."
    ]
   }
  },
  {
   "id": "W01",
   "spot": 1,
   "type": "grid",
   "q": "Select **True** or **False** for each comparison.",
   "cols": [
    "True",
    "False"
   ],
   "rows": [
    {
     "text": "347 = 300 + 40 + 7",
     "answer": "True",
     "why": "300 + 40 + 7 is 347. Both are 347. So this is true."
    },
    {
     "text": "five hundred forty-six > 5 hundreds + 6 tens + 4 ones",
     "answer": "False",
     "why": "Five hundred forty-six is 546. 5 hundreds + 6 tens + 4 ones is 564. 546 is less than 564, not greater. So this is false."
    },
    {
     "text": "four hundred < three hundred ninety",
     "answer": "False",
     "why": "Four hundred is 400. Three hundred ninety is 390. 400 is greater than 390, not less. So this is false."
    }
   ],
   "explanation": "True: 300 + 40 + 7 is 347. Both are 347. So this is true. False: Five hundred forty-six is 546. 5 hundreds + 6 tens + 4 ones is 564. 546 is less than 564, not greater. So this is false. False: Four hundred is 400. Three hundred ninety is 390. 400 is greater than 390, not less. So this is false.",
   "hint": "Change each side to standard form. Then compare the two numbers."
  },
  {
   "id": "V02",
   "kind": "watch",
   "title": "Round",
   "text": "Round 2461 to the nearest hundred.\nUnderline the hundreds digit: 4.\nCircle the digit to its right: 6.\nIs the circled number 0, 1, 2, 3 or 4? Then the underlined number stays the same.\nIs it 5, 6, 7, 8 or 9? Then the underlined number goes up 1.\n6 is 5 to 9. The 4 becomes 5. The digits after it become zeros.\n2461 rounds to 2500.",
   "pic": {
    "work": [
     "2461 rounds to 2500."
    ]
   }
  },
  {
   "id": "W02",
   "spot": 2,
   "type": "entry",
   "q": "Round 471 to the nearest hundred. Enter your answer in the response box.",
   "answer": "500",
   "accept": [
    "500"
   ],
   "slips": {
    "400": {
     "tag": "Kept it the same (it goes up 1)",
     "say": "400 is not it. The circled number is 7. That is 5 to 9. So the underlined number goes up 1. 471 rounds to 500."
    },
    "470": {
     "tag": "Rounded to the wrong place",
     "say": "470 is rounded to the nearest ten. This asks for the nearest hundred: 500."
    }
   },
   "explanation": "Underline the hundreds digit: 4. Circle the digit to its right: 7. 7 is 5 to 9. So the underlined number goes up 1. The 4 becomes 5. The digits after it become zeros. 471 rounds to 500.",
   "explain": {
    "work": [
     "400 … 471 … 500",
     "471 → 500"
    ]
   },
   "hint": "Underline the digit in the place you round to. Circle the digit to its right. Is the circled number 0, 1, 2, 3 or 4? Then the underlined number stays the same. Is it 5, 6, 7, 8 or 9? Then the underlined number goes up 1. The digits after it become zeros."
  },
  {
   "id": "V03",
   "kind": "watch",
   "title": "The missing digit",
   "text": "7□35 > 7461. What digit can go in the box?\nLine up the places. The thousands match: 7 and 7.\nTry 4: 7435. Look at the tens: 3 is less than 6. So 4 does not work.\nTry 5: 7535 is greater. 5 works. So do 6, 7, 8 and 9.",
   "pic": {
    "work": [
     "Try 5: 7535 is greater. 5 works. So do 6, 7, 8 and 9."
    ]
   }
  },
  {
   "id": "W03",
   "spot": 3,
   "type": "entry",
   "digit": true,
   "q": "What digit can you put in the box to make the comparison true?\n3□47 > 3245",
   "answer": "2, 3, 4, 5, 6, 7, 8, or 9",
   "accept": [
    "2",
    "3",
    "4",
    "5",
    "6",
    "7",
    "8",
    "9"
   ],
   "slips": {
    "0": {
     "tag": "The comparison is not true",
     "say": "0 does not work. 3047 is less than 3245."
    },
    "1": {
     "tag": "The comparison is not true",
     "say": "1 does not work. 3147 is less than 3245."
    }
   },
   "explanation": "The box is in the hundreds place. The places before it match. 2 in the box makes 3247, and that works. So 2, 3, 4, 5, 6, 7, 8, or 9 can go in the box.",
   "hint": "Line up the places. Start at the left and find the first digits that are different. Try a digit in the box. Then check the places after it."
  },
  {
   "id": "V04",
   "kind": "watch",
   "title": "Parts out of order",
   "text": "817 □ 7 ones + 3 tens + 8 hundreds\nDon't be confused by the order they give the numbers to you.\nChange each part to its value: 800 + 30 + 7 is 837.\n817 is less than 837. The symbol is <.",
   "pic": {
    "work": [
     "817 is less than 837. The symbol is <."
    ]
   }
  },
  {
   "id": "W04",
   "spot": 4,
   "type": "entry",
   "symbol": true,
   "q": "Enter the symbol (<, >, or =) that goes in the box that makes this comparison true.\n352 □ 2 ones + 5 tens + 3 hundreds",
   "answer": "=",
   "accept": [
    "="
   ],
   "slips": {
    "<": {
     "tag": "Wrong direction",
     "say": "< is not right. 2 ones + 5 tens + 3 hundreds is 352. 352 is equal to 352. So the symbol is =."
    },
    ">": {
     "tag": "Wrong direction",
     "say": "> is not right. 2 ones + 5 tens + 3 hundreds is 352. 352 is equal to 352. So the symbol is =."
    }
   },
   "explanation": "2 ones + 5 tens + 3 hundreds is 352. 352 is equal to 352. So the symbol is =.",
   "hint": "Don't be confused by the order of the parts. Change each part to its value. Add them. Then compare."
  },
  {
   "id": "V05",
   "kind": "watch",
   "title": "10 times as large",
   "text": "How are 9 and 90 different?\nIn the chart, 9 is in the ones place.\nIn 90, the 9 moves one place to the left, to the tens.\nEach place is 10 times the place to its right.\n90 is 10 times as large as 9.",
   "pic": {
    "work": [
     "90 is 10 times as large as 9."
    ]
   }
  },
  {
   "id": "W05",
   "spot": 5,
   "q": "Select the statement that explains how the values of the numbers 8 and 80 are different.",
   "choices": [
    "80 is 1 time as large as 8.",
    "80 is 10 times as large as 8.",
    "80 is 100 times as large as 8.",
    "80 is 1000 times as large as 8."
   ],
   "answer": "80 is 10 times as large as 8.",
   "slips": {
    "80 is 1 time as large as 8.": {
     "tag": "Too small",
     "say": "1 time as large is the same number. 80 is not 8."
    },
    "80 is 100 times as large as 8.": {
     "tag": "Too large",
     "say": "100 times 8 is 800, not 80."
    },
    "80 is 1000 times as large as 8.": {
     "tag": "Too large",
     "say": "1000 times 8 is 8000, not 80."
    }
   },
   "fixedOrder": true,
   "explanation": "Each digit moved one place to the left. Each place is 10 times the place to its right. 8 × 10 = 80. So 80 is 10 times as large as 8.",
   "hint": "Each place is 10 times the place to its right. Count how many places the digits moved to the left."
  },
  {
   "id": "V06",
   "kind": "watch",
   "title": "Round: yes or no?",
   "text": "Which numbers round to 8000?\n7700: circle the 7. It is 5 to 9. The underlined number goes up 1. 8000. Yes.\n8400: circle the 4. It is 0 to 4. The underlined number stays the same. 8000. Yes.\n8600: circle the 6. It goes up 1. 9000. No.",
   "pic": {
    "work": [
     "8600: circle the 6. It goes up 1. 9000. No."
    ]
   }
  },
  {
   "id": "W06",
   "spot": 6,
   "type": "grid",
   "q": "When rounding to the nearest thousand, which numbers round to 4000? Select Yes if the number rounds to 4000. Select No if the number does **not** round to 4000.",
   "cols": [
    "Yes",
    "No"
   ],
   "rows": [
    {
     "text": "3900",
     "answer": "Yes",
     "why": "In 3900, underline the thousands digit and circle the hundreds digit: 9. That is 5 to 9. So the underlined number goes up 1. 3900 rounds to 4000. Yes, it rounds to 4000."
    },
    {
     "text": "4800",
     "answer": "No",
     "why": "In 4800, underline the thousands digit and circle the hundreds digit: 8. That is 5 to 9. So the underlined number goes up 1. 4800 rounds to 5000. No, it does not round to 4000."
    },
    {
     "text": "4100",
     "answer": "Yes",
     "why": "In 4100, underline the thousands digit and circle the hundreds digit: 1. That is 0 to 4. So the underlined number stays the same. 4100 rounds to 4000. Yes, it rounds to 4000."
    }
   ],
   "explanation": "In 3900, underline the thousands digit and circle the hundreds digit: 9. That is 5 to 9. So the underlined number goes up 1. 3900 rounds to 4000. Yes, it rounds to 4000. In 4800, underline the thousands digit and circle the hundreds digit: 8. That is 5 to 9. So the underlined number goes up 1. 4800 rounds to 5000. No, it does not round to 4000. In 4100, underline the thousands digit and circle the hundreds digit: 1. That is 0 to 4. So the underlined number stays the same. 4100 rounds to 4000. Yes, it rounds to 4000.",
   "hint": "Round each number to the nearest thousand. Underline the thousands digit. Circle the digit to its right. Is it 0 to 4? The underlined number stays the same. Is it 5 to 9? The underlined number goes up 1. Then check if it matches."
  },
  {
   "id": "W07",
   "spot": 7,
   "type": "entry",
   "q": "Round 2104 to the nearest thousand. Enter your answer in the response box.",
   "answer": "2000",
   "accept": [
    "2000"
   ],
   "slips": {
    "2100": {
     "tag": "Rounded to the wrong place",
     "say": "2100 is rounded to the nearest hundred. This asks for the nearest thousand: 2000."
    },
    "3000": {
     "tag": "Made it go up 1 (it stays the same)",
     "say": "3000 is not it. The circled number is 1. That is 0 to 4. So the underlined number stays the same: 2. 2104 rounds to 2000."
    }
   },
   "explanation": "Underline the thousands digit: 2. Circle the digit to its right: 1. 1 is 0 to 4. So the underlined number stays the same: 2. The digits after it become zeros. 2104 rounds to 2000.",
   "explain": {
    "work": [
     "2000 … 2104 … 3000",
     "2104 → 2000"
    ]
   },
   "hint": "Underline the digit in the place you round to. Circle the digit to its right. Is the circled number 0, 1, 2, 3 or 4? Then the underlined number stays the same. Is it 5, 6, 7, 8 or 9? Then the underlined number goes up 1. The digits after it become zeros."
  },
  {
   "id": "W08",
   "spot": 8,
   "type": "grid",
   "q": "Select True or False for each comparison.",
   "cols": [
    "True",
    "False"
   ],
   "rows": [
    {
     "text": "56 < 6 + 50",
     "answer": "False",
     "why": "6 + 50 is 56. They are equal. Equal is not less. So this is false."
    },
    {
     "text": "9 tens + 20 ones = 1 hundred + 1 ten",
     "answer": "True",
     "why": "9 tens + 20 ones is 110. 1 hundred + 1 ten is 110. Both are 110. So this is true."
    },
    {
     "text": "2 + 70 > 2 tens + 7 ones",
     "answer": "True",
     "why": "2 + 70 is 72. 2 tens + 7 ones is 27. 72 is greater than 27. So this is true."
    }
   ],
   "explanation": "False: 6 + 50 is 56. They are equal. Equal is not less. So this is false. True: 9 tens + 20 ones is 110. 1 hundred + 1 ten is 110. Both are 110. So this is true. True: 2 + 70 is 72. 2 tens + 7 ones is 27. 72 is greater than 27. So this is true.",
   "hint": "Change each part to its value. Add them. Then compare. Equal is not less, and equal is not greater."
  },
  {
   "id": "W09",
   "spot": 9,
   "type": "grid",
   "q": "When rounding to the nearest thousand, which numbers round to 6000? Select Yes if the number rounds to 6000. Select No if the number does not round to 6000.",
   "cols": [
    "Yes",
    "No"
   ],
   "rows": [
    {
     "text": "6200",
     "answer": "Yes",
     "why": "In 6200, underline the thousands digit and circle the hundreds digit: 2. That is 0 to 4. So the underlined number stays the same. 6200 rounds to 6000. Yes, it rounds to 6000."
    },
    {
     "text": "5700",
     "answer": "Yes",
     "why": "In 5700, underline the thousands digit and circle the hundreds digit: 7. That is 5 to 9. So the underlined number goes up 1. 5700 rounds to 6000. Yes, it rounds to 6000."
    },
    {
     "text": "6600",
     "answer": "No",
     "why": "In 6600, underline the thousands digit and circle the hundreds digit: 6. That is 5 to 9. So the underlined number goes up 1. 6600 rounds to 7000. No, it does not round to 6000."
    }
   ],
   "explanation": "In 6200, underline the thousands digit and circle the hundreds digit: 2. That is 0 to 4. So the underlined number stays the same. 6200 rounds to 6000. Yes, it rounds to 6000. In 5700, underline the thousands digit and circle the hundreds digit: 7. That is 5 to 9. So the underlined number goes up 1. 5700 rounds to 6000. Yes, it rounds to 6000. In 6600, underline the thousands digit and circle the hundreds digit: 6. That is 5 to 9. So the underlined number goes up 1. 6600 rounds to 7000. No, it does not round to 6000.",
   "hint": "Round each number to the nearest thousand. Underline the thousands digit. Circle the digit to its right. Is it 0 to 4? The underlined number stays the same. Is it 5 to 9? The underlined number goes up 1. Then check if it matches."
  },
  {
   "id": "W10",
   "spot": 10,
   "type": "entry",
   "symbol": true,
   "q": "Enter the symbol (<, >, or =) that makes this comparison true.\n300 + 40 + 5 □ 2 hundreds + 14 tens + 5 ones",
   "answer": "=",
   "accept": [
    "="
   ],
   "slips": {
    "<": {
     "tag": "Wrong direction",
     "say": "< is not right. 300 + 40 + 5 is 345. 2 hundreds + 14 tens + 5 ones is 345. 345 is equal to 345. So the symbol is =."
    },
    ">": {
     "tag": "Wrong direction",
     "say": "> is not right. 300 + 40 + 5 is 345. 2 hundreds + 14 tens + 5 ones is 345. 345 is equal to 345. So the symbol is =."
    }
   },
   "explanation": "300 + 40 + 5 is 345. 2 hundreds + 14 tens + 5 ones is 345. 345 is equal to 345. So the symbol is =.",
   "hint": "Don't be confused by the order. Tens have 1 zero. Hundreds have 2 zeros. Thousands have 3 zeros. Change each part to its value. Add. Then compare."
  },
  {
   "id": "W11",
   "spot": 11,
   "q": "Select the statement that explains how the values of the numbers 6 and 60 are different.",
   "choices": [
    "60 is 1000 times as large as 6.",
    "60 is 100 times as large as 6.",
    "60 is 10 times as large as 6.",
    "60 is 1 time as large as 6."
   ],
   "answer": "60 is 10 times as large as 6.",
   "slips": {
    "60 is 1000 times as large as 6.": {
     "tag": "Too large",
     "say": "1000 times 6 is 6000, not 60."
    },
    "60 is 100 times as large as 6.": {
     "tag": "Too large",
     "say": "100 times 6 is 600, not 60."
    },
    "60 is 1 time as large as 6.": {
     "tag": "Too small",
     "say": "1 time as large is the same number. 60 is not 6."
    }
   },
   "fixedOrder": true,
   "explanation": "Each digit moved one place to the left. Each place is 10 times the place to its right. 6 × 10 = 60. So 60 is 10 times as large as 6.",
   "hint": "Each place is 10 times the place to its right. Count how many places the digits moved to the left."
  },
  {
   "id": "W12",
   "spot": 12,
   "type": "entry",
   "q": "Round 18,300 to the nearest ten thousand. Enter your answer in the response box.",
   "answer": "20,000",
   "accept": [
    "20000"
   ],
   "slips": {
    "10000": {
     "tag": "Kept it the same (it goes up 1)",
     "say": "10,000 is not it. The circled number is 8. That is 5 to 9. So the underlined number goes up 1. 18,300 rounds to 20,000."
    },
    "18000": {
     "tag": "Rounded to the wrong place",
     "say": "18,000 is rounded to the nearest thousand. This asks for the nearest ten thousand: 20,000."
    }
   },
   "explanation": "Underline the ten thousands digit: 1. Circle the digit to its right: 8. 8 is 5 to 9. So the underlined number goes up 1. The 1 becomes 2. The digits after it become zeros. 18,300 rounds to 20,000.",
   "explain": {
    "work": [
     "10,000 … 18,300 … 20,000",
     "18,300 → 20,000"
    ]
   },
   "hint": "Underline the digit in the place you round to. Circle the digit to its right. Is the circled number 0, 1, 2, 3 or 4? Then the underlined number stays the same. Is it 5, 6, 7, 8 or 9? Then the underlined number goes up 1. The digits after it become zeros."
  },
  {
   "id": "V07",
   "kind": "watch",
   "title": "Show a claim is wrong",
   "text": "Ben claimed, \"Rounding to the nearest hundred always gives a smaller number.\"\nRound each number. Look for one that breaks the claim.\n418: circle the 1. It stays the same. 400 is smaller.\n585: circle the 8. The underlined number goes up 1. 600 is bigger!\n585 breaks the claim.",
   "pic": {
    "work": [
     "585 breaks the claim."
    ]
   }
  },
  {
   "id": "W13",
   "spot": 13,
   "q": "Jada rounded 281 and got 300. Theo rounded 281 and got 280. Jada and Theo are both correct.\n\nJada claimed, \"Rounding to the nearest hundred always gives a bigger number than rounding to the nearest ten.\"\n\nWhich number, when rounded, can be used to show that Jada's claim is **not** correct?",
   "choices": [
    "179",
    "386",
    "412",
    "563"
   ],
   "answer": "412",
   "slips": {
    "179": {
     "tag": "Agrees with the claim",
     "say": "179 rounded to the nearest hundred is 200. Rounded to the nearest ten, it is 180. 200 is bigger than 180, so this number agrees with the claim. It does not show the claim is wrong."
    },
    "386": {
     "tag": "Agrees with the claim",
     "say": "386 rounded to the nearest hundred is 400. Rounded to the nearest ten, it is 390. 400 is bigger than 390, so this number agrees with the claim. It does not show the claim is wrong."
    },
    "563": {
     "tag": "Agrees with the claim",
     "say": "563 rounded to the nearest hundred is 600. Rounded to the nearest ten, it is 560. 600 is bigger than 560, so this number agrees with the claim. It does not show the claim is wrong."
    }
   },
   "fixedOrder": true,
   "explanation": "412 rounded to the nearest hundred is 400. Rounded to the nearest ten, it is 410. 400 is smaller than 410, not bigger. So 412 shows the claim is not always true.",
   "hint": "Round each number both ways. Underline and circle each time. Find the one number where the claim does not work."
  }
 ],
 [
  {
   "id": "V01",
   "kind": "watch",
   "title": "True or false? Change each side first",
   "text": "638 = 600 + 30 + 8\nChange each side to a number: 600 + 30 + 8 is 638.\n638 = 638. So it is true.\nEqual is not less.\nEqual is not greater.",
   "pic": {
    "work": [
     "Equal is not greater."
    ]
   }
  },
  {
   "id": "W01",
   "spot": 1,
   "type": "grid",
   "q": "Select **True** or **False** for each comparison.",
   "cols": [
    "True",
    "False"
   ],
   "rows": [
    {
     "text": "865 = 800 + 60 + 5",
     "answer": "True",
     "why": "800 + 60 + 5 is 865. Both are 865. So this is true."
    },
    {
     "text": "seven hundred fourteen < 7 hundreds + 4 tens + 1 one",
     "answer": "True",
     "why": "Seven hundred fourteen is 714. 7 hundreds + 4 tens + 1 one is 741. 714 is less than 741. So this is true."
    },
    {
     "text": "six hundred > six hundred ten",
     "answer": "False",
     "why": "Six hundred is 600. Six hundred ten is 610. 600 is less than 610, not greater. So this is false."
    }
   ],
   "explanation": "True: 800 + 60 + 5 is 865. Both are 865. So this is true. True: Seven hundred fourteen is 714. 7 hundreds + 4 tens + 1 one is 741. 714 is less than 741. So this is true. False: Six hundred is 600. Six hundred ten is 610. 600 is less than 610, not greater. So this is false.",
   "hint": "Change each side to standard form. Then compare the two numbers."
  },
  {
   "id": "V02",
   "kind": "watch",
   "title": "Round",
   "text": "Round 2461 to the nearest hundred.\nUnderline the hundreds digit: 4.\nCircle the digit to its right: 6.\nIs the circled number 0, 1, 2, 3 or 4? Then the underlined number stays the same.\nIs it 5, 6, 7, 8 or 9? Then the underlined number goes up 1.\n6 is 5 to 9. The 4 becomes 5. The digits after it become zeros.\n2461 rounds to 2500.",
   "pic": {
    "work": [
     "2461 rounds to 2500."
    ]
   }
  },
  {
   "id": "W02",
   "spot": 2,
   "type": "entry",
   "q": "Round 382 to the nearest hundred. Enter your answer in the response box.",
   "answer": "400",
   "accept": [
    "400"
   ],
   "slips": {
    "300": {
     "tag": "Kept it the same (it goes up 1)",
     "say": "300 is not it. The circled number is 8. That is 5 to 9. So the underlined number goes up 1. 382 rounds to 400."
    },
    "380": {
     "tag": "Rounded to the wrong place",
     "say": "380 is rounded to the nearest ten. This asks for the nearest hundred: 400."
    }
   },
   "explanation": "Underline the hundreds digit: 3. Circle the digit to its right: 8. 8 is 5 to 9. So the underlined number goes up 1. The 3 becomes 4. The digits after it become zeros. 382 rounds to 400.",
   "explain": {
    "work": [
     "300 … 382 … 400",
     "382 → 400"
    ]
   },
   "hint": "Underline the digit in the place you round to. Circle the digit to its right. Is the circled number 0, 1, 2, 3 or 4? Then the underlined number stays the same. Is it 5, 6, 7, 8 or 9? Then the underlined number goes up 1. The digits after it become zeros."
  },
  {
   "id": "V03",
   "kind": "watch",
   "title": "The missing digit",
   "text": "7□35 > 7461. What digit can go in the box?\nLine up the places. The thousands match: 7 and 7.\nTry 4: 7435. Look at the tens: 3 is less than 6. So 4 does not work.\nTry 5: 7535 is greater. 5 works. So do 6, 7, 8 and 9.",
   "pic": {
    "work": [
     "Try 5: 7535 is greater. 5 works. So do 6, 7, 8 and 9."
    ]
   }
  },
  {
   "id": "W03",
   "spot": 3,
   "type": "entry",
   "digit": true,
   "q": "What digit can you put in the box to make the comparison true?\n5□63 > 5461",
   "answer": "4, 5, 6, 7, 8, or 9",
   "accept": [
    "4",
    "5",
    "6",
    "7",
    "8",
    "9"
   ],
   "slips": {
    "0": {
     "tag": "The comparison is not true",
     "say": "0 does not work. 5063 is less than 5461."
    },
    "1": {
     "tag": "The comparison is not true",
     "say": "1 does not work. 5163 is less than 5461."
    },
    "2": {
     "tag": "The comparison is not true",
     "say": "2 does not work. 5263 is less than 5461."
    },
    "3": {
     "tag": "The comparison is not true",
     "say": "3 does not work. 5363 is less than 5461."
    }
   },
   "explanation": "The box is in the hundreds place. The places before it match. 4 in the box makes 5463, and that works. So 4, 5, 6, 7, 8, or 9 can go in the box.",
   "hint": "Line up the places. Start at the left and find the first digits that are different. Try a digit in the box. Then check the places after it."
  },
  {
   "id": "V04",
   "kind": "watch",
   "title": "Parts out of order",
   "text": "817 □ 7 ones + 3 tens + 8 hundreds\nDon't be confused by the order they give the numbers to you.\nChange each part to its value: 800 + 30 + 7 is 837.\n817 is less than 837. The symbol is <.",
   "pic": {
    "work": [
     "817 is less than 837. The symbol is <."
    ]
   }
  },
  {
   "id": "W04",
   "spot": 4,
   "type": "entry",
   "symbol": true,
   "q": "Enter the symbol (<, >, or =) that goes in the box that makes this comparison true.\n720 □ 3 tens + 7 hundreds",
   "answer": "<",
   "accept": [
    "<"
   ],
   "slips": {
    ">": {
     "tag": "Wrong direction",
     "say": "> is not right. 3 tens + 7 hundreds is 730. 720 is less than 730. So the symbol is <."
    },
    "=": {
     "tag": "Not equal",
     "say": "= is not right. 3 tens + 7 hundreds is 730. 720 is less than 730. So the symbol is <."
    }
   },
   "explanation": "3 tens + 7 hundreds is 730. 720 is less than 730. So the symbol is <.",
   "hint": "Don't be confused by the order of the parts. Change each part to its value. Add them. Then compare."
  },
  {
   "id": "V05",
   "kind": "watch",
   "title": "10 times as large",
   "text": "How are 9 and 90 different?\nIn the chart, 9 is in the ones place.\nIn 90, the 9 moves one place to the left, to the tens.\nEach place is 10 times the place to its right.\n90 is 10 times as large as 9.",
   "pic": {
    "work": [
     "90 is 10 times as large as 9."
    ]
   }
  },
  {
   "id": "W05",
   "spot": 5,
   "q": "Select the statement that explains how the values of the numbers 5 and 50 are different.",
   "choices": [
    "50 is 1 time as large as 5.",
    "50 is 10 times as large as 5.",
    "50 is 100 times as large as 5.",
    "50 is 1000 times as large as 5."
   ],
   "answer": "50 is 10 times as large as 5.",
   "slips": {
    "50 is 1 time as large as 5.": {
     "tag": "Too small",
     "say": "1 time as large is the same number. 50 is not 5."
    },
    "50 is 100 times as large as 5.": {
     "tag": "Too large",
     "say": "100 times 5 is 500, not 50."
    },
    "50 is 1000 times as large as 5.": {
     "tag": "Too large",
     "say": "1000 times 5 is 5000, not 50."
    }
   },
   "fixedOrder": true,
   "explanation": "Each digit moved one place to the left. Each place is 10 times the place to its right. 5 × 10 = 50. So 50 is 10 times as large as 5.",
   "hint": "Each place is 10 times the place to its right. Count how many places the digits moved to the left."
  },
  {
   "id": "V06",
   "kind": "watch",
   "title": "Round: yes or no?",
   "text": "Which numbers round to 8000?\n7700: circle the 7. It is 5 to 9. The underlined number goes up 1. 8000. Yes.\n8400: circle the 4. It is 0 to 4. The underlined number stays the same. 8000. Yes.\n8600: circle the 6. It goes up 1. 9000. No.",
   "pic": {
    "work": [
     "8600: circle the 6. It goes up 1. 9000. No."
    ]
   }
  },
  {
   "id": "W06",
   "spot": 6,
   "type": "grid",
   "q": "When rounding to the nearest thousand, which numbers round to 8000? Select Yes if the number rounds to 8000. Select No if the number does **not** round to 8000.",
   "cols": [
    "Yes",
    "No"
   ],
   "rows": [
    {
     "text": "8700",
     "answer": "No",
     "why": "In 8700, underline the thousands digit and circle the hundreds digit: 7. That is 5 to 9. So the underlined number goes up 1. 8700 rounds to 9000. No, it does not round to 8000."
    },
    {
     "text": "7600",
     "answer": "Yes",
     "why": "In 7600, underline the thousands digit and circle the hundreds digit: 6. That is 5 to 9. So the underlined number goes up 1. 7600 rounds to 8000. Yes, it rounds to 8000."
    },
    {
     "text": "8300",
     "answer": "Yes",
     "why": "In 8300, underline the thousands digit and circle the hundreds digit: 3. That is 0 to 4. So the underlined number stays the same. 8300 rounds to 8000. Yes, it rounds to 8000."
    }
   ],
   "explanation": "In 8700, underline the thousands digit and circle the hundreds digit: 7. That is 5 to 9. So the underlined number goes up 1. 8700 rounds to 9000. No, it does not round to 8000. In 7600, underline the thousands digit and circle the hundreds digit: 6. That is 5 to 9. So the underlined number goes up 1. 7600 rounds to 8000. Yes, it rounds to 8000. In 8300, underline the thousands digit and circle the hundreds digit: 3. That is 0 to 4. So the underlined number stays the same. 8300 rounds to 8000. Yes, it rounds to 8000.",
   "hint": "Round each number to the nearest thousand. Underline the thousands digit. Circle the digit to its right. Is it 0 to 4? The underlined number stays the same. Is it 5 to 9? The underlined number goes up 1. Then check if it matches."
  },
  {
   "id": "W07",
   "spot": 7,
   "type": "entry",
   "q": "Round 5329 to the nearest thousand. Enter your answer in the response box.",
   "answer": "5000",
   "accept": [
    "5000"
   ],
   "slips": {
    "5300": {
     "tag": "Rounded to the wrong place",
     "say": "5300 is rounded to the nearest hundred. This asks for the nearest thousand: 5000."
    },
    "6000": {
     "tag": "Made it go up 1 (it stays the same)",
     "say": "6000 is not it. The circled number is 3. That is 0 to 4. So the underlined number stays the same: 5. 5329 rounds to 5000."
    },
    "10000": {
     "tag": "Rounded to the wrong place",
     "say": "10,000 is rounded to the nearest ten thousand. This asks for the nearest thousand: 5000."
    }
   },
   "explanation": "Underline the thousands digit: 5. Circle the digit to its right: 3. 3 is 0 to 4. So the underlined number stays the same: 5. The digits after it become zeros. 5329 rounds to 5000.",
   "explain": {
    "work": [
     "5000 … 5329 … 6000",
     "5329 → 5000"
    ]
   },
   "hint": "Underline the digit in the place you round to. Circle the digit to its right. Is the circled number 0, 1, 2, 3 or 4? Then the underlined number stays the same. Is it 5, 6, 7, 8 or 9? Then the underlined number goes up 1. The digits after it become zeros."
  },
  {
   "id": "W08",
   "spot": 8,
   "type": "grid",
   "q": "Select True or False for each comparison.",
   "cols": [
    "True",
    "False"
   ],
   "rows": [
    {
     "text": "37 < 7 + 30",
     "answer": "False",
     "why": "7 + 30 is 37. They are equal. Equal is not less. So this is false."
    },
    {
     "text": "10 tens + 20 ones = 1 hundred + 1 ten",
     "answer": "False",
     "why": "10 tens + 20 ones is 120. 1 hundred + 1 ten is 110. 120 is not equal to 110. So this is false."
    },
    {
     "text": "9 + 40 > 4 tens + 8 ones",
     "answer": "True",
     "why": "9 + 40 is 49. 4 tens + 8 ones is 48. 49 is greater than 48. So this is true."
    }
   ],
   "explanation": "False: 7 + 30 is 37. They are equal. Equal is not less. So this is false. False: 10 tens + 20 ones is 120. 1 hundred + 1 ten is 110. 120 is not equal to 110. So this is false. True: 9 + 40 is 49. 4 tens + 8 ones is 48. 49 is greater than 48. So this is true.",
   "hint": "Change each part to its value. Add them. Then compare. Equal is not less, and equal is not greater."
  },
  {
   "id": "W09",
   "spot": 9,
   "type": "grid",
   "q": "When rounding to the nearest thousand, which numbers round to 2000? Select Yes if the number rounds to 2000. Select No if the number does not round to 2000.",
   "cols": [
    "Yes",
    "No"
   ],
   "rows": [
    {
     "text": "2300",
     "answer": "Yes",
     "why": "In 2300, underline the thousands digit and circle the hundreds digit: 3. That is 0 to 4. So the underlined number stays the same. 2300 rounds to 2000. Yes, it rounds to 2000."
    },
    {
     "text": "2800",
     "answer": "No",
     "why": "In 2800, underline the thousands digit and circle the hundreds digit: 8. That is 5 to 9. So the underlined number goes up 1. 2800 rounds to 3000. No, it does not round to 2000."
    },
    {
     "text": "1600",
     "answer": "Yes",
     "why": "In 1600, underline the thousands digit and circle the hundreds digit: 6. That is 5 to 9. So the underlined number goes up 1. 1600 rounds to 2000. Yes, it rounds to 2000."
    }
   ],
   "explanation": "In 2300, underline the thousands digit and circle the hundreds digit: 3. That is 0 to 4. So the underlined number stays the same. 2300 rounds to 2000. Yes, it rounds to 2000. In 2800, underline the thousands digit and circle the hundreds digit: 8. That is 5 to 9. So the underlined number goes up 1. 2800 rounds to 3000. No, it does not round to 2000. In 1600, underline the thousands digit and circle the hundreds digit: 6. That is 5 to 9. So the underlined number goes up 1. 1600 rounds to 2000. Yes, it rounds to 2000.",
   "hint": "Round each number to the nearest thousand. Underline the thousands digit. Circle the digit to its right. Is it 0 to 4? The underlined number stays the same. Is it 5 to 9? The underlined number goes up 1. Then check if it matches."
  },
  {
   "id": "W10",
   "spot": 10,
   "type": "entry",
   "symbol": true,
   "q": "Enter the symbol (<, >, or =) that makes this comparison true.\n600 + 30 + 2 □ 5 hundreds + 13 tens + 4 ones",
   "answer": "<",
   "accept": [
    "<"
   ],
   "slips": {
    ">": {
     "tag": "Wrong direction",
     "say": "> is not right. 600 + 30 + 2 is 632. 5 hundreds + 13 tens + 4 ones is 634. 632 is less than 634. So the symbol is <."
    },
    "=": {
     "tag": "Not equal",
     "say": "= is not right. 600 + 30 + 2 is 632. 5 hundreds + 13 tens + 4 ones is 634. 632 is less than 634. So the symbol is <."
    }
   },
   "explanation": "600 + 30 + 2 is 632. 5 hundreds + 13 tens + 4 ones is 634. 632 is less than 634. So the symbol is <.",
   "hint": "Don't be confused by the order. Tens have 1 zero. Hundreds have 2 zeros. Thousands have 3 zeros. Change each part to its value. Add. Then compare."
  },
  {
   "id": "W11",
   "spot": 11,
   "q": "Select the statement that explains how the values of the numbers 7 and 70 are different.",
   "choices": [
    "70 is 1000 times as large as 7.",
    "70 is 100 times as large as 7.",
    "70 is 10 times as large as 7.",
    "70 is 1 time as large as 7."
   ],
   "answer": "70 is 10 times as large as 7.",
   "slips": {
    "70 is 1000 times as large as 7.": {
     "tag": "Too large",
     "say": "1000 times 7 is 7000, not 70."
    },
    "70 is 100 times as large as 7.": {
     "tag": "Too large",
     "say": "100 times 7 is 700, not 70."
    },
    "70 is 1 time as large as 7.": {
     "tag": "Too small",
     "say": "1 time as large is the same number. 70 is not 7."
    }
   },
   "fixedOrder": true,
   "explanation": "Each digit moved one place to the left. Each place is 10 times the place to its right. 7 × 10 = 70. So 70 is 10 times as large as 7.",
   "hint": "Each place is 10 times the place to its right. Count how many places the digits moved to the left."
  },
  {
   "id": "W12",
   "spot": 12,
   "type": "entry",
   "q": "Round 36,200 to the nearest ten thousand. Enter your answer in the response box.",
   "answer": "40,000",
   "accept": [
    "40000"
   ],
   "slips": {
    "30000": {
     "tag": "Kept it the same (it goes up 1)",
     "say": "30,000 is not it. The circled number is 6. That is 5 to 9. So the underlined number goes up 1. 36,200 rounds to 40,000."
    },
    "36000": {
     "tag": "Rounded to the wrong place",
     "say": "36,000 is rounded to the nearest thousand. This asks for the nearest ten thousand: 40,000."
    }
   },
   "explanation": "Underline the ten thousands digit: 3. Circle the digit to its right: 6. 6 is 5 to 9. So the underlined number goes up 1. The 3 becomes 4. The digits after it become zeros. 36,200 rounds to 40,000.",
   "explain": {
    "work": [
     "30,000 … 36,200 … 40,000",
     "36,200 → 40,000"
    ]
   },
   "hint": "Underline the digit in the place you round to. Circle the digit to its right. Is the circled number 0, 1, 2, 3 or 4? Then the underlined number stays the same. Is it 5, 6, 7, 8 or 9? Then the underlined number goes up 1. The digits after it become zeros."
  },
  {
   "id": "V07",
   "kind": "watch",
   "title": "Show a claim is wrong",
   "text": "Ben claimed, \"Rounding to the nearest hundred always gives a smaller number.\"\nRound each number. Look for one that breaks the claim.\n418: circle the 1. It stays the same. 400 is smaller.\n585: circle the 8. The underlined number goes up 1. 600 is bigger!\n585 breaks the claim.",
   "pic": {
    "work": [
     "585 breaks the claim."
    ]
   }
  },
  {
   "id": "W13",
   "spot": 13,
   "q": "Rosa rounded 263 and got 260. Kofi rounded 263 and got 300. Rosa and Kofi are both correct.\n\nRosa claimed, \"When you round a number to the nearest ten and to the nearest hundred, you never get the same answer.\"\n\nWhich number, when rounded, can be used to show that Rosa's claim is **not** correct?",
   "choices": [
    "238",
    "451",
    "605",
    "903"
   ],
   "answer": "903",
   "slips": {
    "238": {
     "tag": "Agrees with the claim",
     "say": "238 rounded to the nearest ten is 240. Rounded to the nearest hundred, it is 200. 240 and 200 are not the same, so this number agrees with the claim. It does not show the claim is wrong."
    },
    "451": {
     "tag": "Agrees with the claim",
     "say": "451 rounded to the nearest ten is 450. Rounded to the nearest hundred, it is 500. 450 and 500 are not the same, so this number agrees with the claim. It does not show the claim is wrong."
    },
    "605": {
     "tag": "Agrees with the claim",
     "say": "605 rounded to the nearest ten is 610. Rounded to the nearest hundred, it is 600. 610 and 600 are not the same, so this number agrees with the claim. It does not show the claim is wrong."
    }
   },
   "fixedOrder": true,
   "explanation": "903 rounded to the nearest ten is 900. Rounded to the nearest hundred, it is 900. Both answers are 900. They are the same. So 903 shows the claim is not always true.",
   "hint": "Round each number both ways. Underline and circle each time. Find the one number where the claim does not work."
  }
 ]
];
window.FORM_W = window.FORM_W_V[0];
