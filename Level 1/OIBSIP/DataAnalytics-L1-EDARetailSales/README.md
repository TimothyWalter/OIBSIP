# Data Analytics Level 1 - EDA on Retail Sales Data

## Objective
Perform exploratory data analysis on retail sales data to identify sales patterns, customer behavior, and actionable business insights.

## Tech Stack
- Python
- pandas, numpy
- matplotlib, seaborn
- Jupyter Notebook

## Dataset
- File: `retail_sales.csv` (synthetic, generated locally with numpy/pandas random seed)
- Columns include transaction date, customer demographics, product category, quantity, price, and total amount.

To substitute a real Kaggle dataset (e.g., retail/superstore/e-commerce sales): download the CSV, place it in this folder, and update the notebook's load path and column names if needed.

## How to Run
1. Install dependencies:
   ```bash
   pip install pandas numpy matplotlib seaborn jupyter
   ```
2. Open the notebook:
   ```bash
   jupyter notebook eda_retail_sales.ipynb
   ```
3. Run all cells.

## Files
- `eda_retail_sales.ipynb` - EDA notebook
- `retail_sales.csv` - synthetic dataset
- `README.md` - project documentation

## Results Summary
- Inspected structure/dtypes/nulls and computed descriptive statistics (mean, median, mode, std).
- Analyzed monthly and quarterly sales trends with line charts.
- Analyzed customer demographics (age groups and gender) and product/category performance.
- Visualized correlations with a heatmap and added an age-group x category spending heatmap.
- Included written observations and 3 actionable business recommendations.
