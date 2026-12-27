/* English explanations and FAQs for the "Other" calculator pages. */

export default {
  "age-calculator": {
    html: `<h2>How age is counted</h2>
<p>The age calculator finds the exact time between a date of birth and a second date, which defaults to today. It subtracts calendar years, then months, then days, borrowing from the next larger unit whenever a part would go negative. That is why the result is more precise than dividing total days by 365: leap years and months of different lengths are handled the way a calendar handles them.</p>
<h2>What the results show</h2>
<p>The main answer is given as years, months and days. Below it you also get the total number of days lived, the total number of completed months, and the countdown to the next birthday with the weekday it falls on. The calculation uses your device's local date, so someone in a different time zone may see a one-day difference.</p>
<h3>A worked example</h3>
<p>For a birth date of June 15, 1990, checked on June 15, 2026, the calculator reports 36 years, 0 months and 0 days. Checked on July 1, 2026, it reports 36 years and 16 days, because the month has rolled over and sixteen days have passed since the birthday.</p>
<h2>Practical uses</h2>
<p>People use an age calculator to confirm eligibility for school, benefits, insurance or a passport application, and to fill in forms that ask for age on a specific date rather than today. If you need a future date, such as a retirement age or a visa deadline, change the "Age on" field. To count down to an event in days instead, try the <a href="date-calculator.html">date calculator</a>.</p>`,
    faq: [
      ["Does the age calculator account for leap years?", "Yes. It compares calendar dates rather than dividing total days by 365, so February 29 and leap years are handled correctly and the years, months and days add up."],
      ["Why does my age differ from another device?", "The calculator reads the current date from your device in your local time zone. A device set to a different day may show a difference of one day."],
      ["Can I calculate age on a past or future date?", "Yes. Change the 'Age on' field to any date after the birth date to see how old someone was or will be on that day."],
      ["How is total months different from years and months?", "Total months counts every completed month as one unit, so 36 years and 2 months shows as 434 total months. It is useful for forms that ask for age in months."]
    ]
  },

  "date-calculator": {
    html: `<h2>Adding and subtracting dates</h2>
<p>The date calculator takes a start date and moves it forward or backward by a number of years, months and days. Choose Add or Subtract, enter the amounts you want to shift, and the result appears as a full weekday and calendar date. It is useful for deadlines, notice periods, contract end dates, project schedules and countdowns.</p>
<h2>How the math handles months</h2>
<p>Years and months are applied first and days last. When the target day does not exist in the resulting month, the calendar rolls forward to the first day of the next month. For example, January 31 plus one month lands on March 3 in a non-leap year, because February has no 31st day. The result also shows the number of days between the start and the answer as a second row.</p>
<h3>An example</h3>
<p>If a notice period is 30 days and you send notice on March 1, 2026, add 30 days and the end date is March 31, 2026. Add one month instead, and you get April 1, 2026. The difference between 30 days and one calendar month matters when a contract specifies one or the other.</p>
<h2>When to use a different tool</h2>
<p>For an exact age in years, months and days, use the <a href="age-calculator.html">age calculator</a>. For working time, see the <a href="hours-calculator.html">hours calculator</a>. Always confirm legal deadlines with the wording of your contract, since some rules count business days rather than calendar days.</p>`,
    faq: [
      ["How does the calculator handle adding months to the end of a month?", "When the resulting month has fewer days than the start date, the date rolls into the next month. January 31 plus one month becomes March 2 or March 3 depending on the year."],
      ["Can I add years, months and days at the same time?", "Yes. Enter any combination of years, months and days and the calculator applies them together to the start date."],
      ["Does it count the start date as day one?", "No. The days-from-start row shows the number of full days between the two dates, so the start date itself counts as day zero."],
      ["Can it subtract dates?", "Choose Subtract instead of Add to move backward, and enter positive amounts for the years, months and days you want to remove."]
    ]
  },

  "time-calculator": {
    html: `<h2>Adding and subtracting time</h2>
<p>The time calculator adds or subtracts two lengths of time, each entered as hours, minutes and seconds. It works like a stopwatch calculator: the result is shown in h:mm:ss format, with extra rows for the same duration in total seconds, total minutes and decimal hours. Negative results keep a minus sign, which is useful when you subtract a longer duration from a shorter one.</p>
<h2>How the result is built</h2>
<p>The calculator converts each time to seconds, applies the chosen operation, then converts back. Seconds above 59 roll into minutes and minutes above 59 roll into hours. The format keeps two digits on minutes and seconds, so two hours and five minutes reads as 2:05:00 rather than 2:5:0.</p>
<h3>A worked example</h3>
<p>Suppose one task takes 2 hours 45 minutes and a second takes 1 hour 30 minutes 15 seconds. Added together, the total is 4:15:15. The same entry under Subtract gives 1:14:45. Total hours, about 4.25, is handy if you need a decimal figure for a timesheet or a billing sheet.</p>
<h2>Where it helps</h2>
<p>Use it for summing training sessions, video lengths, travel legs or study blocks. It is also handy for checking whether a set of short tasks fits inside a fixed window, such as a meeting agenda or a rehearsal. Remember to enter zero in the fields you do not need. To find the length of one shift between a start and an end clock time, the <a href="hours-calculator.html">hours calculator</a> is quicker. To count days instead of hours, open the <a href="date-calculator.html">date calculator</a>.</p>`,
    faq: [
      ["What happens if I subtract a larger time from a smaller one?", "The result is negative and shown with a minus sign in front of the h:mm:ss value. The other rows show the same negative duration in seconds, minutes and hours."],
      ["Can I enter minutes above 59?", "Yes. Minutes and seconds are added up in total, so 90 minutes is accepted and converted into one hour and 30 minutes."],
      ["Does it handle days?", "No. Very long durations are shown as many hours, for example 48:00:00 for two days. Use the date calculator for calendar days."],
      ["How do I read the decimal hours row?", "Decimal hours divides the duration by 3,600. One hour and 30 minutes shows as 1.5, which matches the decimal format many timesheet systems use."]
    ]
  },

  "hours-calculator": {
    html: `<h2>Tracking hours worked and pay</h2>
<p>The hours calculator finds the time between a start and an end clock time, subtracts an unpaid break, and reports the shift as hours and minutes plus a decimal. If you enter an hourly rate, it also shows the pay for that shift. Overnight shifts work as well: when the end time is earlier than the start time, the calculator assumes the shift crosses midnight and adds 24 hours.</p>
<h2>How the shift is computed</h2>
<p>Both times are converted to minutes after midnight, the start is subtracted from the end, and the break is deducted. A 9:00 to 17:30 shift with a 30-minute break comes to 8 hours exactly, or 8.00 in decimal terms. At an hourly rate of $20, the pay row shows $160.00.</p>
<h3>A part-time example</h3>
<p>A shift from 16:00 to 21:15 with no break is 5 hours 15 minutes, or 5.25 decimal hours. That decimal value is what most payroll systems need, so you can copy it straight into a timesheet.</p>
<h2>Points to check</h2>
<p>The calculator covers one shift at a time. For a full week, add up the decimal hours from each day and compare the total with your contract. Keep a note of unpaid breaks, since a 30-minute break five days a week is two and a half hours you are not paid for. Overtime, shift differentials and taxes are not included. To convert the result into weekly, monthly or yearly pay, use the <a href="salary-calculator.html">salary calculator</a>, and for simple percentage splits try the <a href="percentage-calculator.html">percentage calculator</a>.</p>`,
    faq: [
      ["Does the calculator handle overnight shifts?", "Yes. If the end time is earlier than the start time, the calculator treats the shift as crossing midnight and adds one day before subtracting."],
      ["Is the unpaid break subtracted automatically?", "The break field defaults to 30 minutes. Set it to zero if you were paid for the full shift or if there was no break."],
      ["Why is decimal time different from hours and minutes?", "Decimal time divides the minutes by 60. Fifteen minutes is 0.25 of an hour, so 5 hours 15 minutes becomes 5.25, which is the format payroll systems usually accept."],
      ["Does it calculate overtime?", "No. It reports the plain shift length and pay at the rate entered. Any overtime premium or weekend differential has to be added separately."]
    ]
  },

  "gpa-calculator": {
    html: `<h2>How grade point average is weighted</h2>
<p>The GPA calculator averages letter grades weighted by course credits. Each grade is turned into a grade point on the common four-point scale: an A is 4.0, an A- is 3.7, a B+ is 3.3, and so on down to an F at 0. The calculator multiplies each grade point by the credits for that course, adds the results into total quality points, and divides by the total credits attempted.</p>
<h2>Entering your courses</h2>
<p>You have six rows to start with. Pick a grade from the list and type the number of credits for each course. Leave unused rows at zero credits and they are ignored. If a course carries four credits while another carries two, the four-credit grade pulls the average twice as hard, which is exactly what a transcript does.</p>
<h3>A worked example</h3>
<p>Suppose you take a 4-credit course graded A (4.0), a 3-credit course graded B (3.0) and a 3-credit course graded A- (3.7). Quality points are 16 + 9 + 11.1 = 36.1 over 10 credits, so the GPA is 3.61. Check how a final exam could change a course grade with the <a href="grade-calculator.html">grade calculator</a>.</p>
<h2>Things to check</h2>
<p>Schools differ on whether plus and minus grades count and on how retaken courses are treated, so compare the result with your official transcript. Adding the credits for a course you plan to drop or retake shows how much the average could move. If you want to raise a grade, the grade calculator shows what a final exam would need to do.</p>`,
    faq: [
      ["Is this the same scale as my university?", "The calculator uses the common four-point scale with plus and minus grades. Some schools use a flat scale without plus or minus or cap repeats, so check your student handbook."],
      ["How do I enter a pass or pass-fail course?", "Pass-fail courses usually do not count toward GPA. Leave their credits at zero so they do not affect the weighted average."],
      ["What credits should I enter for each course?", "Use the credit value listed in your course catalog, such as 3 or 4. If you are unsure, check the syllabus or your transcript."],
      ["Can I use it for a semester or a cumulative GPA?", "Yes. Enter the courses for the term to get a semester GPA, or enter all graded courses so far to estimate a cumulative GPA."]
    ]
  },

  "grade-calculator": {
    html: `<h2>Finding the score you need on the final</h2>
<p>The grade calculator answers one question: what score do I need on the final exam to finish the course at the grade I want? It uses the current grade you have earned so far, the weight of the final as a percentage of the course, and your target grade. Everything is weighted exactly as a standard gradebook does.</p>
<h2>The formula behind it</h2>
<p>The final score is the missing piece in a weighted average. The calculator subtracts the part of the target already covered by your current grade, then divides by the final's weight. For example, if your current grade is 85, the final is worth 20% and you want 87, the required final score is (87 minus 85 x 0.8) divided by 0.2, which comes to 95. A score of 95 on the final gets you there.</p>
<h3>Reading the note</h3>
<p>If the answer is above 100, the target needs extra credit or is out of reach with this exam alone. If the answer is below zero, you have already earned enough to reach the target. The calculator tells you which case applies instead of just printing an odd number.</p>
<h2>Planning ahead</h2>
<p>Run the numbers before the final to see how much each point is worth, and try a few target grades to find a realistic range. If a score matters for your GPA, estimate the effect with the <a href="gpa-calculator.html">GPA calculator</a>, or work out score changes with the <a href="percentage-calculator.html">percentage calculator</a>.</p>`,
    faq: [
      ["What if the final is worth more than 100 percent?", "The weight should be the share of the total grade that the final represents, so it must be between 0 and 100. Enter the correct weight from your syllabus before reading the result."],
      ["Why does the calculator say the score needed is above 100?", "Your current grade is not high enough to reach the target with a perfect final. You would need extra credit or a lower target grade."],
      ["What does a negative result mean?", "You have already earned enough points to reach the target even with a zero on the final, so the grade is secured."],
      ["Can I use it for a midterm instead of a final?", "Yes. Enter the weight of any remaining assessment and your target grade. The math is the same for any single weighted item."]
    ]
  },

  "height-calculator": {
    html: `<h2>Predicting adult height from parents</h2>
<p>The height calculator uses the mid-parental method, a simple formula that estimates a child's adult height from the heights of both parents. For a boy it adds five inches to the sum of the parents' heights and divides by two. For a girl it subtracts five inches before dividing. The result is an estimate, not a prediction, and the calculator also shows a likely range of four inches above and four inches below the midpoint.</p>
<h2>A worked example</h2>
<p>Take a father who is 70 inches tall and a mother who is 64 inches tall. For a boy, add 70 and 64 to get 134, add 5 to get 139, and divide by two for 69.5 inches, or about 5 feet 9.5 inches. For a girl, subtract 5 from 134 to get 129, then divide by two for 64.5 inches, about 5 feet 4.5 inches. The likely range for the boy is roughly 5 feet 5.5 inches to 6 feet 1.5 inches.</p>
<h2>Why the range is wide</h2>
<p>Height depends on nutrition, sleep, overall health, hormones and genetics from many relatives, not only the two parents. The mid-parental figure is a midpoint that doctors use as a rough check on growth charts, not a promise. If a child is tracking far outside the range or stops growing earlier than expected, a pediatrician can assess growth properly. For a general health screening number for adults, see the <a href="bmi.html">BMI calculator</a>.</p>`,
    faq: [
      ["How accurate is the mid-parental height formula?", "It gives a rough midpoint with a likely range of about four inches either side. Most children fall in that range, but individual growth can differ because many factors affect height."],
      ["Does the calculator work for children under two?", "The method assumes both parents are measured in inches and the child is past infancy. For babies, growth charts from a pediatrician are the right tool."],
      ["What if only one parent's height is known?", "The formula needs both parents' heights. If one is unknown, the estimate will be less reliable, so use a growth chart instead."],
      ["Why does the boy and girl calculation differ by five inches?", "The formula shifts the midpoint by five inches because adult men and women differ in average height by about that amount. It is a statistical adjustment, not a rule for an individual child."]
    ]
  },

  "concrete-calculator": {
    html: `<h2>Estimating concrete for a slab or footing</h2>
<p>The concrete calculator works out how much concrete you need for a rectangular pour such as a patio slab, driveway section or footing. Enter length and width in feet and thickness in inches. The calculator multiplies them to get cubic feet, divides by 27 to convert to cubic yards, and then adds the waste percentage you choose. The default of 10% covers spills, uneven ground and over-pour.</p>
<h2>From volume to bags</h2>
<p>Concrete is ordered in cubic yards when delivered by truck, but small jobs often use bags from a hardware store. The calculator shows the number of 80-pound bags and 60-pound bags using standard coverage of about 0.6 and 0.45 cubic feet per bag. Bag counts are rounded up so you do not run short halfway through the pour.</p>
<h3>A worked example</h3>
<p>A 10-foot by 10-foot patio at 4 inches thick is 10 x 10 x 4/12 = 33.3 cubic feet, or about 1.23 cubic yards. With 10% extra that becomes about 1.36 cubic yards. In bags, the same pour needs roughly 62 of the 80-pound size or 82 of the 60-pound size after allowing for waste.</p>
<h2>Before you pour</h2>
<p>Check that length, width and thickness are in the right units and add more waste for irregular shapes. Plan your order so the whole pour arrives in one delivery if possible, and have enough help to level and finish the surface before it starts to set. For the volume of other shapes, use the <a href="volume-calculator.html">volume calculator</a>, and for converting waste or coverage rates use the <a href="percentage-calculator.html">percentage calculator</a>.</p>`,
    faq: [
      ["How thick should a concrete slab be?", "A patio or sidewalk is commonly 4 inches thick, while a driveway or slab that carries vehicles is often 5 to 6 inches. Follow local code or an engineer's advice for structural work."],
      ["How much extra concrete should I order?", "Around 5 to 10 percent extra is normal for a flat slab. Order more for irregular shapes or uneven subgrade, because running short mid-pour creates a cold joint."],
      ["How many cubic feet are in a cubic yard?", "There are 27 cubic feet in one cubic yard. Divide your cubic feet by 27 to get yards, which is how ready-mix concrete is sold."],
      ["Does the calculator account for rebar or forms?", "No. It estimates concrete volume only. Rebar, mesh, forms and labor are separate items you need to plan and budget for."]
    ]
  },

  "password-generator": {
    html: `<h2>How the passwords are made</h2>
<p>The password generator creates a random password directly in your browser. Nothing is sent to a server, logged or stored, so the password exists only on your screen until you save it in a password manager. You choose the length and which character types to include: uppercase letters, lowercase letters, numbers and symbols. The generator uses the browser's secure random number source and makes sure at least one character from every selected type appears.</p>
<h2>What makes a password strong</h2>
<p>Strength comes mainly from length and unpredictability. Each extra character multiplies the number of possible passwords, which makes guessing and brute-force attacks far slower. A random 16-character password with all four character types is much harder to crack than a short password with a few symbol substitutions. The generator allows lengths from 4 to 64 characters, but 12 to 16 is a good everyday choice and 20 or more suits high-value accounts.</p>
<h3>Using the result safely</h3>
<p>Copy the password into a reputable password manager and use a different one for every account. Reusing a password means one leaked site exposes all the others, and a breach on one service can put your email and banking at risk. Turn on two-factor authentication where it is offered for an extra layer of protection. If a service limits which symbols it accepts, untick symbols or shorten the password and generate a new one.</p>`,
    faq: [
      ["Are the passwords sent anywhere?", "No. Generation happens entirely in your browser with JavaScript. The site does not receive, log or store the password or your settings."],
      ["How long should a password be?", "Twelve to sixteen random characters is a strong default for most accounts. Use 20 or more for email, banking and password manager master passwords."],
      ["Should I use symbols in every password?", "Symbols increase the number of possible combinations, so they help. Some sites reject certain characters, in which case generate a longer password with letters and numbers instead."],
      ["Can I use the generated password on my phone?", "Yes. The generator works in any modern mobile or desktop browser. Copy the result into your password manager rather than memorizing it."]
    ]
  },

  "tip": {
    faq: [
      ["Should I tip on the tax or on the pre-tax total?", "Most guidance is to tip on the pre-tax amount, since tax is not part of the service. Many people simply tip on the full bill for convenience; the difference is small on a typical meal."],
      ["How do I split a bill unevenly?", "Work out each person's share of the food and drinks first, then add the same tip percentage to each share. For a quick even split, the tip calculator divides the tip and total by the number of people."],
      ["Is a 20 percent tip expected?", "In the United States, 15 to 20 percent is the usual range for table service, and 20 percent is common for good service. Customs differ by country and by type of service, such as delivery or counter service."],
      ["What if a service charge is already on the bill?", "Check the receipt for a gratuity or service charge before adding more. If one is already included, you are not expected to tip a second time unless you choose to."]
    ]
  }
};
