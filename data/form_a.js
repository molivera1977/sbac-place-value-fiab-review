/* SBAC Practice: Place Value & Multidigit Whole Numbers — Test A. Written by tools/gen_pv.js; checked by tools/check_pv.js.
   Every question is new (no number or name from the real test); the order and the wording frames are the real FIAB's. */
window.FORM_A = [
 {
  "id": "A01",
  "spot": 1,
  "type": "grid",
  "q": "Select **True** or **False** for each comparison.",
  "cols": [
   "True",
   "False"
  ],
  "rows": [
   {
    "text": "860 = 800 + 6",
    "answer": "False",
    "why": "800 + 6 is 806. 860 is not equal to 806. So this is false."
   },
   {
    "text": "five thousand four hundred > 5 thousands + 40 ones",
    "answer": "True",
    "why": "Five thousand four hundred is 5400. 5 thousands + 40 ones is 5040. 5400 is greater than 5040. So this is true."
   },
   {
    "text": "four thousand < three thousand eight hundred",
    "answer": "False",
    "why": "Four thousand is 4000. Three thousand eight hundred is 3800. 4000 is greater than 3800, not less. So this is false."
   }
  ],
  "explanation": "False: 800 + 6 is 806. 860 is not equal to 806. So this is false. True: Five thousand four hundred is 5400. 5 thousands + 40 ones is 5040. 5400 is greater than 5040. So this is true. False: Four thousand is 4000. Three thousand eight hundred is 3800. 4000 is greater than 3800, not less. So this is false."
 },
 {
  "id": "A02",
  "spot": 2,
  "type": "entry",
  "q": "Round 41,762 to the nearest hundred. Enter your answer in the response box.",
  "answer": "41,800",
  "accept": [
   "41800"
  ],
  "slips": {
   "41700": {
    "tag": "Kept it the same (it goes up 1)",
    "say": "41,700 is not it. The circled number is 6. That is 5 to 9. So the underlined number goes up 1. 41,762 rounds to 41,800."
   },
   "41760": {
    "tag": "Rounded to the wrong place",
    "say": "41,760 is rounded to the nearest ten. This asks for the nearest hundred: 41,800."
   },
   "42000": {
    "tag": "Rounded to the wrong place",
    "say": "42,000 is rounded to the nearest thousand. This asks for the nearest hundred: 41,800."
   }
  },
  "explanation": "Underline the hundreds digit: 7. Circle the digit to its right: 6. 6 is 5 to 9. So the underlined number goes up 1. The 7 becomes 8. The digits after it become zeros. 41,762 rounds to 41,800.",
  "explain": {
   "work": [
    "41,700 … 41,762 … 41,800",
    "41,762 → 41,800"
   ]
  }
 },
 {
  "id": "A03",
  "spot": 3,
  "type": "entry",
  "digit": true,
  "q": "What digit can you put in the box to make the comparison true?\n52,□18 > 52,819",
  "answer": "9",
  "accept": [
   "9"
  ],
  "slips": {
   "0": {
    "tag": "The comparison is not true",
    "say": "0 does not work. 52,018 is less than 52,819."
   },
   "1": {
    "tag": "The comparison is not true",
    "say": "1 does not work. 52,118 is less than 52,819."
   },
   "2": {
    "tag": "The comparison is not true",
    "say": "2 does not work. 52,218 is less than 52,819."
   },
   "3": {
    "tag": "The comparison is not true",
    "say": "3 does not work. 52,318 is less than 52,819."
   },
   "4": {
    "tag": "The comparison is not true",
    "say": "4 does not work. 52,418 is less than 52,819."
   },
   "5": {
    "tag": "The comparison is not true",
    "say": "5 does not work. 52,518 is less than 52,819."
   },
   "6": {
    "tag": "The comparison is not true",
    "say": "6 does not work. 52,618 is less than 52,819."
   },
   "7": {
    "tag": "The comparison is not true",
    "say": "7 does not work. 52,718 is less than 52,819."
   },
   "8": {
    "tag": "Same digit: the next place matters",
    "say": "8 does not work. 52,818 is less than 52,819. With the same digit, check the next place."
   }
  },
  "explanation": "The box is in the hundreds place. The places before it match. 8 in the box makes 52,818, and that does not work. So 9 can go in the box."
 },
 {
  "id": "A04",
  "spot": 4,
  "type": "entry",
  "symbol": true,
  "q": "Enter the symbol (<, >, or =) that goes in the box that makes this comparison true.\n7310 □ 3 tens + 1 hundred + 7 thousands",
  "answer": ">",
  "accept": [
   ">"
  ],
  "slips": {
   "<": {
    "tag": "Wrong direction",
    "say": "< is not right. 3 tens + 1 hundred + 7 thousands is 7130. 7310 is greater than 7130. So the symbol is >."
   },
   "=": {
    "tag": "Not equal",
    "say": "= is not right. 3 tens + 1 hundred + 7 thousands is 7130. 7310 is greater than 7130. So the symbol is >."
   }
  },
  "explanation": "3 tens + 1 hundred + 7 thousands is 7130. 7310 is greater than 7130. So the symbol is >."
 },
 {
  "id": "A05",
  "spot": 5,
  "q": "Select the statement that explains how the values of the numbers 270 and 2700 are different.",
  "choices": [
   "2700 is 1 time as large as 270.",
   "2700 is 10 times as large as 270.",
   "2700 is 100 times as large as 270.",
   "2700 is 1000 times as large as 270."
  ],
  "answer": "2700 is 10 times as large as 270.",
  "slips": {
   "2700 is 1 time as large as 270.": {
    "tag": "Too small",
    "say": "1 time as large is the same number. 2700 is not 270."
   },
   "2700 is 100 times as large as 270.": {
    "tag": "Too large",
    "say": "100 times 270 is 27,000, not 2700."
   },
   "2700 is 1000 times as large as 270.": {
    "tag": "Too large",
    "say": "1000 times 270 is 270,000, not 2700."
   }
  },
  "fixedOrder": true,
  "explanation": "Each digit moved one place to the left. Each place is 10 times the place to its right. 270 × 10 = 2700. So 2700 is 10 times as large as 270."
 },
 {
  "id": "A06",
  "spot": 6,
  "type": "grid",
  "q": "When rounding to the nearest thousand, which numbers round to 57,000? Select Yes if the number rounds to 57,000. Select No if the number does **not** round to 57,000.",
  "cols": [
   "Yes",
   "No"
  ],
  "rows": [
   {
    "text": "56,731",
    "answer": "Yes",
    "why": "In 56,731, underline the thousands digit and circle the hundreds digit: 7. That is 5 to 9. So the underlined number goes up 1. 56,731 rounds to 57,000. Yes, it rounds to 57,000."
   },
   {
    "text": "57,268",
    "answer": "Yes",
    "why": "In 57,268, underline the thousands digit and circle the hundreds digit: 2. That is 0 to 4. So the underlined number stays the same. 57,268 rounds to 57,000. Yes, it rounds to 57,000."
   },
   {
    "text": "57,512",
    "answer": "No",
    "why": "In 57,512, underline the thousands digit and circle the hundreds digit: 5. That is 5 to 9. So the underlined number goes up 1. 57,512 rounds to 58,000. No, it does not round to 57,000."
   }
  ],
  "explanation": "In 56,731, underline the thousands digit and circle the hundreds digit: 7. That is 5 to 9. So the underlined number goes up 1. 56,731 rounds to 57,000. Yes, it rounds to 57,000. In 57,268, underline the thousands digit and circle the hundreds digit: 2. That is 0 to 4. So the underlined number stays the same. 57,268 rounds to 57,000. Yes, it rounds to 57,000. In 57,512, underline the thousands digit and circle the hundreds digit: 5. That is 5 to 9. So the underlined number goes up 1. 57,512 rounds to 58,000. No, it does not round to 57,000."
 },
 {
  "id": "A07",
  "spot": 7,
  "type": "entry",
  "q": "Round 35,418 to the nearest thousand. Enter your answer in the response box.",
  "answer": "35,000",
  "accept": [
   "35000"
  ],
  "slips": {
   "35400": {
    "tag": "Rounded to the wrong place",
    "say": "35,400 is rounded to the nearest hundred. This asks for the nearest thousand: 35,000."
   },
   "36000": {
    "tag": "Made it go up 1 (it stays the same)",
    "say": "36,000 is not it. The circled number is 4. That is 0 to 4. So the underlined number stays the same: 5. 35,418 rounds to 35,000."
   },
   "40000": {
    "tag": "Rounded to the wrong place",
    "say": "40,000 is rounded to the nearest ten thousand. This asks for the nearest thousand: 35,000."
   }
  },
  "explanation": "Underline the thousands digit: 5. Circle the digit to its right: 4. 4 is 0 to 4. So the underlined number stays the same: 5. The digits after it become zeros. 35,418 rounds to 35,000.",
  "explain": {
   "work": [
    "35,000 … 35,418 … 36,000",
    "35,418 → 35,000"
   ]
  }
 },
 {
  "id": "A08",
  "spot": 8,
  "type": "grid",
  "q": "Select True or False for each comparison.",
  "cols": [
   "True",
   "False"
  ],
  "rows": [
   {
    "text": "453 < 3 + 50 + 400",
    "answer": "False",
    "why": "3 + 50 + 400 is 453. They are equal. Equal is not less. So this is false."
   },
   {
    "text": "27 tens + 40 ones = 3 hundreds + 1 ten",
    "answer": "True",
    "why": "27 tens + 40 ones is 310. 3 hundreds + 1 ten is 310. Both are 310. So this is true."
   },
   {
    "text": "70 + 4 + 200 > 2 hundreds + 4 tens + 7 ones",
    "answer": "True",
    "why": "70 + 4 + 200 is 274. 2 hundreds + 4 tens + 7 ones is 247. 274 is greater than 247. So this is true."
   }
  ],
  "explanation": "False: 3 + 50 + 400 is 453. They are equal. Equal is not less. So this is false. True: 27 tens + 40 ones is 310. 3 hundreds + 1 ten is 310. Both are 310. So this is true. True: 70 + 4 + 200 is 274. 2 hundreds + 4 tens + 7 ones is 247. 274 is greater than 247. So this is true."
 },
 {
  "id": "A09",
  "spot": 9,
  "type": "grid",
  "q": "When rounding to the nearest thousand, which numbers round to 74,000? Select Yes if the number rounds to 74,000. Select No if the number does not round to 74,000.",
  "cols": [
   "Yes",
   "No"
  ],
  "rows": [
   {
    "text": "74,306",
    "answer": "Yes",
    "why": "In 74,306, underline the thousands digit and circle the hundreds digit: 3. That is 0 to 4. So the underlined number stays the same. 74,306 rounds to 74,000. Yes, it rounds to 74,000."
   },
   {
    "text": "74,850",
    "answer": "No",
    "why": "In 74,850, underline the thousands digit and circle the hundreds digit: 8. That is 5 to 9. So the underlined number goes up 1. 74,850 rounds to 75,000. No, it does not round to 74,000."
   },
   {
    "text": "73,547",
    "answer": "Yes",
    "why": "In 73,547, underline the thousands digit and circle the hundreds digit: 5. That is 5 to 9. So the underlined number goes up 1. 73,547 rounds to 74,000. Yes, it rounds to 74,000."
   }
  ],
  "explanation": "In 74,306, underline the thousands digit and circle the hundreds digit: 3. That is 0 to 4. So the underlined number stays the same. 74,306 rounds to 74,000. Yes, it rounds to 74,000. In 74,850, underline the thousands digit and circle the hundreds digit: 8. That is 5 to 9. So the underlined number goes up 1. 74,850 rounds to 75,000. No, it does not round to 74,000. In 73,547, underline the thousands digit and circle the hundreds digit: 5. That is 5 to 9. So the underlined number goes up 1. 73,547 rounds to 74,000. Yes, it rounds to 74,000."
 },
 {
  "id": "A10",
  "spot": 10,
  "type": "entry",
  "symbol": true,
  "q": "Enter the symbol (<, >, or =) that makes this comparison true.\n40 + 7000 + 2 + 300 □ 6 thousands + 13 hundreds + 2 ones + 4 tens",
  "answer": "=",
  "accept": [
   "="
  ],
  "slips": {
   "<": {
    "tag": "Wrong direction",
    "say": "< is not right. 40 + 7000 + 2 + 300 is 7342. 6 thousands + 13 hundreds + 2 ones + 4 tens is 7342. 7342 is equal to 7342. So the symbol is =."
   },
   ">": {
    "tag": "Wrong direction",
    "say": "> is not right. 40 + 7000 + 2 + 300 is 7342. 6 thousands + 13 hundreds + 2 ones + 4 tens is 7342. 7342 is equal to 7342. So the symbol is =."
   }
  },
  "explanation": "40 + 7000 + 2 + 300 is 7342. 6 thousands + 13 hundreds + 2 ones + 4 tens is 7342. 7342 is equal to 7342. So the symbol is =."
 },
 {
  "id": "A11",
  "spot": 11,
  "q": "Select the statement that explains how the values of the numbers 470 and 4700 are different.",
  "choices": [
   "4700 is 1000 times as large as 470.",
   "4700 is 100 times as large as 470.",
   "4700 is 10 times as large as 470.",
   "4700 is 1 time as large as 470."
  ],
  "answer": "4700 is 10 times as large as 470.",
  "slips": {
   "4700 is 1000 times as large as 470.": {
    "tag": "Too large",
    "say": "1000 times 470 is 470,000, not 4700."
   },
   "4700 is 100 times as large as 470.": {
    "tag": "Too large",
    "say": "100 times 470 is 47,000, not 4700."
   },
   "4700 is 1 time as large as 470.": {
    "tag": "Too small",
    "say": "1 time as large is the same number. 4700 is not 470."
   }
  },
  "fixedOrder": true,
  "explanation": "Each digit moved one place to the left. Each place is 10 times the place to its right. 470 × 10 = 4700. So 4700 is 10 times as large as 470."
 },
 {
  "id": "A12",
  "spot": 12,
  "type": "entry",
  "q": "Round 246,903 to the nearest ten thousand. Enter your answer in the response box.",
  "answer": "250,000",
  "accept": [
   "250000"
  ],
  "slips": {
   "200000": {
    "tag": "Rounded to the wrong place",
    "say": "200,000 is rounded to the nearest hundred thousand. This asks for the nearest ten thousand: 250,000."
   },
   "240000": {
    "tag": "Kept it the same (it goes up 1)",
    "say": "240,000 is not it. The circled number is 6. That is 5 to 9. So the underlined number goes up 1. 246,903 rounds to 250,000."
   },
   "247000": {
    "tag": "Rounded to the wrong place",
    "say": "247,000 is rounded to the nearest thousand. This asks for the nearest ten thousand: 250,000."
   }
  },
  "explanation": "Underline the ten thousands digit: 4. Circle the digit to its right: 6. 6 is 5 to 9. So the underlined number goes up 1. The 4 becomes 5. The digits after it become zeros. 246,903 rounds to 250,000.",
  "explain": {
   "work": [
    "240,000 … 246,903 … 250,000",
    "246,903 → 250,000"
   ]
  }
 },
 {
  "id": "A13",
  "spot": 13,
  "q": "Priya rounded 4276 and got 4000. Mateo rounded 4276 and got 4280. Priya and Mateo are both correct.\n\nPriya claimed, \"No number rounds to the same answer at the nearest thousand and at the nearest ten.\"\n\nWhich number, when rounded, can be used to show that Priya's claim is **not** correct?",
  "choices": [
   "1427",
   "3650",
   "6318",
   "8002"
  ],
  "answer": "8002",
  "slips": {
   "1427": {
    "tag": "Agrees with the claim",
    "say": "1427 rounded to the nearest thousand is 1000. Rounded to the nearest ten, it is 1430. 1000 and 1430 are not the same, so this number agrees with the claim. It does not show the claim is wrong."
   },
   "3650": {
    "tag": "Agrees with the claim",
    "say": "3650 rounded to the nearest thousand is 4000. Rounded to the nearest ten, it is 3650. 4000 and 3650 are not the same, so this number agrees with the claim. It does not show the claim is wrong."
   },
   "6318": {
    "tag": "Agrees with the claim",
    "say": "6318 rounded to the nearest thousand is 6000. Rounded to the nearest ten, it is 6320. 6000 and 6320 are not the same, so this number agrees with the claim. It does not show the claim is wrong."
   }
  },
  "fixedOrder": true,
  "explanation": "8002 rounded to the nearest thousand is 8000. Rounded to the nearest ten, it is 8000. Both answers are 8000. They are the same. So 8002 shows the claim is not always true."
 }
];
