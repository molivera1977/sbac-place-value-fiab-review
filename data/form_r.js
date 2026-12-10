/* SBAC Practice: Place Value & Multidigit Whole Numbers — Practice (form R; take 1, take 2). Written by tools/gen_pv.js; checked by tools/check_pv.js.
   Every question is new (no number or name from the real test); the order and the wording frames are the real FIAB's. */
window.FORM_R_V = [
 [
  {
   "id": "R01",
   "spot": 1,
   "type": "grid",
   "q": "Select **True** or **False** for each comparison.",
   "cols": [
    "True",
    "False"
   ],
   "rows": [
    {
     "text": "470 = 400 + 7",
     "answer": "False",
     "why": "400 + 7 is 407. 470 is not equal to 407. So this is false."
    },
    {
     "text": "one thousand three hundred > 1 thousand + 3 ones",
     "answer": "True",
     "why": "One thousand three hundred is 1300. 1 thousand + 3 ones is 1003. 1300 is greater than 1003. So this is true."
    },
    {
     "text": "eight hundred nine < eight hundred ninety",
     "answer": "True",
     "why": "Eight hundred nine is 809. Eight hundred ninety is 890. 809 is less than 890. So this is true."
    }
   ],
   "explanation": "False: 400 + 7 is 407. 470 is not equal to 407. So this is false. True: One thousand three hundred is 1300. 1 thousand + 3 ones is 1003. 1300 is greater than 1003. So this is true. True: Eight hundred nine is 809. Eight hundred ninety is 890. 809 is less than 890. So this is true.",
   "hint": "Change each side to standard form. Then compare the two numbers."
  },
  {
   "id": "R02",
   "spot": 2,
   "type": "entry",
   "q": "Round 6372 to the nearest hundred. Enter your answer in the response box.",
   "answer": "6400",
   "accept": [
    "6400"
   ],
   "slips": {
    "6000": {
     "tag": "Rounded to the wrong place",
     "say": "6000 is rounded to the nearest thousand. This asks for the nearest hundred: 6400."
    },
    "6300": {
     "tag": "Kept it the same (it goes up 1)",
     "say": "6300 is not it. The circled number is 7. That is 5 to 9. So the underlined number goes up 1. 6372 rounds to 6400."
    },
    "6370": {
     "tag": "Rounded to the wrong place",
     "say": "6370 is rounded to the nearest ten. This asks for the nearest hundred: 6400."
    }
   },
   "explanation": "Underline the hundreds digit: 3. Circle the digit to its right: 7. 7 is 5 to 9. So the underlined number goes up 1. The 3 becomes 4. The digits after it become zeros. 6372 rounds to 6400.",
   "explain": {
    "work": [
     "6300 … 6372 … 6400",
     "6372 → 6400"
    ]
   },
   "hint": "Underline the digit in the place you round to. Circle the digit to its right. Is the circled number 0, 1, 2, 3 or 4? Then the underlined number stays the same. Is it 5, 6, 7, 8 or 9? Then the underlined number goes up 1. The digits after it become zeros."
  },
  {
   "id": "R03",
   "spot": 3,
   "type": "entry",
   "digit": true,
   "q": "What digit can you put in the box to make the comparison true?\n4□29 > 4530",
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
     "say": "0 does not work. 4029 is less than 4530."
    },
    "1": {
     "tag": "The comparison is not true",
     "say": "1 does not work. 4129 is less than 4530."
    },
    "2": {
     "tag": "The comparison is not true",
     "say": "2 does not work. 4229 is less than 4530."
    },
    "3": {
     "tag": "The comparison is not true",
     "say": "3 does not work. 4329 is less than 4530."
    },
    "4": {
     "tag": "The comparison is not true",
     "say": "4 does not work. 4429 is less than 4530."
    },
    "5": {
     "tag": "Same digit: the next place matters",
     "say": "5 does not work. 4529 is less than 4530. With the same digit, check the next place."
    }
   },
   "explanation": "The box is in the hundreds place. The places before it match. 5 in the box makes 4529, and that does not work. So 6, 7, 8, or 9 can go in the box.",
   "hint": "Line up the places. Start at the left and find the first digits that are different. Try a digit in the box. Then check the places after it."
  },
  {
   "id": "R04",
   "spot": 4,
   "type": "entry",
   "symbol": true,
   "q": "Enter the symbol (<, >, or =) that goes in the box that makes this comparison true.\n406 □ 6 tens + 4 hundreds",
   "answer": "<",
   "accept": [
    "<"
   ],
   "slips": {
    ">": {
     "tag": "Wrong direction",
     "say": "> is not right. 6 tens + 4 hundreds is 460. 406 is less than 460. So the symbol is <."
    },
    "=": {
     "tag": "Not equal",
     "say": "= is not right. 6 tens + 4 hundreds is 460. 406 is less than 460. So the symbol is <."
    }
   },
   "explanation": "6 tens + 4 hundreds is 460. 406 is less than 460. So the symbol is <.",
   "hint": "Don't be confused by the order of the parts. Change each part to its value. Add them. Then compare."
  },
  {
   "id": "R05",
   "spot": 5,
   "q": "Select the statement that explains how the values of the numbers 50 and 500 are different.",
   "choices": [
    "500 is 1 time as large as 50.",
    "500 is 10 times as large as 50.",
    "500 is 100 times as large as 50.",
    "500 is 1000 times as large as 50."
   ],
   "answer": "500 is 10 times as large as 50.",
   "slips": {
    "500 is 1 time as large as 50.": {
     "tag": "Too small",
     "say": "1 time as large is the same number. 500 is not 50."
    },
    "500 is 100 times as large as 50.": {
     "tag": "Too large",
     "say": "100 times 50 is 5000, not 500."
    },
    "500 is 1000 times as large as 50.": {
     "tag": "Too large",
     "say": "1000 times 50 is 50,000, not 500."
    }
   },
   "fixedOrder": true,
   "explanation": "Each digit moved one place to the left. Each place is 10 times the place to its right. 50 × 10 = 500. So 500 is 10 times as large as 50.",
   "hint": "Each place is 10 times the place to its right. Count how many places the digits moved to the left."
  },
  {
   "id": "R06",
   "spot": 6,
   "type": "grid",
   "q": "When rounding to the nearest thousand, which numbers round to 7000? Select Yes if the number rounds to 7000. Select No if the number does **not** round to 7000.",
   "cols": [
    "Yes",
    "No"
   ],
   "rows": [
    {
     "text": "6804",
     "answer": "Yes",
     "why": "In 6804, underline the thousands digit and circle the hundreds digit: 8. That is 5 to 9. So the underlined number goes up 1. 6804 rounds to 7000. Yes, it rounds to 7000."
    },
    {
     "text": "7215",
     "answer": "Yes",
     "why": "In 7215, underline the thousands digit and circle the hundreds digit: 2. That is 0 to 4. So the underlined number stays the same. 7215 rounds to 7000. Yes, it rounds to 7000."
    },
    {
     "text": "6472",
     "answer": "No",
     "why": "In 6472, underline the thousands digit and circle the hundreds digit: 4. That is 0 to 4. So the underlined number stays the same. 6472 rounds to 6000. No, it does not round to 7000."
    }
   ],
   "explanation": "In 6804, underline the thousands digit and circle the hundreds digit: 8. That is 5 to 9. So the underlined number goes up 1. 6804 rounds to 7000. Yes, it rounds to 7000. In 7215, underline the thousands digit and circle the hundreds digit: 2. That is 0 to 4. So the underlined number stays the same. 7215 rounds to 7000. Yes, it rounds to 7000. In 6472, underline the thousands digit and circle the hundreds digit: 4. That is 0 to 4. So the underlined number stays the same. 6472 rounds to 6000. No, it does not round to 7000.",
   "hint": "Round each number to the nearest thousand. Underline the thousands digit. Circle the digit to its right. Is it 0 to 4? The underlined number stays the same. Is it 5 to 9? The underlined number goes up 1. Then check if it matches."
  },
  {
   "id": "R07",
   "spot": 7,
   "type": "entry",
   "q": "Round 7281 to the nearest thousand. Enter your answer in the response box.",
   "answer": "7000",
   "accept": [
    "7000"
   ],
   "slips": {
    "7300": {
     "tag": "Rounded to the wrong place",
     "say": "7300 is rounded to the nearest hundred. This asks for the nearest thousand: 7000."
    },
    "8000": {
     "tag": "Made it go up 1 (it stays the same)",
     "say": "8000 is not it. The circled number is 2. That is 0 to 4. So the underlined number stays the same: 7. 7281 rounds to 7000."
    },
    "10000": {
     "tag": "Rounded to the wrong place",
     "say": "10,000 is rounded to the nearest ten thousand. This asks for the nearest thousand: 7000."
    }
   },
   "explanation": "Underline the thousands digit: 7. Circle the digit to its right: 2. 2 is 0 to 4. So the underlined number stays the same: 7. The digits after it become zeros. 7281 rounds to 7000.",
   "explain": {
    "work": [
     "7000 … 7281 … 8000",
     "7281 → 7000"
    ]
   },
   "hint": "Underline the digit in the place you round to. Circle the digit to its right. Is the circled number 0, 1, 2, 3 or 4? Then the underlined number stays the same. Is it 5, 6, 7, 8 or 9? Then the underlined number goes up 1. The digits after it become zeros."
  },
  {
   "id": "R08",
   "spot": 8,
   "type": "grid",
   "q": "Select True or False for each comparison.",
   "cols": [
    "True",
    "False"
   ],
   "rows": [
    {
     "text": "264 < 4 + 200 + 60",
     "answer": "False",
     "why": "4 + 200 + 60 is 264. They are equal. Equal is not less. So this is false."
    },
    {
     "text": "13 tens + 10 ones = 1 hundred + 4 tens",
     "answer": "True",
     "why": "13 tens + 10 ones is 140. 1 hundred + 4 tens is 140. Both are 140. So this is true."
    },
    {
     "text": "30 + 5 + 100 > 1 hundred + 4 tens + 3 ones",
     "answer": "False",
     "why": "30 + 5 + 100 is 135. 1 hundred + 4 tens + 3 ones is 143. 135 is less than 143, not greater. So this is false."
    }
   ],
   "explanation": "False: 4 + 200 + 60 is 264. They are equal. Equal is not less. So this is false. True: 13 tens + 10 ones is 140. 1 hundred + 4 tens is 140. Both are 140. So this is true. False: 30 + 5 + 100 is 135. 1 hundred + 4 tens + 3 ones is 143. 135 is less than 143, not greater. So this is false.",
   "hint": "Change each part to its value. Add them. Then compare. Equal is not less, and equal is not greater."
  },
  {
   "id": "R09",
   "spot": 9,
   "type": "grid",
   "q": "When rounding to the nearest thousand, which numbers round to 3000? Select Yes if the number rounds to 3000. Select No if the number does not round to 3000.",
   "cols": [
    "Yes",
    "No"
   ],
   "rows": [
    {
     "text": "3800",
     "answer": "No",
     "why": "In 3800, underline the thousands digit and circle the hundreds digit: 8. That is 5 to 9. So the underlined number goes up 1. 3800 rounds to 4000. No, it does not round to 3000."
    },
    {
     "text": "3310",
     "answer": "Yes",
     "why": "In 3310, underline the thousands digit and circle the hundreds digit: 3. That is 0 to 4. So the underlined number stays the same. 3310 rounds to 3000. Yes, it rounds to 3000."
    },
    {
     "text": "2650",
     "answer": "Yes",
     "why": "In 2650, underline the thousands digit and circle the hundreds digit: 6. That is 5 to 9. So the underlined number goes up 1. 2650 rounds to 3000. Yes, it rounds to 3000."
    }
   ],
   "explanation": "In 3800, underline the thousands digit and circle the hundreds digit: 8. That is 5 to 9. So the underlined number goes up 1. 3800 rounds to 4000. No, it does not round to 3000. In 3310, underline the thousands digit and circle the hundreds digit: 3. That is 0 to 4. So the underlined number stays the same. 3310 rounds to 3000. Yes, it rounds to 3000. In 2650, underline the thousands digit and circle the hundreds digit: 6. That is 5 to 9. So the underlined number goes up 1. 2650 rounds to 3000. Yes, it rounds to 3000.",
   "hint": "Round each number to the nearest thousand. Underline the thousands digit. Circle the digit to its right. Is it 0 to 4? The underlined number stays the same. Is it 5 to 9? The underlined number goes up 1. Then check if it matches."
  },
  {
   "id": "R10",
   "spot": 10,
   "type": "entry",
   "symbol": true,
   "q": "Enter the symbol (<, >, or =) that makes this comparison true.\n6 + 400 + 20 □ 3 hundreds + 12 tens + 6 ones",
   "answer": "=",
   "accept": [
    "="
   ],
   "slips": {
    "<": {
     "tag": "Wrong direction",
     "say": "< is not right. 6 + 400 + 20 is 426. 3 hundreds + 12 tens + 6 ones is 426. 426 is equal to 426. So the symbol is =."
    },
    ">": {
     "tag": "Wrong direction",
     "say": "> is not right. 6 + 400 + 20 is 426. 3 hundreds + 12 tens + 6 ones is 426. 426 is equal to 426. So the symbol is =."
    }
   },
   "explanation": "6 + 400 + 20 is 426. 3 hundreds + 12 tens + 6 ones is 426. 426 is equal to 426. So the symbol is =.",
   "hint": "Don't be confused by the order. Tens have 1 zero. Hundreds have 2 zeros. Thousands have 3 zeros. Change each part to its value. Add. Then compare."
  },
  {
   "id": "R11",
   "spot": 11,
   "q": "Select the statement that explains how the values of the numbers 90 and 900 are different.",
   "choices": [
    "900 is 1000 times as large as 90.",
    "900 is 100 times as large as 90.",
    "900 is 10 times as large as 90.",
    "900 is 1 time as large as 90."
   ],
   "answer": "900 is 10 times as large as 90.",
   "slips": {
    "900 is 1000 times as large as 90.": {
     "tag": "Too large",
     "say": "1000 times 90 is 90,000, not 900."
    },
    "900 is 100 times as large as 90.": {
     "tag": "Too large",
     "say": "100 times 90 is 9000, not 900."
    },
    "900 is 1 time as large as 90.": {
     "tag": "Too small",
     "say": "1 time as large is the same number. 900 is not 90."
    }
   },
   "fixedOrder": true,
   "explanation": "Each digit moved one place to the left. Each place is 10 times the place to its right. 90 × 10 = 900. So 900 is 10 times as large as 90.",
   "hint": "Each place is 10 times the place to its right. Count how many places the digits moved to the left."
  },
  {
   "id": "R12",
   "spot": 12,
   "type": "entry",
   "q": "Round 25,604 to the nearest ten thousand. Enter your answer in the response box.",
   "answer": "30,000",
   "accept": [
    "30000"
   ],
   "slips": {
    "20000": {
     "tag": "Kept it the same (it goes up 1)",
     "say": "20,000 is not it. The circled number is 5. That is 5 to 9. So the underlined number goes up 1. 25,604 rounds to 30,000."
    },
    "26000": {
     "tag": "Rounded to the wrong place",
     "say": "26,000 is rounded to the nearest thousand. This asks for the nearest ten thousand: 30,000."
    }
   },
   "explanation": "Underline the ten thousands digit: 2. Circle the digit to its right: 5. 5 is 5 to 9. So the underlined number goes up 1. The 2 becomes 3. The digits after it become zeros. 25,604 rounds to 30,000.",
   "explain": {
    "work": [
     "20,000 … 25,604 … 30,000",
     "25,604 → 30,000"
    ]
   },
   "hint": "Underline the digit in the place you round to. Circle the digit to its right. Is the circled number 0, 1, 2, 3 or 4? Then the underlined number stays the same. Is it 5, 6, 7, 8 or 9? Then the underlined number goes up 1. The digits after it become zeros."
  },
  {
   "id": "R13",
   "spot": 13,
   "q": "Lena rounded 431 and got 430. Omar rounded 431 and got 400. Lena and Omar are both correct.\n\nLena claimed, \"When you round a number to the nearest ten, you always get more than when you round it to the nearest hundred.\"\n\nWhich number, when rounded, can be used to show that Lena's claim is **not** correct?",
   "choices": [
    "214",
    "368",
    "547",
    "821"
   ],
   "answer": "368",
   "slips": {
    "214": {
     "tag": "Agrees with the claim",
     "say": "214 rounded to the nearest ten is 210. Rounded to the nearest hundred, it is 200. 210 is more than 200, so this number agrees with the claim. It does not show the claim is wrong."
    },
    "547": {
     "tag": "Agrees with the claim",
     "say": "547 rounded to the nearest ten is 550. Rounded to the nearest hundred, it is 500. 550 is more than 500, so this number agrees with the claim. It does not show the claim is wrong."
    },
    "821": {
     "tag": "Agrees with the claim",
     "say": "821 rounded to the nearest ten is 820. Rounded to the nearest hundred, it is 800. 820 is more than 800, so this number agrees with the claim. It does not show the claim is wrong."
    }
   },
   "fixedOrder": true,
   "explanation": "368 rounded to the nearest ten is 370. Rounded to the nearest hundred, it is 400. 370 is less than 400, not more. So 368 shows the claim is not always true.",
   "hint": "Round each number both ways. Underline and circle each time. Find the one number where the claim does not work."
  }
 ],
 [
  {
   "id": "R01",
   "spot": 1,
   "type": "grid",
   "q": "Select **True** or **False** for each comparison.",
   "cols": [
    "True",
    "False"
   ],
   "rows": [
    {
     "text": "950 = 900 + 5",
     "answer": "False",
     "why": "900 + 5 is 905. 950 is not equal to 905. So this is false."
    },
    {
     "text": "six thousand five > 6 thousands + 50 ones",
     "answer": "False",
     "why": "Six thousand five is 6005. 6 thousands + 50 ones is 6050. 6005 is less than 6050, not greater. So this is false."
    },
    {
     "text": "two thousand seventy < two thousand seven hundred",
     "answer": "True",
     "why": "Two thousand seventy is 2070. Two thousand seven hundred is 2700. 2070 is less than 2700. So this is true."
    }
   ],
   "explanation": "False: 900 + 5 is 905. 950 is not equal to 905. So this is false. False: Six thousand five is 6005. 6 thousands + 50 ones is 6050. 6005 is less than 6050, not greater. So this is false. True: Two thousand seventy is 2070. Two thousand seven hundred is 2700. 2070 is less than 2700. So this is true.",
   "hint": "Change each side to standard form. Then compare the two numbers."
  },
  {
   "id": "R02",
   "spot": 2,
   "type": "entry",
   "q": "Round 8159 to the nearest hundred. Enter your answer in the response box.",
   "answer": "8200",
   "accept": [
    "8200"
   ],
   "slips": {
    "8000": {
     "tag": "Rounded to the wrong place",
     "say": "8000 is rounded to the nearest thousand. This asks for the nearest hundred: 8200."
    },
    "8100": {
     "tag": "Kept it the same (it goes up 1)",
     "say": "8100 is not it. The circled number is 5. That is 5 to 9. So the underlined number goes up 1. 8159 rounds to 8200."
    },
    "8160": {
     "tag": "Rounded to the wrong place",
     "say": "8160 is rounded to the nearest ten. This asks for the nearest hundred: 8200."
    }
   },
   "explanation": "Underline the hundreds digit: 1. Circle the digit to its right: 5. 5 is 5 to 9. So the underlined number goes up 1. The 1 becomes 2. The digits after it become zeros. 8159 rounds to 8200.",
   "explain": {
    "work": [
     "8100 … 8159 … 8200",
     "8159 → 8200"
    ]
   },
   "hint": "Underline the digit in the place you round to. Circle the digit to its right. Is the circled number 0, 1, 2, 3 or 4? Then the underlined number stays the same. Is it 5, 6, 7, 8 or 9? Then the underlined number goes up 1. The digits after it become zeros."
  },
  {
   "id": "R03",
   "spot": 3,
   "type": "entry",
   "digit": true,
   "q": "What digit can you put in the box to make the comparison true?\n7□84 > 7385",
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
     "say": "0 does not work. 7084 is less than 7385."
    },
    "1": {
     "tag": "The comparison is not true",
     "say": "1 does not work. 7184 is less than 7385."
    },
    "2": {
     "tag": "The comparison is not true",
     "say": "2 does not work. 7284 is less than 7385."
    },
    "3": {
     "tag": "Same digit: the next place matters",
     "say": "3 does not work. 7384 is less than 7385. With the same digit, check the next place."
    }
   },
   "explanation": "The box is in the hundreds place. The places before it match. 3 in the box makes 7384, and that does not work. So 4, 5, 6, 7, 8, or 9 can go in the box.",
   "hint": "Line up the places. Start at the left and find the first digits that are different. Try a digit in the box. Then check the places after it."
  },
  {
   "id": "R04",
   "spot": 4,
   "type": "entry",
   "symbol": true,
   "q": "Enter the symbol (<, >, or =) that goes in the box that makes this comparison true.\n730 □ 3 ones + 7 hundreds",
   "answer": ">",
   "accept": [
    ">"
   ],
   "slips": {
    "<": {
     "tag": "Wrong direction",
     "say": "< is not right. 3 ones + 7 hundreds is 703. 730 is greater than 703. So the symbol is >."
    },
    "=": {
     "tag": "Not equal",
     "say": "= is not right. 3 ones + 7 hundreds is 703. 730 is greater than 703. So the symbol is >."
    }
   },
   "explanation": "3 ones + 7 hundreds is 703. 730 is greater than 703. So the symbol is >.",
   "hint": "Don't be confused by the order of the parts. Change each part to its value. Add them. Then compare."
  },
  {
   "id": "R05",
   "spot": 5,
   "q": "Select the statement that explains how the values of the numbers 60 and 600 are different.",
   "choices": [
    "600 is 1 time as large as 60.",
    "600 is 10 times as large as 60.",
    "600 is 100 times as large as 60.",
    "600 is 1000 times as large as 60."
   ],
   "answer": "600 is 10 times as large as 60.",
   "slips": {
    "600 is 1 time as large as 60.": {
     "tag": "Too small",
     "say": "1 time as large is the same number. 600 is not 60."
    },
    "600 is 100 times as large as 60.": {
     "tag": "Too large",
     "say": "100 times 60 is 6000, not 600."
    },
    "600 is 1000 times as large as 60.": {
     "tag": "Too large",
     "say": "1000 times 60 is 60,000, not 600."
    }
   },
   "fixedOrder": true,
   "explanation": "Each digit moved one place to the left. Each place is 10 times the place to its right. 60 × 10 = 600. So 600 is 10 times as large as 60.",
   "hint": "Each place is 10 times the place to its right. Count how many places the digits moved to the left."
  },
  {
   "id": "R06",
   "spot": 6,
   "type": "grid",
   "q": "When rounding to the nearest thousand, which numbers round to 5000? Select Yes if the number rounds to 5000. Select No if the number does **not** round to 5000.",
   "cols": [
    "Yes",
    "No"
   ],
   "rows": [
    {
     "text": "4720",
     "answer": "Yes",
     "why": "In 4720, underline the thousands digit and circle the hundreds digit: 7. That is 5 to 9. So the underlined number goes up 1. 4720 rounds to 5000. Yes, it rounds to 5000."
    },
    {
     "text": "4481",
     "answer": "No",
     "why": "In 4481, underline the thousands digit and circle the hundreds digit: 4. That is 0 to 4. So the underlined number stays the same. 4481 rounds to 4000. No, it does not round to 5000."
    },
    {
     "text": "5180",
     "answer": "Yes",
     "why": "In 5180, underline the thousands digit and circle the hundreds digit: 1. That is 0 to 4. So the underlined number stays the same. 5180 rounds to 5000. Yes, it rounds to 5000."
    }
   ],
   "explanation": "In 4720, underline the thousands digit and circle the hundreds digit: 7. That is 5 to 9. So the underlined number goes up 1. 4720 rounds to 5000. Yes, it rounds to 5000. In 4481, underline the thousands digit and circle the hundreds digit: 4. That is 0 to 4. So the underlined number stays the same. 4481 rounds to 4000. No, it does not round to 5000. In 5180, underline the thousands digit and circle the hundreds digit: 1. That is 0 to 4. So the underlined number stays the same. 5180 rounds to 5000. Yes, it rounds to 5000.",
   "hint": "Round each number to the nearest thousand. Underline the thousands digit. Circle the digit to its right. Is it 0 to 4? The underlined number stays the same. Is it 5 to 9? The underlined number goes up 1. Then check if it matches."
  },
  {
   "id": "R07",
   "spot": 7,
   "type": "entry",
   "q": "Round 3416 to the nearest thousand. Enter your answer in the response box.",
   "answer": "3000",
   "accept": [
    "3000"
   ],
   "slips": {
    "3400": {
     "tag": "Rounded to the wrong place",
     "say": "3400 is rounded to the nearest hundred. This asks for the nearest thousand: 3000."
    },
    "4000": {
     "tag": "Made it go up 1 (it stays the same)",
     "say": "4000 is not it. The circled number is 4. That is 0 to 4. So the underlined number stays the same: 3. 3416 rounds to 3000."
    }
   },
   "explanation": "Underline the thousands digit: 3. Circle the digit to its right: 4. 4 is 0 to 4. So the underlined number stays the same: 3. The digits after it become zeros. 3416 rounds to 3000.",
   "explain": {
    "work": [
     "3000 … 3416 … 4000",
     "3416 → 3000"
    ]
   },
   "hint": "Underline the digit in the place you round to. Circle the digit to its right. Is the circled number 0, 1, 2, 3 or 4? Then the underlined number stays the same. Is it 5, 6, 7, 8 or 9? Then the underlined number goes up 1. The digits after it become zeros."
  },
  {
   "id": "R08",
   "spot": 8,
   "type": "grid",
   "q": "Select True or False for each comparison.",
   "cols": [
    "True",
    "False"
   ],
   "rows": [
    {
     "text": "518 < 500 + 8 + 10",
     "answer": "False",
     "why": "500 + 8 + 10 is 518. They are equal. Equal is not less. So this is false."
    },
    {
     "text": "14 tens + 30 ones = 1 hundred + 7 tens",
     "answer": "True",
     "why": "14 tens + 30 ones is 170. 1 hundred + 7 tens is 170. Both are 170. So this is true."
    },
    {
     "text": "40 + 2 + 300 > 3 hundreds + 3 tens + 2 ones",
     "answer": "True",
     "why": "40 + 2 + 300 is 342. 3 hundreds + 3 tens + 2 ones is 332. 342 is greater than 332. So this is true."
    }
   ],
   "explanation": "False: 500 + 8 + 10 is 518. They are equal. Equal is not less. So this is false. True: 14 tens + 30 ones is 170. 1 hundred + 7 tens is 170. Both are 170. So this is true. True: 40 + 2 + 300 is 342. 3 hundreds + 3 tens + 2 ones is 332. 342 is greater than 332. So this is true.",
   "hint": "Change each part to its value. Add them. Then compare. Equal is not less, and equal is not greater."
  },
  {
   "id": "R09",
   "spot": 9,
   "type": "grid",
   "q": "When rounding to the nearest thousand, which numbers round to 9000? Select Yes if the number rounds to 9000. Select No if the number does not round to 9000.",
   "cols": [
    "Yes",
    "No"
   ],
   "rows": [
    {
     "text": "9240",
     "answer": "Yes",
     "why": "In 9240, underline the thousands digit and circle the hundreds digit: 2. That is 0 to 4. So the underlined number stays the same. 9240 rounds to 9000. Yes, it rounds to 9000."
    },
    {
     "text": "8710",
     "answer": "Yes",
     "why": "In 8710, underline the thousands digit and circle the hundreds digit: 7. That is 5 to 9. So the underlined number goes up 1. 8710 rounds to 9000. Yes, it rounds to 9000."
    },
    {
     "text": "9580",
     "answer": "No",
     "why": "In 9580, underline the thousands digit and circle the hundreds digit: 5. That is 5 to 9. So the underlined number goes up 1. 9580 rounds to 10,000. No, it does not round to 9000."
    }
   ],
   "explanation": "In 9240, underline the thousands digit and circle the hundreds digit: 2. That is 0 to 4. So the underlined number stays the same. 9240 rounds to 9000. Yes, it rounds to 9000. In 8710, underline the thousands digit and circle the hundreds digit: 7. That is 5 to 9. So the underlined number goes up 1. 8710 rounds to 9000. Yes, it rounds to 9000. In 9580, underline the thousands digit and circle the hundreds digit: 5. That is 5 to 9. So the underlined number goes up 1. 9580 rounds to 10,000. No, it does not round to 9000.",
   "hint": "Round each number to the nearest thousand. Underline the thousands digit. Circle the digit to its right. Is it 0 to 4? The underlined number stays the same. Is it 5 to 9? The underlined number goes up 1. Then check if it matches."
  },
  {
   "id": "R10",
   "spot": 10,
   "type": "entry",
   "symbol": true,
   "q": "Enter the symbol (<, >, or =) that makes this comparison true.\n60 + 1 + 500 □ 4 hundreds + 17 tens + 1 one",
   "answer": "<",
   "accept": [
    "<"
   ],
   "slips": {
    ">": {
     "tag": "Wrong direction",
     "say": "> is not right. 60 + 1 + 500 is 561. 4 hundreds + 17 tens + 1 one is 571. 561 is less than 571. So the symbol is <."
    },
    "=": {
     "tag": "Not equal",
     "say": "= is not right. 60 + 1 + 500 is 561. 4 hundreds + 17 tens + 1 one is 571. 561 is less than 571. So the symbol is <."
    }
   },
   "explanation": "60 + 1 + 500 is 561. 4 hundreds + 17 tens + 1 one is 571. 561 is less than 571. So the symbol is <.",
   "hint": "Don't be confused by the order. Tens have 1 zero. Hundreds have 2 zeros. Thousands have 3 zeros. Change each part to its value. Add. Then compare."
  },
  {
   "id": "R11",
   "spot": 11,
   "q": "Select the statement that explains how the values of the numbers 40 and 400 are different.",
   "choices": [
    "400 is 1000 times as large as 40.",
    "400 is 100 times as large as 40.",
    "400 is 10 times as large as 40.",
    "400 is 1 time as large as 40."
   ],
   "answer": "400 is 10 times as large as 40.",
   "slips": {
    "400 is 1000 times as large as 40.": {
     "tag": "Too large",
     "say": "1000 times 40 is 40,000, not 400."
    },
    "400 is 100 times as large as 40.": {
     "tag": "Too large",
     "say": "100 times 40 is 4000, not 400."
    },
    "400 is 1 time as large as 40.": {
     "tag": "Too small",
     "say": "1 time as large is the same number. 400 is not 40."
    }
   },
   "fixedOrder": true,
   "explanation": "Each digit moved one place to the left. Each place is 10 times the place to its right. 40 × 10 = 400. So 400 is 10 times as large as 40.",
   "hint": "Each place is 10 times the place to its right. Count how many places the digits moved to the left."
  },
  {
   "id": "R12",
   "spot": 12,
   "type": "entry",
   "q": "Round 47,215 to the nearest ten thousand. Enter your answer in the response box.",
   "answer": "50,000",
   "accept": [
    "50000"
   ],
   "slips": {
    "40000": {
     "tag": "Kept it the same (it goes up 1)",
     "say": "40,000 is not it. The circled number is 7. That is 5 to 9. So the underlined number goes up 1. 47,215 rounds to 50,000."
    },
    "47000": {
     "tag": "Rounded to the wrong place",
     "say": "47,000 is rounded to the nearest thousand. This asks for the nearest ten thousand: 50,000."
    }
   },
   "explanation": "Underline the ten thousands digit: 4. Circle the digit to its right: 7. 7 is 5 to 9. So the underlined number goes up 1. The 4 becomes 5. The digits after it become zeros. 47,215 rounds to 50,000.",
   "explain": {
    "work": [
     "40,000 … 47,215 … 50,000",
     "47,215 → 50,000"
    ]
   },
   "hint": "Underline the digit in the place you round to. Circle the digit to its right. Is the circled number 0, 1, 2, 3 or 4? Then the underlined number stays the same. Is it 5, 6, 7, 8 or 9? Then the underlined number goes up 1. The digits after it become zeros."
  },
  {
   "id": "R13",
   "spot": 13,
   "q": "Grace rounded 432 and got 400. Dev rounded 432 and got 430. Grace and Dev are both correct.\n\nGrace claimed, \"Rounding a number to the nearest hundred never gives a bigger answer than rounding it to the nearest ten.\"\n\nWhich number, when rounded, can be used to show that Grace's claim is **not** correct?",
   "choices": [
    "198",
    "314",
    "562",
    "827"
   ],
   "answer": "562",
   "slips": {
    "198": {
     "tag": "Agrees with the claim",
     "say": "198 rounded to the nearest hundred is 200. Rounded to the nearest ten, it is 200. Both answers are 200, so it is not bigger, so this number agrees with the claim. It does not show the claim is wrong."
    },
    "314": {
     "tag": "Agrees with the claim",
     "say": "314 rounded to the nearest hundred is 300. Rounded to the nearest ten, it is 310. 300 is not bigger than 310, so this number agrees with the claim. It does not show the claim is wrong."
    },
    "827": {
     "tag": "Agrees with the claim",
     "say": "827 rounded to the nearest hundred is 800. Rounded to the nearest ten, it is 830. 800 is not bigger than 830, so this number agrees with the claim. It does not show the claim is wrong."
    }
   },
   "fixedOrder": true,
   "explanation": "562 rounded to the nearest hundred is 600. Rounded to the nearest ten, it is 560. 600 is bigger than 560. So 562 shows the claim is not always true.",
   "hint": "Round each number both ways. Underline and circle each time. Find the one number where the claim does not work."
  }
 ]
];
window.FORM_R = window.FORM_R_V[0];
