# Data Science Task 3 - Car Price Prediction with Machine Learning

## Objective
Build regression models to predict used car selling prices based on vehicle features.

## Tech Stack
- Python
- pandas, numpy
- matplotlib, seaborn
- scikit-learn
- Jupyter Notebook

## Dataset
- File: `car_data.csv` (synthetic, generated locally with numpy/pandas random seed)
- Columns: Car_Name, Year, Selling_Price, Present_Price, Kms_Driven, Fuel_Type, Seller_Type, Transmission, Owner.
- Includes small amounts of missing values, inconsistent labels, and duplicates for cleaning practice.

To substitute a real Kaggle dataset (e.g., "Vehicle dataset from cardekho"): download the CSV, place it in this folder, and update the notebook's load path/column names if needed.

## How to Run
1. Install dependencies:
   ```bash
   pip install pandas numpy matplotlib seaborn scikit-learn jupyter
   ```
2. Open the notebook:
   ```bash
   jupyter notebook car_price_prediction.ipynb
   ```
3. Run all cells.

## Files
- `car_price_prediction.ipynb` - modeling notebook
- `car_data.csv` - synthetic dataset
- `README.md` - project documentation

## Results Summary
- Cleaned data (nulls, duplicates, inconsistent categories) and engineered Car_Age and Brand features.
- Performed EDA (price distribution, fuel-type box plot, age vs price scatter, correlation heatmap).
- Encoded categoricals and trained multiple regressors (Linear Regression, Random Forest, Gradient Boosting).
- Evaluated with MAE, RMSE, and R2; plotted feature importance and residuals for the best model.
