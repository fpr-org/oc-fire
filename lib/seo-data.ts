interface FAQEntry {
  question: string;
  answer: string;
}

interface SEOContent {
  title: string;
  description: string;
  h1: string;
  intro: string;
  howTo: {
    title: string;
    steps: string[];
    snippet: string;
  };
  examples: { label: string; value: string }[];
  faqs: FAQEntry[];
}

export const categorySEOData: Record<string, SEOContent> = {
  "data-storage": {
    title: "Data Unit Converter | MB to GB, KB to MB & More",
    description: "Convert bits, bytes, KB, MB, GB, TB instantly. Free online data storage converter with definitions and conversion charts.",
    h1: "Data Storage & Bandwidth Converter",
    intro: "In the digital age, understanding data sizes is crucial for everything from purchasing hard drives to managing cloud storage. Our data unit converter helps you seamlessly switch between bits, bytes, and multi-terabyte scales with precision.",
    howTo: {
      title: "How to Convert Data Units",
      steps: [
        "Select your starting unit (e.g., Megabytes).",
        "Enter the value you want to convert.",
        "Choose your target unit (e.g., Gigabytes).",
        "The result appears instantly using the base-10 (Decimal) or base-2 (Binary) standard."
      ],
      snippet: "To convert Megabytes (MB) to Gigabytes (GB), divide the value by 1,000 (standard decimal) or 1,024 (binary/Gibibytes)."
    },
    examples: [
      { label: "1,000 MB", value: "1 GB" },
      { label: "8 Bits", value: "1 Byte" },
      { label: "1,000 KB", value: "1 MB" },
      { label: "1,000 GB", value: "1 TB" }
    ],
    faqs: [
      { question: "What is the difference between MB and MiB?", answer: "MB (Megabyte) uses decimal base-10 (1,000 KB), while MiB (Mebibyte) uses binary base-2 (1,024 KiB). Modern operating systems often mix these terms." },
      { question: "How many bits are in a byte?", answer: "There are exactly 8 bits in 1 byte." }
    ]
  },
  "weight": {
    title: "Weight & Mass Converter | kg to lbs, grams to oz",
    description: "Convert kilograms to pounds, grams to ounces, and more. Precise weight converter with formulas and real-world examples.",
    h1: "Weight & Mass Converter",
    intro: "Whether you're cooking, shipping a package, or tracking your fitness, converting weights accurately is essential. This tool supports Metric and Imperial systems for all your mass conversion needs.",
    howTo: {
      title: "How to Convert Weight",
      steps: [
        "Enter the weight value.",
        "Select the 'From' unit (e.g., Kilograms).",
        "Select the 'To' unit (e.g., Pounds).",
        "The conversion is calculated using industry-standard factors."
      ],
      snippet: "To convert Kilograms (kg) to Pounds (lbs), multiply the weight by 2.20462."
    },
    examples: [
      { label: "1 kg", value: "2.20 lbs" },
      { label: "100 g", value: "3.52 oz" },
      { label: "1 lb", value: "16 oz" },
      { label: "1 Tonne", value: "1,000 kg" }
    ],
    faqs: [
      { question: "How many pounds in a kilogram?", answer: "There are approximately 2.20462 pounds in 1 kilogram." },
      { question: "What is the difference between mass and weight?", answer: "Mass is the amount of matter in an object, while weight is the force exerted by gravity on that mass. In everyday usage, they are often used interchangeably." }
    ]
  },
  "temperature": {
    title: "Temperature Converter | Celsius to Fahrenheit & Kelvin",
    description: "Convert Celsius to Fahrenheit, Fahrenheit to Kelvin and more. Accurate temperature conversion formulas and charts.",
    h1: "Temperature Converter",
    intro: "Temperature scales vary globally. While most countries use Celsius, the US uses Fahrenheit, and scientists prefer Kelvin. Our converter makes switching between these scales simple and error-free.",
    howTo: {
      title: "How to Convert Temperature",
      steps: [
        "Pick your input scale (e.g., Celsius).",
        "Input the temperature value.",
        "Choose the output scale (e.g., Fahrenheit).",
        "The formula is applied instantly to provide the result."
      ],
      snippet: "To convert Celsius (°C) to Fahrenheit (°F), multiply by 1.8 and add 32. Formula: (C × 9/5) + 32 = F."
    },
    examples: [
      { label: "0°C", value: "32°F (Freezing)" },
      { label: "100°C", value: "212°F (Boiling)" },
      { label: "37°C", value: "98.6°F (Body Temp)" },
      { label: "0 K", value: "-273.15°C (Absolute Zero)" }
    ],
    faqs: [
      { question: "At what temperature do Celsius and Fahrenheit meet?", answer: "Celsius and Fahrenheit are equal at -40 degrees (-40°C = -40°F)." },
      { question: "What is Absolute Zero?", answer: "Absolute Zero (0 Kelvin) is the lowest possible temperature where all molecular motion ceases." }
    ]
  },
  "area": {
    title: "Area Converter | Sq Meters to Sq Feet, Acres to Hectares",
    description: "Convert square meters to square feet, acres to hectares, and more. Free online area calculator for real estate and construction.",
    h1: "Area & Land Converter",
    intro: "Measuring floor space, garden area, or land plots requires precise conversions between metric and imperial units. This tool supports everything from square millimeters to square kilometers and acres.",
    howTo: {
      title: "How to Convert Area",
      steps: [
        "Enter the area value.",
        "Select the source unit (e.g., Square Meters).",
        "Select the target unit (e.g., Square Feet).",
        "The calculation involves squaring the linear conversion factor."
      ],
      snippet: "To convert Square Meters to Square Feet, multiply the value by 10.7639."
    },
    examples: [
      { label: "1 Sq Meter", value: "10.76 Sq Feet" },
      { label: "1 Acre", value: "43,560 Sq Feet" },
      { label: "1 Hectare", value: "2.47 Acres" },
      { label: "1 Sq Km", value: "0.386 Sq Miles" }
    ],
    faqs: [
      { question: "How many square feet are in an acre?", answer: "There are 43,560 square feet in one acre." },
      { question: "Is a hectare larger than an acre?", answer: "Yes, a hectare (10,000 m²) is approximately 2.47 acres." }
    ]
  },
  "pressure": {
    title: "Pressure Converter | Pascal to PSI, Bar to atm",
    description: "Convert pressure units including Pascal, PSI, Bar, and Atmosphere. Professional pressure converter for engineering and scuba diving.",
    h1: "Pressure Converter",
    intro: "Pressure measurement is vital in fields ranging from weather forecasting to automotive engineering. This tool provides instant conversions between standard metric and imperial pressure units.",
    howTo: {
      title: "How to Convert Pressure",
      steps: [
        "Pick your input unit (e.g., PSI).",
        "Input the pressure value.",
        "Choose the output unit (e.g., Bar).",
        "The conversion factor is applied based on standard atmospheric definitions."
      ],
      snippet: "To convert PSI to Bar, multiply by 0.0689476."
    },
    examples: [
      { label: "1 atm", value: "101,325 Pa" },
      { label: "1 Bar", value: "14.50 PSI" },
      { label: "100 kPa", value: "1 Bar" },
      { label: "32 PSI", value: "2.2 Bar (Tire Pressure)" }
    ],
    faqs: [
      { question: "What is standard atmospheric pressure?", answer: "Standard atmospheric pressure is defined as 101,325 Pascals or 14.696 PSI." },
      { question: "Is 1 Bar equal to 1 Atmosphere?", answer: "They are very close. 1 Bar = 0.9869 atm." }
    ]
  },
  "time": {
    title: "Time Converter | Seconds to Minutes, Hours to Days",
    description: "Convert time units from seconds to millennia. Accurate time conversion tool for planning and science.",
    h1: "Time Converter",
    intro: "Time is our most valuable resource. Whether you're calculating project deadlines or scientific intervals, our time converter ensures your calculations are precise across all units of duration.",
    howTo: {
      title: "How to Convert Time",
      steps: [
        "Enter the amount of time.",
        "Select the source unit (e.g., Hours).",
        "Select the destination unit (e.g., Minutes).",
        "The tool multiplies or divides by standard time constants (60, 24, etc.)."
      ],
      snippet: "To convert hours to minutes, multiply by 60."
    },
    examples: [
      { label: "1 Hour", value: "3,600 Seconds" },
      { label: "24 Hours", value: "1,440 Minutes" },
      { label: "7 Days", value: "168 Hours" },
      { label: "1 Year", value: "525,600 Minutes" }
    ],
    faqs: [
      { question: "How many seconds are in a day?", answer: "There are exactly 86,400 seconds in a 24-hour day." },
      { question: "What is a leap second?", answer: "A leap second is a one-second adjustment occasionally applied to Coordinated Universal Time (UTC) to keep its time of day close to the mean solar time." }
    ]
  },
  "energy": {
    title: "Energy Converter | Joules to Calories, kWh to BTU",
    description: "Convert energy units including Joules, Calories, Kilowatt-hours, and BTU. Professional energy calculator for nutrition and physics.",
    h1: "Energy Converter",
    intro: "From the calories in your food to the kilowatt-hours on your electric bill, energy measurement takes many forms. Our converter bridges the gap between thermal, electrical, and mechanical energy units.",
    howTo: {
      title: "How to Convert Energy",
      steps: [
        "Pick your starting energy unit.",
        "Enter the value.",
        "Select the target unit (e.g., Joules).",
        "The result is calculated using thermodynamic constants."
      ],
      snippet: "To convert Calories (kcal) to Joules, multiply by 4,184."
    },
    examples: [
      { label: "1 Calorie (kcal)", value: "4,184 Joules" },
      { label: "1 kWh", value: "3.6 Million Joules" },
      { label: "1 BTU", value: "1,055 Joules" },
      { label: "1 eV", value: "1.6 x 10^-19 Joules" }
    ],
    faqs: [
      { question: "What is the difference between small and large calories?", answer: "A 'small calorie' is the amount of energy to heat 1g of water. A 'large calorie' (kcal) used in nutrition is 1,000 small calories." },
      { question: "How many BTU in a kWh?", answer: "There are approximately 3,412.14 BTU in 1 Kilowatt-hour." }
    ]
  },
  "length": {
    title: "Length Converter | cm to inches, meters to feet",
    description: "Convert length and distance units including centimeters, inches, meters, feet, and miles. Accurate tool for construction and travel.",
    h1: "Length & Distance Converter",
    intro: "From millimeters to miles, our length converter handles every scale. Whether you're a DIY enthusiast measuring a room or a traveler calculating distance, we provide precise conversions between Metric and Imperial systems.",
    howTo: {
      title: "How to Convert Length",
      steps: [
        "Pick your input unit (e.g., Inches).",
        "Enter the numeric value.",
        "Choose your output unit (e.g., Centimeters).",
        "The conversion is calculated using exact international standards."
      ],
      snippet: "To convert inches to centimeters, multiply by 2.54 exactly."
    },
    examples: [
      { label: "1 Inch", value: "2.54 cm" },
      { label: "1 Foot", value: "30.48 cm" },
      { label: "1 Meter", value: "3.28 Feet" },
      { label: "1 Mile", value: "1.61 Kilometers" }
    ],
    faqs: [
      { question: "How many inches in a foot?", answer: "There are exactly 12 inches in 1 foot." },
      { question: "Is a meter longer than a yard?", answer: "Yes, 1 meter is approximately 1.094 yards." }
    ]
  },
  "volume": {
    title: "Volume Converter | Gallons to Liters, Ounces to Cups",
    description: "Convert liquid and solid volume units. Accurate converter for gallons, liters, milliliters, and fluid ounces.",
    h1: "Volume & Capacity Converter",
    intro: "Cooking, science, and engineering all rely on accurate volume measurements. Our tool helps you switch between US Liquid, Imperial, and Metric units with ease.",
    howTo: {
      title: "How to Convert Volume",
      steps: [
        "Select your starting volume unit.",
        "Input the amount.",
        "Select your target unit (e.g., Liters).",
        "The result reflects the specific volume definition selected."
      ],
      snippet: "To convert US Gallons to Liters, multiply by 3.785."
    },
    examples: [
      { label: "1 Gallon (US)", value: "3.785 Liters" },
      { label: "1 Cup (US)", value: "240 Milliliters" },
      { label: "1 Fluid Ounce", value: "29.57 Milliliters" },
      { label: "1 Liter", value: "4.23 Cups" }
    ],
    faqs: [
      { question: "Are US and UK gallons the same?", answer: "No, a UK (Imperial) gallon is about 20% larger than a US gallon." },
      { question: "How many cups in a quart?", answer: "There are 4 US cups in 1 US quart." }
    ]
  },
  "speed": {
    title: "Speed Converter | mph to km/h, knots to m/s",
    description: "Convert speed units including miles per hour, kilometers per hour, and knots. Accurate tool for transport and physics.",
    h1: "Speed & Velocity Converter",
    intro: "Whether you're curious about a car's top speed in another country or calculating a flight track in knots, our speed converter provides instant parity across globally used units.",
    howTo: {
      title: "How to Convert Speed",
      steps: [
        "Choose the unit of speed you have.",
        "Enter the speed value.",
        "Choose the unit you want to convert to.",
        "The velocity is adjusted using standard rate calculations."
      ],
      snippet: "To convert MPH to KM/H, multiply the speed by 1.609."
    },
    examples: [
      { label: "60 MPH", value: "96.56 KM/H" },
      { label: "100 KM/H", value: "62.14 MPH" },
      { label: "1 Knot", value: "1.15 MPH" },
      { label: "1 m/s", value: "3.6 KM/H" }
    ],
    faqs: [
      { question: "What is a Knot?", answer: "A knot is a unit of speed equal to one nautical mile per hour (exactly 1.852 km/h)." },
      { question: "How fast is the speed of sound?", answer: "At sea level and 20°C, the speed of sound is about 343 m/s (767 mph)." }
    ]
  },
  "math": {
    title: "Advaced Mathematical Converter | Binary, Hex, Decimal",
    description: "Convert between Decimal, Binary, Hexadecimal, and Octal numbering systems. Fast and accurate base converter for computer science.",
    h1: "Mathematical Base Converter",
    intro: "Number systems are the foundation of computing. Whether you are a programmer working with memory addresses or a student learning binary, our converter makes base switching intuitive.",
    howTo: {
      title: "How to Convert Number Bases",
      steps: [
        "Select your input base (e.g., Decimal).",
        "Enter the value.",
        "Select the target base (e.g., Binary).",
        "The conversion is calculated using positional notation algorithms."
      ],
      snippet: "To convert Decimal to Binary, repeatedly divide by 2 and record the remainders in reverse order."
    },
    examples: [
      { label: "10 (Dec)", value: "1010 (Bin)" },
      { label: "255 (Dec)", value: "FF (Hex)" },
      { label: "64 (Dec)", value: "100 (Oct)" },
      { label: "1111 (Bin)", value: "15 (Dec)" }
    ],
    faqs: [
      { question: "Why is Hexadecimal used in computing?", answer: "Hexadecimal is used because it provides a human-friendly representation of binary-coded values. One hex digit represents exactly four bits (a nibble)." },
      { question: "How many bits are in a byte?", answer: "There are 8 bits in a byte, which can represent decimal values from 0 to 255." }
    ]
  },
  "percentage": {
    title: "Percentage Calculator | Find Percent Increase & Decrease",
    description: "Free online percentage calculator. Calculate percentages of values, percent changes, and differences between two numbers.",
    h1: "Percentage Calculator",
    intro: "From calculating tips to analyzing financial growth, percentages are everywhere. Our tool helps you find values, increases, decreases, and fractions expressed as percentages quickly.",
    howTo: {
      title: "How to Calculate Percentages",
      steps: [
        "Select the type of calculation (Value, Increase, or Decrease).",
        "Enter the initial amount and the percentage or final amount.",
        "The result is displayed instantly with the relevant formula shown.",
        "Copy the result for your documents or reports."
      ],
      snippet: "To find X% of Y, the formula is: (X / 100) * Y."
    },
    examples: [
      { label: "15% of $80", value: "$12.00" },
      { label: "20% Increase on 100", value: "120" },
      { label: "Fraction 1/4", value: "25%" },
      { label: "Growth from 50 to 75", value: "50% Increase" }
    ],
    faqs: [
      { question: "How do I calculate a percent increase?", answer: "Subtract the original value from the new value, divide by the original value, and multiply by 100." },
      { question: "What is percentage point vs percent?", answer: "A percentage point is the simple numerical difference between two percentages, while percent refers to the relative change." }
    ]
  },
  "scientific": {
    title: "Online Scientific Calculator | Advanced Math Functions",
    description: "Free scientific calculator with trigonometry, logarithms, and exponential functions. High-precision tool for students and scientists.",
    h1: "Scientific Calculator",
    intro: "Complex problems require powerful tools. Our online scientific calculator provides all the functions of a physical device, including sin, cos, tan, log, and roots, right in your browser.",
    howTo: {
      title: "How to Use the Scientific Calculator",
      steps: [
        "Enter your numbers using the keypad or your keyboard.",
        "Apply functions like square root, power, or trigonometry.",
        "Use parentheses for complex order of operations.",
        "Check the result in real-time as you type."
      ],
      snippet: "Use the 'Deg' or 'Rad' mode to switch between degree and radian measurements for trigonometric functions."
    },
    examples: [
      { label: "sin(30°)", value: "0.5" },
      { label: "log(100)", value: "2" },
      { label: "√(144)", value: "12" },
      { label: "2^10", value: "1024" }
    ],
    faqs: [
      { question: "What is the order of operations?", answer: "The calculator follows PEMDAS/BODMAS: Parentheses, Exponents, Multiplication/Division, and Addition/Subtraction." },
      { question: "Can I use radians for trigonometry?", answer: "Yes, you can toggle between Radians (Rad) and Degrees (Deg) in the calculator settings." }
    ]
  },
  "geometry": {
    title: "Geometry Calculator | Area & Volume Solver",
    description: "Calculate area, perimeter, and volume for 2D and 3D shapes. Includes circle, triangle, sphere, and cylinder formulas.",
    h1: "Geometry Calculator",
    intro: "Visualize and solve geometric problems instantly. Whether you are calculating the area of a circle or the volume of a sphere, our tool provides precise results and the formulas used.",
    howTo: {
      title: "How to Solve Geometry Problems",
      steps: [
        "Select the shape you want to calculate (e.g., Circle).",
        "Choose the property to find (Area, Perimeter, Volume).",
        "Enter the required dimensions (e.g., Radius).",
        "The result and the step-by-step formula are displayed."
      ],
      snippet: "Area of a Circle formula: π * r². Volume of a Sphere: (4/3) * π * r³."
    },
    examples: [
      { label: "Circle r=5 Area", value: "78.54" },
      { label: "Triangle b=10, h=5", value: "25 (Area)" },
      { label: "Sphere r=3 Volume", value: "113.10" },
      { label: "Square s=4 Perimeter", value: "16" }
    ],
    faqs: [
      { question: "What is Pi (π)?", answer: "Pi is a mathematical constant approximately equal to 3.14159, representing the ratio of a circle's circumference to its diameter." },
      { question: "How do you calculate mortgage surface area?", answer: "Surface area is found by summing the areas of all faces of a 3D object." }
    ]
  },
  "health": {
    title: "Calorie Deficit Calculator | Weight Loss & TDEE Goal",
    description: "Calculate your daily calorie deficit for weight loss. Includes TDEE and BMR calculations based on your activity level.",
    h1: "Calorie Deficit Calculator",
    intro: "Weight management is fundamentally about energy balance. Our calorie deficit calculator helps you determine how many calories you need to consume to lose weight safely and consistently.",
    howTo: {
      title: "How to Use the Calorie Calculator",
      steps: [
        "Enter your gender, age, weight, and height.",
        "Select your activity level from sedentary to highly active.",
        "The tool calculates your TDEE (Total Daily Energy Expenditure).",
        "Subtract 500 calories for a standard weight loss goal of 1lb per week."
      ],
      snippet: "Formula: TDEE - Goal Deficit = Daily Calorie Target."
    },
    examples: [
      { label: "Sedentary Male, 200lbs", value: "2200 TDEE" },
      { label: "Active Female, 150lbs", value: "2100 TDEE" },
      { label: "Weight Loss Deficit", value: "500 kcal/day" },
      { label: "Extreme Weight Loss", value: "750 kcal/day" }
    ],
    faqs: [
      { question: "What is TDEE?", answer: "Total Daily Energy Expenditure: the total number of calories you burn in a day including exercise." },
      { question: "Is a 500 calorie deficit safe?", answer: "Yes, for most adults, a 500-calorie daily deficit is considered a sustainable and safe way to lose weight." }
    ]
  },
  "finance": {
    title: "Loan & Mortgage Calculator | Simple and Compound Interest",
    description: "Compare loans, calculate monthly mortgage payments, and estimate interest earnings with our financial tool.",
    h1: "Financial Calculator Suite",
    intro: "Empower your financial decisions. Whether you are buying a home or planning your savings, our calculators provide clarity on interest rates, amortizations, and future values.",
    howTo: {
      title: "How to Calculate Loan Payments",
      steps: [
        "Enter the principal amount (loan total).",
        "Input the annual interest rate.",
        "Select the loan term in years or months.",
        "Review your monthly payment and total interest paid."
      ],
      snippet: "PMT = P * [r(1+r)^n] / [(1+r)^n – 1]"
    },
    examples: [
      { label: "$10,000 Loan @ 5% for 3yrs", value: "$299/mo" },
      { label: "$300,000 Mortgage @ 4%", value: "$1,432/mo" },
      { label: "$5,000 Savings @ 2%", value: "$100/yr (Simple)" },
      { label: "Compound Growth", value: "Exponential" }
    ],
    faqs: [
      { question: "What is APR?", answer: "Annual Percentage Rate: the total cost of borrowing expressed as a yearly percentage including fees." },
      { question: "Why does compound interest matter?", answer: "Compound interest is interest on interest, leading to much faster growth over long periods." }
    ]
  },
  "tax": {
    title: "Sales Tax & VAT Calculator | Profit Margin Solver",
    description: "Calculate sales tax, VAT, and business profit margins. Perfect for retail pricing and personal budgeting.",
    h1: "Sales & Retail Calculator",
    intro: "Accurate pricing and tax calculations are vital for business and shopping. Our tool quickly handles tax additions, subtractions, and calculates the margin on your products.",
    howTo: {
      title: "How to Calculate Sales Tax",
      steps: [
        "Enter the net price of the item.",
        "Input the tax rate (%).",
        "The tool displays the tax amount and total gross price.",
        "Use the reverse function to find original price from gross."
      ],
      snippet: "Total = Price * (1 + Tax Rate)."
    },
    examples: [
      { label: "$50 Item with 8% Tax", value: "$54.00" },
      { label: "20% VAT on £100", value: "£120.00" },
      { label: "30% Margin on $10 Cost", value: "$14.29 Price" },
      { label: "$20 Off 25% Discount", value: "$15.00" }
    ],
    faqs: [
      { question: "What is the difference between Margin and Markup?", answer: "Margin is profit relative to the selling price, while markup is the amount added to the cost price." },
      { question: "How do I calculate VAT back?", answer: "Divide the gross amount by (1 + tax rate) to find the original net price." }
    ]
  }
};
