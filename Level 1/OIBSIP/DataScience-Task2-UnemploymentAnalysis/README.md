# Data Science Task 2 - Unemployment Analysis with Python

## Objective
Analyze unemployment trends in India, including regional patterns and the impact of COVID-19 on unemployment rates.

## Tech Stack
- Python
- pandas, numpy
- matplotlib, seaborn
- Jupyter Notebook

## Dataset
- File: `unemployment_india.csv` (synthetic, generated locally with numpy/pandas random seed)
- Columns: Region, Date, Frequency, Estimated Unemployment Rate (%), Estimated Employed, Estimated Labour Participation Rate (%), Area.
- The data includes a COVID-period spike pattern (2020) to support pre/post-COVID comparison.

To substitute a real Kaggle dataset (e.g., "Unemployment in India"): download the CSV, place it in this folder, and update the notebook's load path/column names if needed.

## How to Run
1. Install dependencies:
   ```bash
   pip install pandas numpy matplotlib seaborn jupyter
   ```
2. Open the notebook:
   ```bash
   jupyter notebook unemployment_analysis.ipynb
   ```
3. Run all cells.

## Files
- `unemployment_analysis.ipynb` - analysis notebook
- `unemployment_india.csv` - synthetic dataset
- `README.md` - project documentation

## Results Summary
- Performed data inspection, null handling, and type conversion.
- Analyzed region-wise and month-wise unemployment trends.
- Visualized time-series trends for major regions and top-10 regions by average unemployment.
- Plotted correlation heatmap for unemployment/employment/labour participation.
- Compared pre-COVID vs post-COVID averages and documented observations.
