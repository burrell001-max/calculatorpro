/* English explanations and FAQs for the fitness and health calculator pages.
   Formula details match content/pages/calc.mjs. */

export default {
  "calorie-calculator": {
    html: `<h2>How many calories you burn in a day</h2>
<p>This calculator estimates your total daily energy expenditure: the calories your body uses in a day at the activity level you choose. It first finds your resting energy with the Mifflin-St Jeor equation, using age, sex, height and weight. That resting figure is your basal metabolic rate, or BMR. It then multiplies the BMR by an activity factor between 1.2 for a mostly seated day and 1.9 for very heavy training or physical work.</p>
<h2>An example with the default values</h2>
<p>Take a 30-year-old man who is 5 ft 10 in (70 inches) tall and weighs 170 lb. Weight converts to about 77.1 kg and height to 177.8 cm. The Mifflin-St Jeor result is 10 x 77.1 + 6.25 x 177.8 - 5 x 30 + 5, which is about 1,737 calories at rest. With the default light activity factor of 1.375, the daily total is about 2,388 calories. The calculator also shows a plan with 500 calories less for gradual loss of about one pound a week, and 500 more for gradual gain.</p>
<h2>What the activity factor means</h2>
<p>Most people overestimate how active they are. A desk job with a short walk counts as light. Moderate means training three to five days a week. Very active covers hard training six or seven days a week, or a physical job. If weight is not moving the way the estimate predicts after three or four weeks, adjust the factor or portions rather than trusting one number.</p>
<p>The 500-calorie offset comes from the rough rule that a pound of body weight is near 3,500 calories. It is a starting point, not a promise. Check the resting figure separately with the <a href="bmr-calculator.html">BMR calculator</a>, plan the macronutrient split with the <a href="macro-calculator.html">macro calculator</a>, and read more in the guide on <a href="blog-how-many-calories-a-day.html">how many calories a day you need</a>. Very low calorie diets should be supervised by a doctor. This is a general estimate, not medical advice.</p>`,
    faq: [
      ["Is the calorie estimate the same for men and women?", "The Mifflin-St Jeor equation adds 5 for men and subtracts 161 for women before applying the activity factor. That reflects average differences in resting metabolism. Individual results still vary with body composition, age, hormones and health conditions."],
      ["Why does my watch show a different number?", "Wearables estimate energy from heart rate and motion, and their formulas differ. This calculator uses a published resting equation and a simple activity multiplier. Treat both as rough guides and compare them with your weight trend over several weeks."],
      ["How much weight will a 500-calorie deficit lose?", "A deficit of 500 calories a day is often described as about one pound a week, because a pound of body weight is roughly 3,500 calories. Real loss slows as you get lighter and can be masked by water shifts, so weekly averages matter more than daily readings."],
      ["Should I eat back the calories I exercise?", "The activity factor already includes your usual training, so the total estimate covers it. Adding extra food for every workout can cancel the deficit. If your activity changes a lot from week to week, adjust the activity level instead."]
    ]
  },

  "bmr-calculator": {
    html: `<h2>What basal metabolic rate measures</h2>
<p>Basal metabolic rate is the energy your body uses at complete rest to keep organs working, maintain temperature and support cell repair. This calculator shows two common estimates side by side: the Mifflin-St Jeor equation, which is the one most dietitians use today, and the revised Harris-Benedict equation, an older formula that is still found in textbooks. Both use age, sex, height and weight.</p>
<h2>How the two formulas compare</h2>
<p>For a 30-year-old man at 5 ft 10 in and 170 lb, the weight is about 77.1 kg and the height about 177.8 cm. Mifflin-St Jeor gives 10 x 77.1 + 6.25 x 177.8 - 5 x 30 + 5, or roughly 1,737 calories a day. Revised Harris-Benedict gives 88.362 + 13.397 x 77.1 + 4.799 x 177.8 - 5.677 x 30, or roughly 1,804 calories a day. The gap of about 67 calories shows why a single number should be treated as an estimate.</p>
<h2>From resting rate to daily needs</h2>
<p>BMR only covers a day at rest. To estimate what you burn in real life, multiply it by an activity factor, or use the <a href="calorie-calculator.html">calorie calculator</a> which does that step for you. People who are taller, heavier or younger usually have a higher BMR, because larger bodies and more lean tissue use more energy.</p>
<p>Muscle burns more energy at rest than fat, but the effect is modest, so the formulas do not measure body composition directly. If your BMR seems low or you feel unusually tired or cold, speak with a doctor rather than cutting calories further. This page gives general estimates, not medical advice. For body composition, try the <a href="body-fat-calculator.html">body fat calculator</a>, and read the <a href="blog-how-many-calories-a-day.html">daily calorie guide</a>.</p>`,
    faq: [
      ["Which formula is more accurate, Mifflin-St Jeor or Harris-Benedict?", "In studies of adults, Mifflin-St Jeor tends to land closer to measured resting energy for most people. Harris-Benedict is still useful as a second opinion, but it was derived from a different population and often reads slightly higher. The page shows both so you can see the range."],
      ["Can I eat less than my BMR to lose weight?", "A doctor or dietitian should supervise any plan that drops below your resting rate, because very low intake can be risky. Most people lose weight safely by eating between their BMR and their total daily needs. Use the calorie calculator to see that total."],
      ["Does BMR drop with age?", "Yes, on average the formulas give a lower resting rate for older adults, because lean muscle mass tends to fall with age. The age term in each equation accounts for this. Strength training can help slow the loss of lean tissue."],
      ["Does BMR change if I gain muscle?", "Building muscle raises resting energy use, but slowly. The published formulas rely on height, weight, age and sex, so they do not adjust for a single workout program. Track your own trend over months rather than expecting a quick jump."]
    ]
  },

  "body-fat-calculator": {
    html: `<h2>How the tape-measure method works</h2>
<p>This calculator estimates body fat percentage with the U.S. Navy circumference formula. It needs your sex, height, neck and waist measurements, and for women also the hip measurement and weight. The method assumes a relationship between where fat sits on the body and how much of it there is. It uses a logarithm of those measurements rather than a simple ratio.</p>
<h2>A worked example</h2>
<p>Take a man 70 inches tall with a 15-inch neck and a 34-inch waist. His waist minus neck is 19 inches. The male equation is 86.01 x log10(19) - 70.041 x log10(70) + 36.76, which gives about 17.5 percent. That falls in the fitness band for men, below the 18 percent line. At 170 lb, the fat mass is about 29.8 lb and lean mass about 140.2 lb.</p>
<h2>Measuring yourself correctly</h2>
<p>Use a soft tape and keep it level and snug without pressing into the skin. Measure the neck just below the larynx, the waist at the navel, and for women the hips at the widest point. Take each measurement twice and use the average. A tape held at an angle can shift the result by a point or more.</p>
<p>Compare the estimate with the <a href="bmi.html">BMI calculator</a>. BMI only uses height and weight, while this method tries to account for fat distribution. Neither replaces a scan or a clinician. Tape estimates can be off by several points, so follow the trend over weeks. For weight targets, see the <a href="ideal-weight-calculator.html">ideal weight calculator</a> and the <a href="blog-bmi-explained.html">BMI guide</a>. This is not medical advice.</p>`,
    faq: [
      ["Is the Navy body fat method accurate?", "It is reasonably close on average but can be several points off for an individual, especially very muscular or very lean people. Its strength is that it is cheap, repeatable and needs only a tape. Use the same measuring routine each time and follow the trend."],
      ["Why do women need a hip measurement?", "The female equation includes the hip circumference because women tend to store more fat around the hips and thighs. Adding that measurement gives the formula a better picture of body shape than the waist-to-neck difference alone."],
      ["What body fat percentage is healthy?", "The calculator uses common reference bands. For men that is roughly 14 percent for fitness, 18 percent for average and 25 percent for obese. For women the lines are higher, around 21, 25 and 32 percent. Health also depends on fitness, diet and medical history."],
      ["Where exactly do I measure my waist?", "Stand relaxed and measure horizontally at the navel, not at the narrowest point. Do not suck in your stomach. For the neck, measure just below the Adam's apple. Keep the tape snug and level all the way around."]
    ]
  },

  "macro-calculator": {
    html: `<h2>Turning calories into protein, carbs and fat</h2>
<p>Calories tell you how much energy you eat. Macronutrients tell you where that energy comes from. This calculator splits a daily calorie target into grams of protein, carbohydrate and fat using the plan you select. It counts 4 calories per gram of protein, 4 per gram of carbohydrate and 9 per gram of fat, which are the standard energy values used on food labels.</p>
<h2>An example at 2,200 calories</h2>
<p>The balanced plan is 30 percent protein, 40 percent carbohydrate and 30 percent fat. Protein is 2,200 x 0.30 / 4, or 165 grams. Carbohydrate is 2,200 x 0.40 / 4, or 220 grams. Fat is 2,200 x 0.30 / 9, or about 73 grams. The high-protein plan moves the split to 40/30/30, while the keto option is 25 percent protein, 5 percent carbohydrate and 70 percent fat, which gives about 28 grams of carbohydrate.</p>
<h2>Choosing a plan</h2>
<p>The balanced split suits most people eating a wide range of foods. A higher protein share can help with appetite and muscle repair, and the lower-carbohydrate plan can help some people control hunger. Keto is a specialized very low carbohydrate approach that a doctor or dietitian should guide, especially for people with diabetes or kidney disease. No split cancels the need to stay near your calorie total.</p>
<p>Get the calorie figure from the <a href="calorie-calculator.html">calorie calculator</a>, estimate your resting burn with the <a href="bmr-calculator.html">BMR calculator</a>, and read the <a href="blog-how-many-calories-a-day.html">daily calorie guide</a> for context. Track how you feel after two or three weeks and adjust with a professional if needed. This is general information, not medical advice.</p>`,
    faq: [
      ["Do I have to hit my macros exactly?", "No. The numbers are targets, not rules. Getting within ten or twenty grams on most days is enough for most people. The calorie total and food quality matter more than perfect precision on any single day."],
      ["How much protein is safe?", "For healthy adults, higher protein intakes within these plans are generally considered safe. People with kidney disease or other medical conditions should ask a doctor before increasing protein. The calculator's plan options are not a prescription."],
      ["Why does fat have more calories per gram?", "Fat contains 9 calories per gram, while protein and carbohydrate each contain 4. That is why a smaller weight of fat carries more energy. The calculator divides accordingly, so the grams add up to your calorie target."],
      ["Can I use the keto plan without a doctor?", "A keto plan is very low in carbohydrate and changes how the body makes energy. Some people do well on it, but it can interact with medications and health conditions. Talk with a clinician first if you take medicine for diabetes, blood pressure or kidney function."]
    ]
  },

  "ideal-weight-calculator": {
    html: `<h2>Four formulas, one range</h2>
<p>There is no single ideal body weight. Researchers have proposed several formulas over the last century, each based on height and sex. This calculator shows four of them side by side: Devine, Robinson, Miller and Hamwi. All four assume a height of 5 feet or more, add a set amount for each inch above 5 feet, and give different baselines for men and women. Seeing them together is more useful than trusting one.</p>
<h2>An example at 5 ft 8 in</h2>
<p>For a man 68 inches tall, that is 8 inches above 5 feet. The formulas give kilograms: Devine is 50 + 2.3 x 8 = 68.4 kg, Robinson is 52 + 1.9 x 8 = 67.2 kg, Miller is 56.2 + 1.41 x 8 = 67.5 kg, and Hamwi is 48 + 2.7 x 8 = 69.6 kg. The calculator converts each result to pounds, so the page shows about 148 to 153 lb, a spread of roughly five pounds. For a woman of the same height the baselines are lower and the results fall around 138 to 141 lb.</p>
<h2>How to read the result</h2>
<p>These formulas were designed for clinical dosing, such as adjusting drug doses or planning ventilation, not for setting a personal goal. A healthy body weight depends on frame, muscle, age and overall health. Use the number as one reference point, not a target to chase. The <a href="bmi.html">BMI calculator</a> gives a healthy weight range for your height, and the <a href="body-fat-calculator.html">body fat calculator</a> adds body composition.</p>
<p>People with a larger or smaller frame can be healthy outside the formula result. Talk with a doctor before starting a major weight change. The <a href="blog-bmi-explained.html">BMI guide</a> explains why one number never tells the whole story. This page gives estimates only, not medical advice.</p>`,
    faq: [
      ["Why do the four formulas disagree?", "Each was built from different datasets and clinical goals. Devine and Hamwi came from drug dosing, Robinson adjusted that work, and Miller used a different population. The differences are small, usually a few pounds, which is why the page shows all four."],
      ["Do these formulas work for children?", "No. These equations are for adults and assume a height of at least 5 feet. Children and teenagers are assessed with growth charts that track height, weight and age together. Ask a pediatrician for the right chart."],
      ["What if I am taller than average?", "The formulas add a fixed number of pounds per inch above 5 feet, so they still give a result for tall adults. However, tall people vary a lot in frame and lean mass. Treat the output as a rough clinical reference, not a personal target."],
      ["Is ideal weight the same as a healthy weight?", "No. Ideal weight formulas give a single reference number for dosing or planning. Healthy weight is a range shaped by muscle, bone, age and health. BMI and body fat estimates, plus a doctor's view, tell you more than any single formula."]
    ]
  },

  "pregnancy-calculator": {
    html: `<h2>How the due date is estimated</h2>
<p>This calculator uses Naegele's rule, the standard method doctors use when the first day of the last menstrual period is known. It counts 280 days, or 40 weeks, from that date. If your cycle is not 28 days, the calculator shifts the due date by the difference between your cycle length and 28. A 30-day cycle gives a due date two days later than the default.</p>
<h2>What the results show</h2>
<p>Along with the due date, the page shows how far along you are in weeks and days, the trimester, and the days remaining. The trimesters are grouped by week: the first runs through week 12, the second through week 27 and the third from week 28. The default start date is 70 days ago, which is 10 weeks, so the result reads 10 weeks 0 days and falls in the first trimester.</p>
<h2>Why the estimate can shift</h2>
<p>Only about four in 100 babies arrive on their estimated due date, and many arrive within a week before or after. An early ultrasound, usually done in the first trimester, can adjust the date if it differs from the period-based estimate by several days. A long or irregular cycle is the most common reason the period method is off.</p>
<p>Use this page for planning and keep every prenatal appointment. If you are unsure of the period date, try the <a href="due-date-calculator.html">due date calculator</a> using a known conception date. This is an estimate, not medical advice. Speak with your midwife or doctor about your dates.</p>`,
    faq: [
      ["How accurate is a due date based on my last period?", "It is a good starting estimate, but only a small share of births happen on the exact day. An early ultrasound often refines the date. Treat the result as the middle of a window of about two weeks rather than a fixed appointment."],
      ["What if my cycle is longer than 28 days?", "The calculator adds the extra days. A 32-day cycle moves the due date four days later than the standard estimate. Enter your usual cycle length rather than an average if it is fairly regular."],
      ["Can I use this with a conception date instead?", "Yes, use the separate due date calculator, which adds 266 days to a conception date and shows the equivalent last-period date. That method suits people who know the conception date more precisely than the period date."],
      ["When does each trimester start and end?", "For this calculator, the first trimester runs through week 12, the second from week 13 through week 27, and the third from week 28 until birth. Different clinicians may draw the lines slightly differently."]
    ]
  },

  "due-date-calculator": {
    html: `<h2>Estimating a due date from conception</h2>
<p>Pregnancy is usually dated from the first day of the last menstrual period, but sometimes the conception date is clearer, for example after fertility treatment or when cycles are irregular. This calculator adds 266 days to the conception date. That is about 38 weeks, which is the same as 40 weeks from a period that started 14 days before conception.</p>
<h2>Reading the result</h2>
<p>The page shows the estimated due date, the equivalent last-period start date, and how far along you are today if the date falls in a plausible range. The default conception date is set 56 days ago, which is 8 weeks. The due date is therefore 266 days from that date, and the equivalent last-period date is 14 days before conception. If today is before the period date or more than about 300 days after it, the page marks the progress as not applicable.</p>
<h2>Conception versus period dating</h2>
<p>Doctors usually prefer the last-period date because it is easier to recall and because many people do not know exactly when conception happened. Sperm can survive several days, so the conception date is rarely exact. An early ultrasound is the most reliable way to settle the date if the two methods disagree. Use the <a href="pregnancy-calculator.html">pregnancy calculator</a> when you know the period start instead.</p>
<p>This calculator is a planning aid only. Your clinician will confirm dates and monitor the pregnancy. If you have questions about symptoms or checkups, contact your midwife or doctor. This is not medical advice. For general health numbers, see the <a href="bmi.html">BMI calculator</a>.</p>`,
    faq: [
      ["Why 266 days instead of 280?", "A full pregnancy is about 40 weeks counted from the last period, and ovulation usually happens around 14 days after that. Starting from conception therefore leaves about 38 weeks, or 266 days. Both methods should agree for a typical 28-day cycle."],
      ["Is conception date the same as the date of intimacy?", "Not always. Sperm can live in the reproductive tract for several days, so conception may happen a few days after intimacy. Fertility treatment dates can be more precise because the procedure date is known."],
      ["Does the due date change later in pregnancy?", "It can. An early ultrasound may adjust the date if it differs from the period or conception estimate by more than a set window. Later scans are less accurate for dating, so they rarely change the official date."],
      ["What if my due date falls in a leap year?", "The calculator adds calendar days, so leap day is handled automatically. The result is an estimate, and ultrasound dating remains the usual way to confirm it."]
    ]
  },

  "bmi": {
    faq: [
      ["Is BMI accurate for athletes and muscular people?", "Often not. BMI only compares weight with height, so dense muscle can push a fit athlete into the overweight or obese band. The number is a screening tool, not a diagnosis. Body fat measurement or a waist measurement gives a fuller picture for muscular people."],
      ["Do children and teenagers use the same BMI bands?", "No. Children and teenagers are assessed with age- and sex-specific growth charts, where BMI is read as a percentile. The adult bands of 18.5, 25 and 30 shown here apply to people aged 20 and over only."],
      ["What is a healthy weight range for my height?", "The calculator shows it directly: the weights that put you between BMI 18.5 and 24.9 at your height. Treat it as a broad zone, not a target for one day. Health also depends on body fat, fitness, diet and family history."],
      ["Why does BMI miss where fat is stored?", "BMI has no way to tell whether fat sits around the waist or the hips, and abdominal fat is linked to higher health risk. A waist circumference or waist-to-height ratio can flag that risk even when BMI looks normal."]
    ]
  }
};
