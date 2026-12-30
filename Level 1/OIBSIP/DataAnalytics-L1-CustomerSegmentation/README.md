# Data Analytics Level 1 - Customer Segmentation Analysis

## Objective
Segment e-commerce customers by purchasing behavior using RFM features and K-Means clustering to support targeted marketing actions.

## Tech Stack
- Python
- pandas, numpy
- matplotlib, seaborn
- scikit-learn (StandardScaler, KMeans)
- Jupyter Notebook

## Dataset
- File: `ecommerce_customers.csv` (synthetic, generated locally with numpy/pandas random seed)
- Contains transaction-level e-commerce data: invoice/date/customer, quantity, unit price, total amount, category, country, age, and gender.
- Includes small amounts of missing/inconsistent data for cleaning demonstration.

To substitute a real dataset (e.g., UCI Online Retail from Kaggle): download the CSV, place it in this folder, and update the notebook's load path/column mapping as needed.

## How to Run
1. Install dependencies:
   ```bash
   pip install pandas numpy matplotlib seaborn scikit-learn jupyter
   ```
2. Open the notebook:
   ```bash
   jupyter notebook customer_segmentation.ipynb
   ```
3. Run all cells.

## Files
- `customer_segmentation.ipynb` - segmentation analysis notebook
- `ecommerce_customers.csv` - synthetic dataset
- `README.md` - project documentation

## Results Summary
- Cleaned missing/inconsistent records and computed descriptive statistics (average purchase value, frequency, customer value proxy).
- Engineered RFM features (Recency, Frequency, Monetary) per customer.
- Standardized features and used the Elbow Method to select K for K-Means.
- Visualized clusters and profiled segments with mean RFM values.
- Provided marketing recommendations for each segment (champions, high-value, at-risk/inactive, potential).
