import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
from statsmodels.tsa.statespace.sarimax import SARIMAX

# Load training data
df = pd.read_csv("N:\\SARANYA\\nerd.4\\hh3\\neon_blueprint_control___lovable\\occupancy_train_2months.xlsx")
df['ds'] = pd.to_datetime(df['ds'])
df = df.set_index('ds')

# Explicitly set hourly frequency
df = df.asfreq('h')

# Train SARIMA model (example params)
model = SARIMAX(df['y'], order=(1,1,1), seasonal_order=(1,1,1,24*7),
                enforce_stationarity=False, enforce_invertibility=False)
results = model.fit(disp=False)

# Forecast next 7 days (7*24 hours)
forecast = results.get_forecast(steps=7*24)
forecast_mean = forecast.predicted_mean.reset_index()
forecast_mean.columns = ['ds','yhat']

# --- Post-processing ---
forecast_mean['yhat'] = forecast_mean['yhat'].round().astype(int)  # integers
forecast_mean['yhat'] = forecast_mean['yhat'].clip(lower=0)        # no negatives

# Zero out weekends and off-hours
forecast_mean['weekday'] = forecast_mean['ds'].dt.day_name()
forecast_mean['hour'] = forecast_mean['ds'].dt.hour

forecast_mean.loc[forecast_mean['weekday'].isin(['Saturday','Sunday']), 'yhat'] = 0
forecast_mean.loc[(forecast_mean['hour'] < 8) | (forecast_mean['hour'] >= 18), 'yhat'] = 0

# Keep relevant cols
final_forecast = forecast_mean[['ds','yhat']]
final_forecast.to_csv("sarima_forecast_next_week.csv", index=False)

print(final_forecast.head(30))

# --- Plot ---
plt.figure(figsize=(12,6))
plt.plot(df.index, df['y'], label="Historical", alpha=0.7)
plt.plot(final_forecast['ds'], final_forecast['yhat'], label="SARIMA Forecast", color="red")
plt.legend()
plt.show()