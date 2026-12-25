/* English explanations and FAQs for the math calculator pages. */

export default {
  "scientific-calculator": {
    html: `<h2>What this scientific calculator does</h2>
<p>This calculator reads a math expression the way you would write it on paper and returns one number. It accepts the four basic operations, parentheses, powers with the ^ symbol, and the functions sin, cos, tan, asin, acos, atan, sqrt, log (base 10), ln (natural log), exp, abs, floor, ceil and round. The constants pi and e are built in, and π and % are accepted as shortcuts.</p>
<h2>Degrees or radians</h2>
<p>Trigonometric functions need to know which angle unit you mean. Set the Angles menu to Degrees to compute sin(30) = 0.5, or to Radians to compute the angle in radians instead. Getting this setting wrong is the most common source of a surprising result, so check it before trusting an odd sine or cosine.</p>
<h2>A worked example</h2>
<p>The default expression is sqrt(16) + 2^3 * sin(30). With degrees selected, sqrt(16) is 4, 2^3 is 8 and sin(30) is 0.5, so the result is 4 + 8 × 0.5 = 8. The calculator follows normal order of operations, so powers and functions run before multiplication, and multiplication before addition. Use brackets whenever you want to change that order.</p>
<h2>Practical tips</h2>
<ul>
<li>Enter one complete expression rather than several steps, and add brackets where the grouping matters.</li>
<li>If the calculator shows an error instead of a number, check for a missing bracket, a doubled operator or a function name it does not know.</li>
<li>Results are rounded to about twelve significant digits, which is plenty for homework and everyday work. For statistics, the <a href="standard-deviation-calculator.html">standard deviation calculator</a> saves you from retyping a long list; for quick arithmetic, try the <a href="fraction-calculator.html">fraction calculator</a>.</li>
</ul>`,
    faq: [
      ["Does the scientific calculator use degrees or radians?", "You choose. The Angles field switches every trigonometric function between degrees and radians. The default is degrees, so sin(30) returns 0.5 until you change it."],
      ["Can it solve equations?", "No. It evaluates one expression at a time and returns a number. For example, it computes 2^3 or sqrt(16) + 5, but it does not rearrange an equation to isolate an unknown."],
      ["What is the difference between log and ln?", "log is the base-10 logarithm, so log(100) is 2. ln is the natural logarithm with base e, so ln(e) is 1. Both are available directly in the expression field."],
      ["Why did my expression return an error?", "Most errors come from an unmatched bracket, a misspelled function name, or a character the parser does not recognize. Check the brackets first, then confirm the function names are spelled as listed on the page."]
    ]
  },

  "fraction-calculator": {
    html: `<h2>Adding, subtracting and simplifying fractions</h2>
<p>This tool takes two fractions, applies the operation you pick, and shows the answer in its simplest form. Enter the first numerator and denominator, choose add, subtract, multiply or divide, then enter the second fraction. The calculator also shows the answer as a mixed number and as a decimal.</p>
<h2>How the arithmetic works</h2>
<p>To add or subtract, the tool converts both fractions to a common denominator, combines the numerators, and then divides both parts by their greatest common divisor. For multiplication it multiplies numerators and denominators directly. For division it multiplies the first fraction by the flipped second fraction. In every case the result is reduced, and the denominator is kept positive.</p>
<h2>A worked example</h2>
<p>Take 1/2 + 1/3, the default values. The common denominator is 6, so 1/2 becomes 3/6 and 1/3 becomes 2/6. Adding gives 5/6, which cannot be reduced further. As a decimal that is about 0.8333. If you instead divide 1/2 by 1/3, the calculator multiplies 1/2 by 3/1 and returns 3/2, or 1 1/2.</p>
<h2>When to use it</h2>
<p>Fractions come up in cooking, woodworking, measurements and homework, and a reduced answer is easier to compare with a ruler or a measuring cup. Two inputs are protected: a denominator of zero is rejected, and dividing by a fraction with a numerator of zero returns a clear message instead of an error. To turn a fraction into a percentage, use the <a href="percentage-calculator.html">percentage calculator</a>; for mixed sums with powers and brackets, use the <a href="scientific-calculator.html">scientific calculator</a>.</p>`,
    faq: [
      ["Does the fraction calculator reduce the answer?", "Yes. Every result is divided by the greatest common divisor of the numerator and denominator, so 2/4 becomes 1/2 and 6/4 becomes 3/2. The mixed-number row shows the whole part separately."],
      ["How do I enter a negative fraction?", "Put the minus sign on the numerator, for example -1 over 2. The calculator keeps the denominator positive and moves any sign to the top, so the reduced answer is displayed clearly."],
      ["Why can the denominator not be zero?", "A fraction with a zero denominator is undefined, because no number multiplied by zero gives a non-zero numerator. The page shows a warning instead of a number when either denominator is zero."],
      ["Can it handle mixed numbers?", "Enter each mixed number as an improper fraction first, such as 7/4 for 1 3/4. The result is then shown back as a mixed number, which is easier to read."]
    ]
  },

  "percentage-calculator": {
    html: `<h2>Three percentage questions in one tool</h2>
<p>Percentages show up in discounts, tips, grades and pay rises, and most of them are one of three questions. Pick the question from the dropdown, enter X and Y, and the calculator gives the answer. The options are: what is X percent of Y, X is what percent of Y, and the percentage change from X to Y.</p>
<h2>The formulas</h2>
<ul>
<li><strong>X percent of Y:</strong> divide X by 100, then multiply by Y.</li>
<li><strong>X is what percent of Y:</strong> divide X by Y, then multiply by 100.</li>
<li><strong>Change from X to Y:</strong> subtract X from Y, divide by the absolute value of X, then multiply by 100. A positive result is an increase and a negative result is a decrease.</li>
</ul>
<h2>Worked examples</h2>
<p>With the defaults X = 20 and Y = 150: 20 percent of 150 is 30. 20 is 13.33 percent of 150. A change from 20 to 150 is an increase of 650 percent. A more everyday case: a $80 jacket reduced by 25 percent costs $60, and a pay rise from $50,000 to $55,000 is a 10 percent increase.</p>
<h2>Watch the base</h2>
<p>Percentage change always uses the starting value as the base, so a 20 percent fall followed by a 20 percent rise does not return you to where you began. A decrease from 100 to 80 is 20 percent, but the rise from 80 back to 100 is 25 percent. The calculator rejects a zero divisor for the second and third questions. For turning the result into a fraction, see the <a href="fraction-calculator.html">fraction calculator</a>; for weighted course grades, use the <a href="grade-calculator.html">grade calculator</a>.</p>`,
    faq: [
      ["How do I calculate a percentage increase?", "Choose the change option, enter the old value as X and the new value as Y. The calculator subtracts X from Y, divides by the size of X and multiplies by 100. A rise from 50 to 60 shows +20 percent."],
      ["Why is a 20 percent discount then a 20 percent increase not back to the start?", "Each percentage uses a different base. The discount applies to the higher price and the increase applies to the lower one, so the two amounts are not equal."],
      ["What does the second option mean?", "It answers questions such as 30 out of 150 is what percent. Enter 30 as X and 150 as Y, and the calculator divides 30 by 150 to return 20 percent."],
      ["Can the change be negative?", "Yes. If Y is smaller than X the result is shown with a minus sign, which means a decrease. The Difference row shows the raw amount of the change."]
    ]
  },

  "triangle-calculator": {
    html: `<h2>Find area and angles from three sides</h2>
<p>Enter the lengths of all three sides and this calculator works out the rest of the triangle. It returns the area, the perimeter, all three angles and the triangle type, such as right or obtuse and scalene or isosceles. This is useful for checking a homework answer, sizing a plot or verifying a cut list.</p>
<h2>How it is calculated</h2>
<p>The area uses Heron's formula. The calculator first finds the semi-perimeter s, which is half of a + b + c, then takes the square root of s × (s − a) × (s − b) × (s − c). Each angle comes from the law of cosines: for angle A opposite side a, the cosine is (b² + c² − a²) divided by 2bc. The type is checked by comparing the squares of the sorted sides: equal sums mean right, a larger sum means acute, and a smaller sum means obtuse.</p>
<h2>A worked example</h2>
<p>With sides 3, 4 and 5, the perimeter is 12 and the semi-perimeter is 6. Heron's formula gives the square root of 6 × 3 × 2 × 1, which is 6 square units. The angle opposite the 5 side is 90 degrees, the other two are about 53.13 and 36.87 degrees, so the result is a right, scalene triangle.</p>
<h2>When the sides do not fit</h2>
<p>A triangle needs the sum of any two sides to exceed the third. If the numbers fail that test, the calculator reports that they cannot form a triangle rather than inventing a shape. For three-dimensional solids such as boxes and cylinders, use the <a href="volume-calculator.html">volume calculator</a>; for roots and trigonometry in one expression, try the <a href="scientific-calculator.html">scientific calculator</a>.</p>`,
    faq: [
      ["Can I enter any three side lengths?", "Only if they can form a triangle. Each pair of sides must add up to more than the third side. The tool tells you when the numbers do not meet that rule."],
      ["What does obtuse mean here?", "An obtuse triangle has one angle larger than 90 degrees. The calculator finds it by comparing the squares of the sides, and reports whether the shape is right, acute or obtuse."],
      ["Does it work for equilateral triangles?", "Yes. Enter the same value three times, for example 5, 5 and 5. The area and perimeter are calculated and the type is shown as equilateral and acute."],
      ["Which side is angle A opposite to?", "Angle A is opposite side a, angle B is opposite side b, and angle C is opposite side c. That is why the angle matching the longest side is the largest."]
    ]
  },

  "volume-calculator": {
    html: `<h2>Volume and surface area of common shapes</h2>
<p>This calculator handles five common shapes: cube, box, sphere, cylinder and cone. Pick the shape, then enter the dimensions it needs. The page shows the volume first and the surface area below it, both in the same units you typed.</p>
<h2>Which dimensions to enter</h2>
<ul>
<li><strong>Cube:</strong> use Dimension 1 as the edge length.</li>
<li><strong>Box:</strong> use all three fields for length, width and height.</li>
<li><strong>Sphere:</strong> use Dimension 1 as the radius.</li>
<li><strong>Cylinder and cone:</strong> use Dimension 1 as the radius and Dimension 2 as the height.</li>
</ul>
<h2>The formulas</h2>
<p>A cube is the edge cubed, with surface area six times the edge squared. A box is length × width × height. A sphere is four-thirds π × r³. A cylinder is π × r² × height, and a cone is one-third of that. Surface area is the total area of the outside faces, which matters when you need to paint, wrap or coat the object.</p>
<h2>A worked example</h2>
<p>The default is a box with dimensions 3, 4 and 5. Its volume is 3 × 4 × 5 = 60 cubic units. Its surface area is 2 × (3×4 + 4×5 + 3×5) = 94 square units. If you switch to a cylinder with radius 3 and height 4, the volume becomes about 113.1 cubic units.</p>
<p>The tool does not convert units, so keep all dimensions in the same unit. For a poured slab, the <a href="concrete-calculator.html">concrete calculator</a> turns volume into bags; for general arithmetic, use the <a href="scientific-calculator.html">scientific calculator</a>.</p>`,
    faq: [
      ["What is the difference between volume and surface area?", "Volume is the amount of space inside a shape, measured in cubic units. Surface area is the total area of the outside, measured in square units. The calculator reports both."],
      ["Does it convert feet to metres?", "No. Enter every dimension in the same unit, such as feet or centimetres, and the results use that unit. The calculator only does the geometry."],
      ["How do I get the volume of a cone?", "Choose Cone, enter the base radius as Dimension 1 and the height as Dimension 2. The result is one-third of a cylinder with the same radius and height."],
      ["Can I use it for a sphere's surface area?", "Yes. Choose Sphere and enter the radius as Dimension 1. The volume uses four-thirds π r³ and the surface area uses 4 π r²."]
    ]
  },

  "standard-deviation-calculator": {
    html: `<h2>Measure how spread out your numbers are</h2>
<p>Standard deviation is a single number that says how far a set of values typically sits from their average. Paste or type your numbers separated by commas, spaces or semicolons, and the calculator returns both the sample and population versions, along with the count, sum, mean and variance.</p>
<h2>Sample or population?</h2>
<p>Use the sample standard deviation when your numbers are a sample taken from something larger, such as 20 test scores from a whole school. It divides by n − 1, which corrects for the fact that you are estimating from part of the group. Use the population version when you have every value in the group, such as the scores of all six students in one class; it divides by n. The page shows both so you can pick the one your task requires.</p>
<h2>A worked example</h2>
<p>The default list is 10, 12, 23, 23, 16, 23, 21 and 16. There are 8 values, the sum is 144 and the mean is 18. The squared distances from the mean add up to 192. Dividing by 7 gives a sample variance of about 27.43 and a sample standard deviation of about 5.24. Dividing by 8 gives a population variance of 24 and a population standard deviation of about 4.90.</p>
<h2>Reading the result</h2>
<p>A small standard deviation means the values cluster tightly around the mean; a large one means they are spread out. If your data is skewed by a few very large or small values, the median and range may describe it better. You need at least two numbers. For step-by-step expressions, use the <a href="scientific-calculator.html">scientific calculator</a>; to compare a value against a total, try the <a href="percentage-calculator.html">percentage calculator</a>.</p>`,
    faq: [
      ["What is the difference between sample and population standard deviation?", "The sample version divides the squared deviations by n − 1 and is used when your data is a sample of a larger group. The population version divides by n and is used when you have every value."],
      ["Can I enter numbers separated by spaces?", "Yes. Commas, spaces and semicolons all work as separators. Anything that is not a valid number is ignored, so pasting a column from a spreadsheet usually works."],
      ["Why does it say I need at least two numbers?", "Standard deviation measures spread around the mean, and a single value has no spread. With fewer than two valid numbers the calculator shows a message instead of a result."],
      ["What does a standard deviation of zero mean?", "It means every value in the list is identical, so none of them differ from the mean. The variance is also zero in that case."]
    ]
  },

  "random-number-generator": {
    html: `<h2>Pick random numbers in any range</h2>
<p>This tool generates random numbers between a lowest and a highest value. Set the range, choose how many numbers you want and decide whether the results should be whole numbers, then press Calculate for a fresh set. It is handy for drawing raffle winners, picking teams, choosing practice questions or simulating a simple game.</p>
<h2>How the numbers are made</h2>
<p>The generator asks your browser for cryptographically secure random values and maps them into the range you set. For whole numbers, it uses the inclusive bounds, so a lowest of 1 and a highest of 100 can both appear. For decimals, it returns values with up to four decimal places between the bounds. Each press starts from fresh random bits, so results are not predictable and are independent of earlier draws.</p>
<h2>Defaults and limits</h2>
<p>The default run picks 5 whole numbers between 1 and 100. You can request up to 100 numbers at once, and the count is rounded to a whole number and kept between 1 and 100. If the highest value is lower than the lowest, the calculator shows an error rather than returning an empty or reversed range.</p>
<h2>Good to know</h2>
<p>Numbers are not checked for repeats, so the same value can appear twice in one list. If you need distinct winners, generate extra numbers or draw one at a time and cross off the ones already used. The randomness is local to your browser and nothing is sent to a server. For the probability behind a draw, the <a href="percentage-calculator.html">percentage calculator</a> helps turn odds into percents; for weighted grades or scores, use the <a href="grade-calculator.html">grade calculator</a>.</p>`,
    faq: [
      ["Are the random numbers truly random?", "They come from your browser's secure random generator, which is designed for unpredictability. For casual draws, games and raffles that is more than enough randomness."],
      ["Can the same number appear twice?", "Yes. Each pick is independent, so repetition is possible. If you need unique numbers, draw one at a time and skip any value you have already selected."],
      ["What is the largest range I can use?", "The range can span any two numbers as long as the highest is not below the lowest. The number of results per run is limited to between 1 and 100."],
      ["How do I get decimal results?", "Set Whole numbers only to No. The generator then returns values within the bounds, rounded to a maximum of four decimal places."]
    ]
  }
};
