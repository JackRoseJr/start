# Tidewatch

Market signals and simulation app for stocks, ETFs, crypto, commodities and currencies:
price charts with model buy/sell markers, backtests, Monte Carlo simulations, market
weather map, portfolio and alerts, a paper-trading game, and a 500-lesson course.

Produced by Jack Orville Rose Jr.

## Run

Serve this folder over HTTP (the app loads `data/*.json`):

    python3 -m http.server 8000

then open http://localhost:8000/

## Contents

- `index.html` - the app
- `data/` - daily price history, stock universe, and course content
