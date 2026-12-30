package com.example.unitconverter;

import android.os.Bundle;
import android.view.View;
import android.widget.AdapterView;
import android.widget.ArrayAdapter;
import android.widget.Button;
import android.widget.EditText;
import android.widget.Spinner;
import android.widget.TextView;
import android.widget.Toast;

import androidx.appcompat.app.AppCompatActivity;

import java.util.Locale;

public class MainActivity extends AppCompatActivity {

    private Spinner spinnerCategory;
    private Spinner spinnerFrom;
    private Spinner spinnerTo;
    private EditText editValue;
    private TextView textResult;

    private final String[] categories = new String[]{"Length", "Weight", "Temperature"};
    private final String[] lengthUnits = new String[]{"Centimetre", "Metre", "Kilometre", "Inch", "Foot"};
    private final String[] weightUnits = new String[]{"Gram", "Kilogram", "Pound", "Ounce"};
    private final String[] temperatureUnits = new String[]{"Celsius", "Fahrenheit", "Kelvin"};

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        setContentView(R.layout.activity_main);

        spinnerCategory = findViewById(R.id.spinnerCategory);
        spinnerFrom = findViewById(R.id.spinnerFrom);
        spinnerTo = findViewById(R.id.spinnerTo);
        editValue = findViewById(R.id.editValue);
        textResult = findViewById(R.id.textResult);
        Button buttonConvert = findViewById(R.id.buttonConvert);

        ArrayAdapter<String> categoryAdapter = new ArrayAdapter<>(this, android.R.layout.simple_spinner_item, categories);
        categoryAdapter.setDropDownViewResource(android.R.layout.simple_spinner_dropdown_item);
        spinnerCategory.setAdapter(categoryAdapter);

        spinnerCategory.setOnItemSelectedListener(new AdapterView.OnItemSelectedListener() {
            @Override
            public void onItemSelected(AdapterView<?> parent, View view, int position, long id) {
                updateUnitSpinners(categories[position]);
            }

            @Override
            public void onNothingSelected(AdapterView<?> parent) {
            }
        });

        buttonConvert.setOnClickListener(new View.OnClickListener() {
            @Override
            public void onClick(View v) {
                convertValue();
            }
        });

        updateUnitSpinners(categories[0]);
    }

    private void updateUnitSpinners(String category) {
        String[] units;
        if ("Length".equals(category)) {
            units = lengthUnits;
        } else if ("Weight".equals(category)) {
            units = weightUnits;
        } else {
            units = temperatureUnits;
        }

        ArrayAdapter<String> unitAdapter = new ArrayAdapter<>(this, android.R.layout.simple_spinner_item, units);
        unitAdapter.setDropDownViewResource(android.R.layout.simple_spinner_dropdown_item);
        spinnerFrom.setAdapter(unitAdapter);
        spinnerTo.setAdapter(unitAdapter);
        if (units.length > 1) {
            spinnerTo.setSelection(1);
        }
        textResult.setText(R.string.result_placeholder);
    }

    private void convertValue() {
        String input = editValue.getText().toString().trim();
        if (input.isEmpty()) {
            Toast.makeText(this, R.string.error_empty, Toast.LENGTH_SHORT).show();
            return;
        }

        double value;
        try {
            value = Double.parseDouble(input);
        } catch (NumberFormatException e) {
            Toast.makeText(this, R.string.error_invalid, Toast.LENGTH_SHORT).show();
            return;
        }

        String category = spinnerCategory.getSelectedItem().toString();
        String from = spinnerFrom.getSelectedItem().toString();
        String to = spinnerTo.getSelectedItem().toString();

        double result;
        if ("Length".equals(category)) {
            result = convertLength(value, from, to);
        } else if ("Weight".equals(category)) {
            result = convertWeight(value, from, to);
        } else {
            result = convertTemperature(value, from, to);
        }

        String formatted = formatNumber(result);
        textResult.setText(String.format(Locale.getDefault(), "%s %s = %s %s", formatNumber(value), from, formatted, to));
    }

    private double convertLength(double value, String from, String to) {
        double metres;
        if ("Centimetre".equals(from)) {
            metres = value / 100.0;
        } else if ("Metre".equals(from)) {
            metres = value;
        } else if ("Kilometre".equals(from)) {
            metres = value * 1000.0;
        } else if ("Inch".equals(from)) {
            metres = value * 0.0254;
        } else {
            metres = value * 0.3048;
        }

        if ("Centimetre".equals(to)) {
            return metres * 100.0;
        } else if ("Metre".equals(to)) {
            return metres;
        } else if ("Kilometre".equals(to)) {
            return metres / 1000.0;
        } else if ("Inch".equals(to)) {
            return metres / 0.0254;
        }
        return metres / 0.3048;
    }

    private double convertWeight(double value, String from, String to) {
        double grams;
        if ("Gram".equals(from)) {
            grams = value;
        } else if ("Kilogram".equals(from)) {
            grams = value * 1000.0;
        } else if ("Pound".equals(from)) {
            grams = value * 453.59237;
        } else {
            grams = value * 28.349523125;
        }

        if ("Gram".equals(to)) {
            return grams;
        } else if ("Kilogram".equals(to)) {
            return grams / 1000.0;
        } else if ("Pound".equals(to)) {
            return grams / 453.59237;
        }
        return grams / 28.349523125;
    }

    private double convertTemperature(double value, String from, String to) {
        double celsius;
        if ("Celsius".equals(from)) {
            celsius = value;
        } else if ("Fahrenheit".equals(from)) {
            celsius = (value - 32.0) * 5.0 / 9.0;
        } else {
            celsius = value - 273.15;
        }

        if ("Celsius".equals(to)) {
            return celsius;
        } else if ("Fahrenheit".equals(to)) {
            return (celsius * 9.0 / 5.0) + 32.0;
        }
        return celsius + 273.15;
    }

    private String formatNumber(double value) {
        if (Math.abs(value - Math.round(value)) < 0.0000001) {
            return String.format(Locale.getDefault(), "%.0f", value);
        }
        return String.format(Locale.getDefault(), "%.4f", value);
    }
}
