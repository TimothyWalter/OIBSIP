import sys
from bmi_utils import calculate_bmi, classify_bmi, validate_positive_number


def prompt_value(label):
    while True:
        raw = input(label).strip()
        try:
            return validate_positive_number(raw, label.rstrip(": "))
        except ValueError as exc:
            print(f"Error: {exc}")


def main():
    print("BMI Calculator")
    print("Enter weight and height to calculate your Body Mass Index.")
    while True:
        weight = prompt_value("Weight (kg): ")
        height = prompt_value("Height (m): ")
        bmi = calculate_bmi(weight, height)
        category = classify_bmi(bmi)
        print(f"BMI: {bmi:.2f}")
        print(f"Category: {category}")
        again = input("Calculate another BMI? (y/n): ").strip().lower()
        if again != "y":
            print("Goodbye.")
            break
    return 0


if __name__ == "__main__":
    sys.exit(main())
