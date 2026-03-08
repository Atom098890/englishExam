-- IELTS Task 1 Prompts (Academic)
-- The 'body' field contains: data description (text/table format) + task instruction
-- Since we cannot display real images, data is represented as structured text

INSERT INTO prompts (task_type, title, body, difficulty, tags) VALUES

-- Line Charts
(1, 'Internet Usage Over Time',
'The line graph below shows the percentage of households with internet access in four countries (USA, UK, South Korea, and Brazil) between 2000 and 2020.

DATA:
Year  | USA | UK  | S. Korea | Brazil
2000  | 41% | 26% | 49%      | 3%
2005  | 62% | 57% | 72%      | 13%
2010  | 74% | 73% | 81%      | 28%
2015  | 83% | 89% | 89%      | 51%
2020  | 91% | 96% | 97%      | 74%

Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.',
6, ARRAY['line-chart', 'technology', 'trends']),

(1, 'Coffee and Tea Consumption',
'The line graph below shows the average monthly coffee and tea consumption (in cups per person) in the UK between 1990 and 2020.

DATA:
Year | Coffee | Tea
1990 | 18     | 62
1995 | 22     | 59
2000 | 28     | 54
2005 | 35     | 48
2010 | 41     | 44
2015 | 48     | 40
2020 | 55     | 35

Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.',
5, ARRAY['line-chart', 'lifestyle', 'trends']),

(1, 'Unemployment Rates',
'The line graph below shows the unemployment rates (%) in three countries — Germany, Spain, and Sweden — between 2008 and 2018.

DATA:
Year | Germany | Spain | Sweden
2008 | 7.5%    | 11.3% | 6.2%
2009 | 7.8%    | 17.9% | 8.3%
2010 | 7.1%    | 19.9% | 8.6%
2012 | 5.4%    | 24.8% | 8.0%
2014 | 5.0%    | 24.4% | 7.9%
2016 | 4.2%    | 19.6% | 6.9%
2018 | 3.4%    | 15.3% | 6.3%

Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.',
7, ARRAY['line-chart', 'economy', 'comparison']),

-- Bar Charts
(1, 'Reasons for Learning a Language',
'The bar chart below shows the main reasons why adults in five countries (France, China, USA, Brazil, India) chose to learn a foreign language in 2022.

DATA (% of respondents, multiple answers possible):
Reason                   | France | China | USA | Brazil | India
Work / career            | 48%    | 62%   | 41% | 55%    | 67%
Travel                   | 71%    | 38%   | 63% | 59%    | 29%
Personal interest        | 55%    | 29%   | 52% | 41%    | 38%
Connect with family      | 18%    | 22%   | 37% | 25%    | 44%
Academic requirement     | 24%    | 51%   | 19% | 33%    | 58%

Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.',
6, ARRAY['bar-chart', 'education', 'comparison']),

(1, 'Energy Sources by Country',
'The bar chart below shows the percentage of electricity generated from renewable sources in six countries in 2010 and 2022.

DATA:
Country     | 2010 | 2022
Norway      | 96%  | 98%
Germany     | 17%  | 44%
UK          | 7%   | 40%
France      | 16%  | 24%
USA         | 10%  | 21%
Australia   | 8%   | 32%

Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.',
6, ARRAY['bar-chart', 'environment', 'comparison']),

(1, 'Museum Visitors by Age Group',
'The bar chart below shows the number of visitors (in thousands) to a national museum in 2015 and 2023, broken down by age group.

DATA:
Age group  | 2015 | 2023
Under 18   | 85   | 120
18–30      | 110  | 95
31–45      | 95   | 105
46–60      | 70   | 88
Over 60    | 45   | 72

Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.',
5, ARRAY['bar-chart', 'society', 'comparison']),

-- Pie Charts
(1, 'Household Expenditure',
'The pie charts below show how households in a European country spent their money in 1980 and 2020.

DATA:
Category           | 1980 | 2020
Housing            | 20%  | 30%
Food & drink       | 33%  | 18%
Transport          | 12%  | 15%
Entertainment      | 8%   | 14%
Clothing           | 15%  | 7%
Healthcare         | 5%   | 9%
Other              | 7%   | 7%

Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.',
5, ARRAY['pie-chart', 'economy', 'comparison']),

(1, 'Causes of Water Pollution',
'The pie charts below show the main causes of water pollution in a river system in 1990 and 2020.

DATA:
Cause                  | 1990 | 2020
Agricultural runoff    | 38%  | 46%
Industrial discharge   | 31%  | 18%
Urban wastewater       | 17%  | 20%
Plastic waste          | 4%   | 9%
Mining activity        | 6%   | 3%
Other                  | 4%   | 4%

Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.',
7, ARRAY['pie-chart', 'environment', 'comparison']),

-- Tables
(1, 'Worldwide University Rankings',
'The table below shows information about the top five universities in the world according to a global ranking in 2023.

DATA:
University              | Country | Est. | Students | Int''l Students | Research Score
MIT                     | USA     | 1861 | 11,500   | 40%            | 99.8
University of Cambridge | UK      | 1209 | 23,200   | 38%            | 99.1
Stanford University     | USA     | 1885 | 17,000   | 22%            | 98.7
University of Oxford    | UK      | 1096 | 26,000   | 41%            | 98.4
Harvard University      | USA     | 1636 | 23,700   | 24%            | 97.9

Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.',
6, ARRAY['table', 'education', 'comparison']),

(1, 'Transport Statistics',
'The table below shows transport statistics for five major cities in 2022.

DATA:
City       | Pop. (M) | Cars per 100 | Daily transit riders (M) | Avg commute (min) | Cycling share
Amsterdam  | 0.9      | 23           | 1.2                      | 28                | 27%
London     | 9.0      | 31           | 12.5                     | 47                | 3%
Tokyo      | 14.0     | 22           | 28.0                     | 48                | 14%
New York   | 8.3      | 22           | 8.0                      | 41                | 1%
Bogotá     | 7.7      | 19           | 4.8                      | 61                | 5%

Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.',
7, ARRAY['table', 'transport', 'comparison']),

-- Process / Diagram (text description)
(1, 'How Paper is Recycled',
'The diagram below shows the process of recycling paper.

PROCESS (in order):
1. Collection — Used paper is collected from homes, offices and recycling bins.
2. Sorting — Paper is sorted by type (newspaper, cardboard, office paper) at a sorting facility.
3. Shredding — Sorted paper is shredded into small pieces.
4. Pulping — Shredded paper is mixed with water and chemicals to create a pulp (slurry).
5. Cleaning — The pulp passes through screens and filters to remove ink, staples, and contaminants.
6. De-inking — The pulp is washed with soapy water to remove remaining ink particles.
7. Bleaching — The clean pulp is bleached to restore whiteness (optional step).
8. Sheet formation — The pulp is spread onto a flat mesh and dried to form new paper sheets.
9. Rolling & cutting — The dried paper is rolled into large reels and cut to size.
10. Distribution — The finished recycled paper is packaged and sent to manufacturers.

Summarise the information by selecting and reporting the main features and main stages of the process. Write at least 150 words.',
6, ARRAY['process', 'environment', 'diagram']),

(1, 'Life Cycle of a Salmon',
'The diagram below shows the life cycle of the Atlantic salmon.

STAGES (in order):
1. Spawning — Adult salmon swim upstream to shallow gravel river beds. The female deposits eggs (up to 7,000) in nests called "redds". The male fertilises them.
2. Eggs (0–3 months) — Eggs develop under gravel, protected from predators. Water temperature affects development speed.
3. Alevin (1–6 months) — Newly hatched fish (alevins) remain in the gravel, feeding from their yolk sac.
4. Fry (6–12 months) — Fish emerge from gravel and begin feeding on insects and plankton in freshwater.
5. Parr (1–3 years) — Young salmon (parr) develop distinctive markings and grow in the river.
6. Smolt (3–4 years) — Fish undergo physiological changes and migrate downstream to the sea.
7. Adult (4–7 years) — Salmon spend 1–4 years in the North Atlantic, growing rapidly.
8. Return migration — Mature adults return to their birth river to spawn, completing the cycle.

Summarise the information by selecting and reporting the main features and stages. Write at least 150 words.',
7, ARRAY['process', 'science', 'diagram']),

-- Maps
(1, 'Town Centre Development',
'The maps below show the centre of a small town in 1990 and the present day.

1990 LAYOUT:
- North end: Train station (with car park to the east)
- Centre: Open market square surrounded by small independent shops
- West side: Public library and post office (separate buildings)
- East side: Two-storey department store
- South end: Bus station and public toilets
- Park: Located in the south-west corner

PRESENT DAY LAYOUT:
- North end: Train station remains (car park demolished, replaced by cycle racks)
- Centre: Market square converted into a pedestrian shopping mall with chain stores
- West side: Library and post office merged into a single civic centre building
- East side: Department store demolished; replaced by a multi-storey car park
- South end: Bus station relocated to the east of town; original site is now a small park
- Original south-west park: Unchanged

Summarise the information by selecting and reporting the main changes. Write at least 150 words.',
8, ARRAY['map', 'urban', 'changes']),

-- Mixed / Two charts
(1, 'Tourism: Arrivals and Revenue',
'The charts below show international tourist arrivals (millions) and tourism revenue (billion USD) for five regions in 2019.

DATA:
Region          | Arrivals (M) | Revenue ($B)
Europe          | 743          | 570
Asia-Pacific    | 360          | 443
Americas        | 219          | 352
Middle East     | 58           | 73
Africa          | 67           | 38

Revenue per tourist (derived):
Europe: $767  |  Asia-Pacific: $1,231  |  Americas: $1,607  |  Middle East: $1,259  |  Africa: $567

Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.',
8, ARRAY['bar-chart', 'tourism', 'economy', 'comparison']),

(1, 'Population Age Structure',
'The bar chart and table below give information about the age structure of the population in Japan and Nigeria in 2020.

BAR CHART — % of population by age group:
Age group  | Japan | Nigeria
0–14       | 12%   | 44%
15–24      | 10%   | 20%
25–54      | 36%   | 27%
55–64      | 13%   | 5%
65+        | 29%   | 4%

TABLE — Key statistics:
Indicator               | Japan  | Nigeria
Total population (M)    | 125.7  | 211.4
Median age              | 48.4   | 17.9
Life expectancy         | 84.3   | 54.7
Fertility rate          | 1.3    | 5.4

Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.',
8, ARRAY['bar-chart', 'table', 'demographics', 'comparison']);
