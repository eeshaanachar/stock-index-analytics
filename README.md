# Stock Index Analytics

Analysis tools and notebooks for stock market indices.

## Overview

For now, this project focuses on aggregating and analyzing historical data from NIFTY indices to understand market behavior during drawdown periods. Specifically, it examines what happens when the NIFTY 50 Total Returns Index falls more than 10% below its all-time high, and calculates the forward 3-year and 5-year returns from those points.

## Data

The analysis can work with historical Total Returns Index (TRI) data for any index from [NSE India - NIFTY Indices](https://www.niftyindices.com/reports/historical-data).

## Analysis

The notebook (`analysis.ipynb`) performs the following:

1. **Load Data**: Combines yearly CSV files into a single time series
2. **Calculate Metrics**:
   - All-Time High (ATH) tracking
   - Distance from ATH (drawdown percentage)
   - Forward 3-year annualized returns
   - Forward 5-year annualized returns
3. **Drawdown Analysis**: Filters for periods with >10% drawdown and analyzes subsequent returns

## Usage

### Collecting Data

Use the Tampermonkey script to download historical data:

1. Install [Tampermonkey](https://www.tampermonkey.net/) browser extension
2. Add the script from `scripts/data_export.user.js`
3. Visit the [NIFTY Historical Data page](https://www.niftyindices.com/reports/historical-data)
4. Select "Total Returns Index Values" and specify the index and sub-index types
5. Click the "Export" button that appears - it will automatically download data year-by-year starting from the year 2000
6. Move the downloaded CSV files to the `nifty_data/` directory

### Running the Analysis

1. Update the notebook's data loading path if using a different index or directory
2. Open `analysis.ipynb` in Jupyter Notebook or JupyterLab
3. Run all cells to perform the analysis
4. Review the statistics and insights


## Project Structure

```
stock-index-analytics/
├── analysis.ipynb              # Main analysis notebook
├── nifty_data/                 # Historical data CSV files
├── scripts/
│   └── data_export.user.js    # Data collection automation script
├── .gitignore
└── README.md
```

## License

MIT