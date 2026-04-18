#!/usr/bin/env bash

echo "Simple Interest Calculator"
read -r -p "Enter principal amount: " principal
read -r -p "Enter annual rate (%): " rate
read -r -p "Enter time (years): " time

simple_interest=$(awk "BEGIN { printf \"%.2f\", ($principal * $rate * $time) / 100 }")

echo "Simple Interest = $simple_interest"