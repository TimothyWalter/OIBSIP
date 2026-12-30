# Data Analytics Level 1 - Data Cleaning

## Objective
Demonstrate professional data cleaning by transforming a deliberately messy customer orders dataset into a clean, analysis-ready dataset with documented decisions.

## Tech Stack
- Python
- pandas, numpy
- matplotlib, seaborn
- Jupyter Notebook

## Dataset
- File: `messy_customer_orders.csv` (synthetic, generated locally with numpy/pandas random seed)
- Rows include deliberate issues: missing values, duplicates, inconsistent casing/labels, invalid dates/emails, negative/implausible numeric values, and outliers.
- Cleaned output: `cleaned_customer_orders.csv`

To substitute a real Kaggle dataset (e.g., a dirty data cleaning dataset, Titanic, or Housing dataset): download the CSV from Kaggle, place it in this folder, and update the `pd.read_csv(...)` path in the notebook.

## How to Run
1. Install dependencies:
   ```bash
   pip install pandas numpy matplotlib seaborn jupyter
   ```
2. Open the notebook:
   ```bash
   jupyter notebook cleaning_data.ipynb
   ```
3. Run all cells.

## Files
- `cleaning_data.ipynb` - cleaning workflow and analysis
- `messy_customer_orders.csv` - raw synthetic messy dataset
- `cleaned_customer_orders.csv` - cleaned dataset (generated when notebook is run)
- `README.md` - project documentation

## Results Summary
- Produced a data quality report (nulls, duplicates, dtypes, anomalies).
- Applied documented missing-value strategies (mode/median/imputation and invalid-date row removal).
- Removed duplicate rows and standardized inconsistent categorical/date formats.
- Detected and capped numeric outliers using the IQR method.
- Corrected data types and saved a clean CSV with a before/after summary.
