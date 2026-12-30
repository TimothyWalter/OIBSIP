# Data Science Task 1 - Iris Flower Classification

## Objective
Train and evaluate machine learning classification models to predict iris species (Setosa, Versicolor, Virginica) from flower measurements.

## Tech Stack
- Python
- pandas, numpy
- matplotlib, seaborn
- scikit-learn
- Jupyter Notebook

## Dataset
- Primary source: `sklearn.datasets.load_iris()` (built-in scikit-learn dataset; no download required).
- A local copy is also saved as `iris.csv` for convenience/reference.
- Provenance: Iris dataset (Fisher/Anderson), distributed with scikit-learn.

## How to Run
1. Install dependencies:
   ```bash
   pip install pandas numpy matplotlib seaborn scikit-learn jupyter
   ```
2. Open the notebook:
   ```bash
   jupyter notebook iris_classification.ipynb
   ```
3. Run all cells.

## Files
- `iris_classification.ipynb` - EDA, modeling, evaluation notebook
- `iris.csv` - local CSV copy of the Iris dataset
- `README.md` - project documentation

## Results Summary
- Performed EDA (shape, dtypes, null checks, descriptive stats, box plots, pairplot).
- Discussed feature discrimination (petal features most separable).
- Trained multiple classifiers (Logistic Regression, KNN, Decision Tree, Random Forest).
- Evaluated with accuracy, confusion matrix, and classification report.
- Selected and justified the best-performing model.
