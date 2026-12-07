# San Ja Nar — Data Portfolio

Personal portfolio for **Data Analyst, Data Scientist and Machine Learning** roles.

![Portfolio preview](assets/preview.jpg)

---

## About

I'm a Computer & Data Science student at Global Academy @ Siam University (Bangkok), with a double degree, the Bachelor of Computer Science in Artificial Intelligence, at La Trobe University. I analyze data with Python, SQL and statistics and turn it into clear, actionable insight.

This site brings together my projects, experience, education and skills in one place.

## What's on the site

| Section | Contents |
| --- | --- |
| **About** | Short intro, key facts (CGPA, languages, interests) and quick stats |
| **Experience** | Social Media Intern at Marketing Bear: competitor and engagement analysis |
| **Education** | B.Sc. Computer & Data Science, and Bachelor of Computer Science in Artificial Intelligence (double degree) |
| **Skills** | Data analysis, statistics & ML, programming, visualization, analytical skills |
| **Projects** | Data science and machine learning projects, each with its code and a live demo |
| **Achievements** | Academic awards, DataCamp certificates in data analysis and machine learning, and workshop certificates |
| **Contact** | Email, LinkedIn and GitHub |

### Certifications

| Certificate | Issuer | Completed |
| --- | --- | --- |
| [Unsupervised Learning in Python](assets/certificates/datacamp-unsupervised-learning-in-python.pdf) | DataCamp | November 2026 |
| [Machine Learning with Tree-Based Models in Python](assets/certificates/datacamp-machine-learning-with-tree-based-models-in-python.pdf) | DataCamp | November 2026 |
| [Supervised Learning with scikit-learn](assets/certificates/datacamp-supervised-learning-with-scikit-learn.pdf) | DataCamp | November 2026 |
| [Introduction to Regression with statsmodels in Python](assets/certificates/datacamp-introduction-to-regression-with-statsmodels-in-python.pdf) | DataCamp | October 2026 |
| [Exploratory Data Analysis in Python](assets/certificates/datacamp-exploratory-data-analysis-in-python.pdf) | DataCamp | September 2026 |
| 4.00 Scholar Certificate of Recognition | Global Academy @ Siam University | June 2026 |
| Academic Award Medal | Global Academy @ Siam University | June 2026 |
| [Entrepreneurship Workshop Certificate](https://github.com/SELENA1405/SELENA1405/blob/main/certificates/Masterclass-YouthLeadershipSummit-2025.pdf) | ThinkX Global | August 2025 |

### Data science & machine learning projects

| Project | What it does | Stack | Links |
| --- | --- | --- | --- |
| **Thai Hotel Deal Planner** | Combines Thai tourism, rainfall and temperature data across 77 provinces into a dashboard for planning when and where to run hotel promotions | Python, Pandas, Streamlit, Excel | [Demo](https://thai-hotel-deal-planner.streamlit.app/) · [Code](https://github.com/SELENA1405/thai-hotel-deal-planner) |
| **Online Shoppers Purchase Prediction** | Random forest on 12,330 online shopping sessions to predict purchases (about 0.76 ROC-AUC), with a Streamlit app. Group course project | Python, Pandas, scikit-learn, Matplotlib, Seaborn, Altair, Streamlit | [Demo](https://online-shoppers-purchase-prediction-ml.streamlit.app/) · [Code](https://github.com/SELENA1405/online-shoppers-purchase-prediction) |
| **Student Screen Time & Academic Performance** | Statistical tests on survey data from 129 students about screen time and grades, presented in a Streamlit app | Python, Pandas, NumPy, Streamlit | [Demo](https://screen-time-vs-academic-performance.streamlit.app/) · [Code](https://github.com/SELENA1405/screen_time_app) |
| **Interactive Data Dashboard: Tableau & Streamlit** | A Tableau dashboard on teaching evaluations, independently rebuilt with Python, Pandas, Plotly and Streamlit | Python, Pandas, Plotly, Streamlit | [Demo](https://academic-and-quality-assurance-staff-dashboard.streamlit.app/) · [Code](https://github.com/SELENA1405/Tableau-to-Streamlit-Visualization) |
| **FixifAi Classifier** | Classifies HVAC sensor data as fault-free, damper stuck or sensor bias; compares four models with time-block validation to prevent leakage | Python, Pandas, NumPy, scikit-learn, Plotly, Matplotlib, Streamlit, Parquet/PyArrow | [Demo](https://fixifai-classifier.streamlit.app/) · [Code](https://github.com/SELENA1405/fixifai-classifier) |

## Built with

- **HTML, CSS and vanilla JavaScript**: no frameworks or build step
- **Google Fonts**: Cormorant Garamond (headings) and Poppins (text)
- A soft "Countryside" palette: a plain cream background with Sea Glass blue, Peony pink and Chamomile green accents, and Chestnut brown for buttons and links

### Details

- **Responsive** layout for desktop, tablet and phone (the menu becomes a swipeable strip on phones)
- **Gliding scroll animations**: sections fade and rise into view, count-up numbers, a scroll progress bar, gentle parallax on the hero, and a scrolling strip of tools
- **Experience & Education**: a timeline marker that follows the scroll, and detail lists that open as you reach them and close when you click "Back to Top"
- **Projects**: filter by category; each project is a flip card (hover or tap to see the description, skills, code and live demo)
- **Achievements**: the certificates start as a stacked pile and spread out into a fan with "Spread cards" (or by clicking the pile)
- **Contact**: a pink graph-paper section; the heading rises in word by word and the buttons lean toward the pointer
- "Email me" also copies the address to the clipboard, with a confirmation
- **Accessible**: keyboard focus styles, readable contrast, and animations switched off for visitors who prefer reduced motion
- Content stays visible even if JavaScript fails to load

## Project structure

```
Data_Analysis_Portfolio_2/
├── index.html              # page content and structure
├── styles.css              # palette, layout, components and animations
├── script.js               # typing effect, scroll animations, filters, card effects and nav
└── assets/
    ├── image.png           # profile photo
    ├── preview.jpg         # screenshot used in this README
    └── certificates/       # certificate PDFs linked from the Achievements cards
```

## Run it locally

No install needed. Clone the repo and open `index.html` in a browser:

```bash
git clone https://github.com/SELENA1405/Data_Analysis_Portfolio_2.git
cd Data_Analysis_Portfolio_2
open index.html          # macOS (on Windows: start index.html)
```

Or serve it locally, which is closer to how GitHub Pages serves it:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Deployment

The site is a static page, so it can be hosted with **GitHub Pages**: in the repository's **Settings → Pages**, choose **Deploy from a branch**, then `main` and the root folder. After that, every push to `main` updates the live site within a minute or two.

## Updating the content

- **Add a project:** copy an `<article class="project-card">` block in the Projects section of `index.html` (the front shows the title, the back holds the description, skills and links).
- **Add a certificate:** put the PDF in `assets/certificates/` and copy a `<div class="cert-card">` block in the Achievements section of `index.html` (newest first; the first card sits on top of the stacked pile).
- **Add a skill:** add a `<span class="skill-tag" data-tooltip="…">Skill</span>` to the right group in the Skills section.
- **Change the typed roles under the name:** edit the `phrases` list at the top of `script.js`.
- **Colours and text sizes:** change the variables at the top of `styles.css` (`--peony`, `--sea`, `--chamomile`, `--chestnut`, `--fs-*`).

## Contact

- **LinkedIn:** [san-ja-nar](https://www.linkedin.com/in/san-ja-nar-14102005s/)
- **GitHub:** [SELENA1405](https://github.com/SELENA1405)
- **Email:** selena141ss@gmail.com

---

© 2026 San Ja Nar
